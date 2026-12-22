
import { test, expect } from '../../fixtures/test-fixtures';
import {
    addTestMetadata,
    recordActualResult
} from '../../utils/reporting/test-metadata';

import fs from 'fs';
import path from 'path';

import { SessionManager } from '../../utils/session/session-manager';

test.describe('Session Policy Tests', () => {

    // TC_SESSION_002
    test('Verify session renewal policy for fresh, threshold and expired sessions', async (
        {},
        testInfo
    ) => {

        addTestMetadata(
            testInfo,
            'TC_SESSION_002',
            'A fresh session should not renew. A session at the 50-test renewal threshold or an expired session should renew.'
        );

        const storageDirectory = path.resolve(
            process.cwd(),
            'session',
            'storage'
        );

        const metadataFile = path.join(
            storageDirectory,
            'session-metadata.json'
        );

        const authFile = path.join(
            storageDirectory,
            'auth.json'
        );

        fs.mkdirSync(storageDirectory, { recursive: true });

        const originalMetadata = fs.existsSync(metadataFile)
            ? fs.readFileSync(metadataFile)
            : null;

        const originalAuth = fs.existsSync(authFile)
            ? fs.readFileSync(authFile)
            : null;

        let renewalCalls = 0;

        const renewSession = async (): Promise<void> => {
            renewalCalls++;
        };

        const writeMetadata = (
            testCount: number,
            createdAt: number,
            expiresAt: number
        ): void => {

            fs.writeFileSync(
                metadataFile,
                JSON.stringify({
                    createdAt,
                    expiresAt,
                    testCount
                }, null, 4),
                'utf-8'
            );
        };

        try {
            // prepareSession checks only whether the auth file exists.
            // A placeholder is sufficient for this unit-level test.
            if (!fs.existsSync(authFile)) {
                fs.writeFileSync(authFile, '{}', 'utf-8');
            }

            const now = Date.now();
            const sessionDuration = 30 * 60 * 1000;

            // Scenario 1: Fresh session.
            writeMetadata(
                10,
                now,
                now + sessionDuration
            );

            const freshResult = await SessionManager.prepareSession(
                authFile,
                renewSession,
                true
            );

            const freshRenewalCalls = renewalCalls;

            // Scenario 2: Test count reaches renewal threshold.
            // Current count 49 means the next execution reaches 50.
            writeMetadata(
                49,
                now,
                now + sessionDuration
            );

            const thresholdResult = await SessionManager.prepareSession(
                authFile,
                renewSession,
                true
            );

            const thresholdRenewalCalls = renewalCalls;

            // Scenario 3: Expired session.
            writeMetadata(
                10,
                now - sessionDuration - 1000,
                now - 1000
            );

            const expiredResult = await SessionManager.prepareSession(
                authFile,
                renewSession,
                true
            );

            const expiredRenewalCalls = renewalCalls;

            const actualResult =
                `Fresh session: renewed=${freshResult.renewed}, count=${freshResult.testCount}. ` +
                `Threshold session: renewed=${thresholdResult.renewed}, count=${thresholdResult.testCount}. ` +
                `Expired session: renewed=${expiredResult.renewed}, count=${expiredResult.testCount}. ` +
                `Total renewal calls=${renewalCalls}.`;

            recordActualResult(testInfo, actualResult);

            // Fresh session should continue without renewal.
            expect(freshResult.renewed).toBe(false);
            expect(freshResult.testCount).toBe(11);
            expect(freshRenewalCalls).toBe(0);

            // Threshold session should renew before reaching 50.
            expect(thresholdResult.renewed).toBe(true);
            expect(thresholdResult.testCount).toBe(1);
            expect(thresholdRenewalCalls).toBe(1);

            // Expired session should renew.
            expect(expiredResult.renewed).toBe(true);
            expect(expiredResult.testCount).toBe(1);
            expect(expiredRenewalCalls).toBe(2);

        } finally {
            // Restore original metadata.
            if (originalMetadata) {
                fs.writeFileSync(metadataFile, originalMetadata);
            } else if (fs.existsSync(metadataFile)) {
                fs.unlinkSync(metadataFile);
            }

            // Restore original authentication file.
            if (originalAuth) {
                fs.writeFileSync(authFile, originalAuth);
            } else if (fs.existsSync(authFile)) {
                fs.unlinkSync(authFile);
            }
        }
    });
});
