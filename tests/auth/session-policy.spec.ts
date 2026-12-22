
import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { SessionManager } from '../../utils/session/session-manager';

const metadataFile = path.resolve(
    process.cwd(),
    'session',
    'storage',
    'session-metadata.json'
);

interface TestMetadata {
    createdAt: number;
    expiresAt: number;
    testCount: number;
}

function updateMetadata(metadata: TestMetadata): void {
    fs.writeFileSync(
        metadataFile,
        JSON.stringify(metadata, null, 4),
        'utf-8'
    );
}

function readMetadata(): TestMetadata {
    return JSON.parse(
        fs.readFileSync(metadataFile, 'utf-8')
    ) as TestMetadata;
}

test('Verify session renewal policy', async () => {
    await SessionManager.withSessionLock(async () => {
        const originalMetadata = fs.existsSync(metadataFile)
            ? fs.readFileSync(metadataFile, 'utf-8')
            : null;

        try {
            // Scenario 1: Fresh session
            SessionManager.createSessionMetadata();

            expect(
                SessionManager.isSessionRenewalRequired()
            ).toBe(false);

            console.log('Fresh session: Renewal not required.');

            // Scenario 2: Expired session
            const expiredMetadata = readMetadata();

            expiredMetadata.expiresAt = Date.now() - 1000;
            updateMetadata(expiredMetadata);

            expect(SessionManager.isSessionExpired()).toBe(true);
            expect(
                SessionManager.isSessionRenewalRequired()
            ).toBe(true);

            console.log('Expired session: Renewal required.');

            // Scenario 3: 49 executions
            SessionManager.createSessionMetadata();

            const metadataAt49 = readMetadata();
            metadataAt49.testCount = 49;
            updateMetadata(metadataAt49);

            expect(
                SessionManager.isTestCountExceeded()
            ).toBe(false);

            expect(
                SessionManager.isSessionRenewalRequired()
            ).toBe(false);

            console.log('Test count 49: Renewal not required.');

            // Scenario 4: 50 executions
            const metadataAt50 = readMetadata();
            metadataAt50.testCount = 50;
            updateMetadata(metadataAt50);

            expect(
                SessionManager.isTestCountExceeded()
            ).toBe(true);

            expect(
                SessionManager.isSessionRenewalRequired()
            ).toBe(true);

            console.log('Test count 50: Renewal required.');

        } finally {
            // Restore the original session metadata.
            if (originalMetadata !== null) {
                fs.writeFileSync(
                    metadataFile,
                    originalMetadata,
                    'utf-8'
                );
            } else {
                fs.rmSync(metadataFile, { force: true });
            }

            console.log('Original session metadata restored.');
        }
    });
});
