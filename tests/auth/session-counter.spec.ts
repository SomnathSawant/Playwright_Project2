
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

test('Verify concurrent session counter updates', async () => {
    const originalMetadata = fs.existsSync(metadataFile)
        ? fs.readFileSync(metadataFile, 'utf-8')
        : null;

    try {
        const initialCount = SessionManager.getTestCount();

        const results = await Promise.all(
            Array.from(
                { length: 10 },
                () => SessionManager.incrementTestCount()
            )
        );

        const finalCount = SessionManager.getTestCount();

        const expectedResults = Array.from(
            { length: 10 },
            (_, index) => initialCount + index + 1
        );

        console.log('Initial count:', initialCount);
        console.log('Increment results:', results);
        console.log('Final count:', finalCount);

        expect([...results].sort((a, b) => a - b))
            .toEqual(expectedResults);

        expect(finalCount).toBe(initialCount + 10);

    } finally {
        // Restore metadata after all concurrent operations finish.
        await SessionManager.withSessionLock(async () => {
            if (originalMetadata !== null) {
                fs.writeFileSync(
                    metadataFile,
                    originalMetadata,
                    'utf-8'
                );
            } else {
                fs.rmSync(metadataFile, { force: true });
            }
        });

        console.log('Original session metadata restored.');
    }
});
