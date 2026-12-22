import type { TestInfo } from '@playwright/test';

export function addTestMetadata(
    testInfo: TestInfo,
    testId: string,
    expectedResult: string
): void {
    testInfo.annotations.push(
        { type: 'testId', description: testId },
        { type: 'expectedResult', description: expectedResult }
    );
}

export function recordActualResult(
    testInfo: TestInfo,
    actualResult: string
): void {
    testInfo.annotations.push({
        type: 'actualResult',
        description: actualResult
    });
}