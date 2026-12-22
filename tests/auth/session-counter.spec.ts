
import { test, expect } from '../../fixtures/test-fixtures';
import {
    addTestMetadata,
    recordActualResult
} from '../../utils/reporting/test-metadata';

import fs from 'fs';
import path from 'path';

import { SessionManager } from '../../utils/session/session-manager';

test.describe('Session Counter Tests', () => {

    // TC_SESSION_001
    test('Verify session counter increments correctly for concurrent requests', async (
        {},
        testInfo
    ) => {

        addTestMetadata(
            testInfo,
            'TC_SESSION_001',
            'Ten concurrent increments should return unique sequential values from 1 to 10, with final session count equal to 10.'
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

        fs.mkdirSync(storageDirectory, { recursive: true });

        const originalMetadata = fs.existsSync(metadataFile)
            ? fs.readFileSync(metadataFile)
            : null;

        try {
            // Initialize a fresh session.
            SessionManager.createSessionMetadata();

            const initialCount = SessionManager.getTestCount();

            // Execute ten concurrent increments.
            const results = await Promise.all(
                Array.from(
                    { length: 10 },
                    () => SessionManager.incrementTestCount()
                )
            );

            const finalCount = SessionManager.getTestCount();

            const sortedResults = [...results].sort(
                (a, b) => a - b
            );

            const actualResult =
                `Initial count: ${initialCount}. ` +
                `Returned counts: ${results.join(', ')}. ` +
                `Sorted counts: ${sortedResults.join(', ')}. ` +
                `Final count: ${finalCount}.`;

            recordActualResult(testInfo, actualResult);

            expect(initialCount).toBe(0);

            expect(results).toHaveLength(10);

            expect(
                new Set(results).size,
                'Every concurrent increment must return a unique value.'
            ).toBe(10);

            expect(sortedResults).toEqual([
                1, 2, 3, 4, 5, 6, 7, 8, 9, 10
            ]);

            expect(finalCount).toBe(10);

        } finally {
            // Restore the original session metadata.
            if (originalMetadata) {
                fs.writeFileSync(metadataFile, originalMetadata);
            } else if (fs.existsSync(metadataFile)) {
                fs.unlinkSync(metadataFile);
            }
        }
    });
});
