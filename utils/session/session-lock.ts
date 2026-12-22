
import fs from 'fs';
import { randomUUID } from 'crypto';

interface LockOptions {
    waitTimeoutMs?: number;
    retryIntervalMs?: number;
}

interface LockOwner {
    token: string;
    processId: number;
    createdAt: number;
}

export class SessionLock {

    private static readonly defaultOptions: Required<LockOptions> = {
        waitTimeoutMs: 120_000,
        retryIntervalMs: 100
    };

    static async withLock<T>(
        lockDirectory: string,
        operation: () => Promise<T>,
        options: LockOptions = {}
    ): Promise<T> {

        const settings = {
            ...this.defaultOptions,
            ...options
        };

        const token = randomUUID();
        const startedAt = Date.now();

        let acquired = false;

        while (!acquired) {

            try {

                fs.mkdirSync(lockDirectory);

                const owner: LockOwner = {
                    token,
                    processId: process.pid,
                    createdAt: Date.now()
                };

                fs.writeFileSync(
                    `${lockDirectory}/owner.json`,
                    JSON.stringify(owner, null, 4),
                    'utf-8'
                );

                acquired = true;

            } catch (error) {

                if (!fs.existsSync(lockDirectory)) {
                    throw error;
                }

                const ownerFile =
                    `${lockDirectory}/owner.json`;

                if (fs.existsSync(ownerFile)) {

                    try {

                        const owner = JSON.parse(
                            fs.readFileSync(ownerFile, 'utf-8')
                        ) as LockOwner;

                        let processIsAlive = true;

                        try {
                            process.kill(owner.processId, 0);
                        } catch (processError) {

                            const errorCode =
                                (processError as NodeJS.ErrnoException).code;

                            if (errorCode === 'ESRCH') {
                                processIsAlive = false;
                            } else if (errorCode !== 'EPERM') {
                                throw processError;
                            }
                        }

                        if (!processIsAlive) {

                            fs.rmSync(lockDirectory, {
                                recursive: true,
                                force: true
                            });

                            continue;
                        }

                    } catch {
                        // Owner information may be temporarily unavailable.
                        // Wait rather than deleting a possibly active lock.
                    }
                }

                if (
                    Date.now() - startedAt >=
                    settings.waitTimeoutMs
                ) {

                    throw new Error(
                        `Could not acquire session lock within ` +
                        `${settings.waitTimeoutMs} ms: ${lockDirectory}`
                    );
                }

                await new Promise<void>(resolve =>
                    setTimeout(resolve, settings.retryIntervalMs)
                );
            }
        }

        try {

            return await operation();

        } finally {

            try {

                const ownerFile =
                    `${lockDirectory}/owner.json`;

                if (fs.existsSync(ownerFile)) {

                    const owner = JSON.parse(
                        fs.readFileSync(ownerFile, 'utf-8')
                    ) as LockOwner;

                    if (owner.token === token) {

                        fs.rmSync(lockDirectory, {
                            recursive: true,
                            force: true
                        });
                    }
                }

            } catch {
                // Do not hide the original operation error.
            }
        }
    }
}
