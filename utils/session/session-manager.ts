
import fs from 'fs';
import path from 'path';
import { SessionLock } from './session-lock.ts';

interface SessionMetadata {
    createdAt: number;
    expiresAt: number;
    testCount: number;
}

interface SessionPreparationResult {
    renewed: boolean;
    testCount: number;
}

export class SessionManager {
    private static readonly sessionDirectory = path.resolve(
        process.cwd(),
        'session',
        'storage'
    );

    private static readonly metadataFile = path.join(
        this.sessionDirectory,
        'session-metadata.json'
    );

    private static readonly lockDirectory = `${this.metadataFile}.lock`;
    private static readonly sessionDuration = 30 * 60 * 1000;
    private static readonly maxTestCount = 50;

    static createSessionMetadata(): void {
        fs.mkdirSync(this.sessionDirectory, { recursive: true });

        const now = Date.now();

        const metadata: SessionMetadata = {
            createdAt: now,
            expiresAt: now + this.sessionDuration,
            testCount: 0
        };

        this.writeMetadata(metadata);
    }

    static async withSessionLock<T>(
        operation: () => Promise<T>
    ): Promise<T> {
        fs.mkdirSync(this.sessionDirectory, { recursive: true });

        return SessionLock.withLock(
            this.lockDirectory,
            operation
        );
    }

    static async prepareSession(
        authFile: string,
        renewSession: () => Promise<void>,
        countExecution: boolean
    ): Promise<SessionPreparationResult> {
        return this.withSessionLock(async () => {
            return this.prepareSessionLocked(
                authFile,
                renewSession,
                countExecution
            );
        });
    }

    static async prepareSessionWithResource<T>(
        authFile: string,
        renewSession: () => Promise<void>,
        countExecution: boolean,
        createResource: () => Promise<T>
    ): Promise<T> {
        return this.withSessionLock(async () => {
            await this.prepareSessionLocked(
                authFile,
                renewSession,
                countExecution
            );

            // Keep the lock until the resource has loaded auth.json.
            return createResource();
        });
    }

    private static async prepareSessionLocked(
        authFile: string,
        renewSession: () => Promise<void>,
        countExecution: boolean
    ): Promise<SessionPreparationResult> {
        const metadataExists = fs.existsSync(this.metadataFile);
        const authExists = fs.existsSync(authFile);

        let renewalRequired = !metadataExists || !authExists;

        if (!renewalRequired) {
            const metadata = this.readMetadata();

            renewalRequired =
                Date.now() >= metadata.expiresAt ||
                metadata.testCount + 1 >= this.maxTestCount;
        }

        if (renewalRequired) {
            console.log('Session missing or renewal policy reached.');

            await renewSession();

            this.createSessionMetadata();
        }

        const metadata = this.readMetadata();

        if (countExecution) {
            metadata.testCount += 1;
            this.writeMetadata(metadata);
        }

        return {
            renewed: renewalRequired,
            testCount: metadata.testCount
        };
    }

    static isSessionExpired(): boolean {
        if (!fs.existsSync(this.metadataFile)) {
            return true;
        }

        return Date.now() >= this.readMetadata().expiresAt;
    }

    static getSessionAgeInMinutes(): number {
        if (!fs.existsSync(this.metadataFile)) {
            return 0;
        }

        const metadata = this.readMetadata();

        return Math.floor(
            (Date.now() - metadata.createdAt) / 60000
        );
    }

    static getRemainingSessionMinutes(): number {
        if (!fs.existsSync(this.metadataFile)) {
            return 0;
        }

        const metadata = this.readMetadata();

        return Math.max(
            0,
            Math.floor((metadata.expiresAt - Date.now()) / 60000)
        );
    }

    static getTestCount(): number {
        if (!fs.existsSync(this.metadataFile)) {
            return 0;
        }

        return this.readMetadata().testCount;
    }

    static isTestCountExceeded(): boolean {
        return this.getTestCount() >= this.maxTestCount;
    }

    static isSessionRenewalRequired(): boolean {
        return (
            this.isSessionExpired() ||
            this.isTestCountExceeded()
        );
    }

    static async incrementTestCount(): Promise<number> {
        return this.withSessionLock(async () => {
            if (!fs.existsSync(this.metadataFile)) {
                throw new Error('Session metadata not found.');
            }

            const metadata = this.readMetadata();

            metadata.testCount += 1;

            this.writeMetadata(metadata);

            return metadata.testCount;
        });
    }

    private static readMetadata(): SessionMetadata {
        const content = fs.readFileSync(
            this.metadataFile,
            'utf-8'
        );

        return JSON.parse(content) as SessionMetadata;
    }

    private static writeMetadata(
        metadata: SessionMetadata
    ): void {
        fs.mkdirSync(this.sessionDirectory, {
            recursive: true
        });

        const temporaryFile =
            `${this.metadataFile}.${process.pid}.tmp`;

        fs.writeFileSync(
            temporaryFile,
            JSON.stringify(metadata, null, 4),
            'utf-8'
        );

        fs.renameSync(
            temporaryFile,
            this.metadataFile
        );
    }
}
