import fs from 'fs';
import path from 'path';
import ExcelJS from 'exceljs';

import type {
    Reporter,
    TestCase,
    TestResult,
    FullResult
} from '@playwright/test/reporter';

interface ExcelTestResult {
    testId: string;
    title: string;
    expectedResult: string;
    actualResult: string;
    status: string;
    browser: string;
    duration: number;
    retries: number;
    executedAt: string;
    errorMessage: string;
}

export default class ExcelReporter implements Reporter {

    private readonly testResults =
        new Map<string, ExcelTestResult>();

    onTestEnd(test: TestCase, result: TestResult): void {

        const getAnnotation = (type: string): string =>
            test.annotations
                .filter(annotation => annotation.type === type)
                .map(annotation => annotation.description || '')
                .filter(Boolean)
                .join('\n');

        const errorMessage =
            result.errors
                .map(error => error.message || '')
                .filter(Boolean)
                .join('\n') ||
            result.error?.message ||
            '';

        const testId = getAnnotation('testId') || 'NOT_ASSIGNED';

        const expectedResult =
            getAnnotation('expectedResult') || 'Not documented';

        const recordedActual = getAnnotation('actualResult');

        let status = result.status.toUpperCase();

        // Expected failure used to document a known application defect.
        if (
            test.expectedStatus === 'failed' &&
            result.status === 'passed'
        ) {
            status = 'KNOWN DEFECT';
        } else if (result.status === 'timedOut') {
            status = 'TIMEOUT';
        }

        const actualResult =
            recordedActual ||
            (result.status === 'skipped'
                ? 'Test was skipped.'
                : errorMessage
                    ? `Test did not complete successfully: ${errorMessage}`
                    : 'Actual result was not recorded.');

        const project = test.parent.project();

        const row: ExcelTestResult = {
            testId,
            title: test.title,
            expectedResult,
            actualResult,
            status,
            browser: project?.name || 'N/A',
            duration: result.duration,
            retries: result.retry,
            executedAt: result.startTime.toISOString(),
            errorMessage
        };

        // Keep the latest execution result, including the final retry.
        this.testResults.set(test.id, row);
    }

    async onEnd(result: FullResult): Promise<void> {

        const workbook = new ExcelJS.Workbook();

        workbook.creator = 'Playwright Automation Framework';
        workbook.created = new Date();

        const rows = [...this.testResults.values()];

        const total = rows.length;

        const passed = rows.filter(
            row => row.status === 'PASSED'
        ).length;

        const failed = rows.filter(
            row => ['FAILED', 'TIMEOUT', 'INTERRUPTED']
                .includes(row.status)
        ).length;

        const skipped = rows.filter(
            row => row.status === 'SKIPPED'
        ).length;

        const knownDefects = rows.filter(
            row => row.status === 'KNOWN DEFECT'
        ).length;

        const flaky = rows.filter(
            row => row.status === 'PASSED' && row.retries > 0
        ).length;

        // SUMMARY SHEET
        const summary = workbook.addWorksheet('Summary');

        summary.columns = [
            { header: 'Metric', key: 'metric', width: 30 },
            { header: 'Value', key: 'value', width: 25 }
        ];

        summary.addRows([
            { metric: 'Execution Date', value: new Date().toLocaleString() },
            { metric: 'Overall Result', value: result.status.toUpperCase() },
            { metric: 'Total Tests', value: total },
            { metric: 'Passed', value: passed },
            { metric: 'Failed', value: failed },
            { metric: 'Skipped', value: skipped },
            { metric: 'Known Defects', value: knownDefects },
            { metric: 'Flaky Tests', value: flaky }
        ]);

        // TEST RESULTS SHEET
        const worksheet = workbook.addWorksheet('Test Results');

        worksheet.columns = [
            { header: 'Test ID', key: 'testId', width: 18 },
            { header: 'Title', key: 'title', width: 42 },
            { header: 'Expected Result', key: 'expectedResult', width: 55 },
            { header: 'Actual Result', key: 'actualResult', width: 60 },
            { header: 'Status', key: 'status', width: 18 },
            { header: 'Browser', key: 'browser', width: 15 },
            { header: 'Duration (ms)', key: 'duration', width: 17 },
            { header: 'Retries', key: 'retries', width: 12 },
            { header: 'Execution Time', key: 'executedAt', width: 28 },
            { header: 'Error Message', key: 'errorMessage', width: 60 }
        ];

        worksheet.addRows(rows);

        for (const sheet of [summary, worksheet]) {
            sheet.getRow(1).font = {
                bold: true,
                color: { argb: 'FFFFFFFF' }
            };

            sheet.getRow(1).fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FF1F4E78' }
            };

            sheet.getRow(1).alignment = {
                vertical: 'middle',
                wrapText: true
            };

            sheet.views = [{ state: 'frozen', ySplit: 1 }];
        }

        worksheet.autoFilter = {
            from: 'A1',
            to: 'J1'
        };

        rows.forEach((test, index) => {
            const row = worksheet.getRow(index + 2);

            row.alignment = {
                vertical: 'top',
                wrapText: true
            };

            const statusCell = row.getCell(5);

            if (test.status === 'PASSED') {
                statusCell.font = {
                    color: { argb: 'FF008000' },
                    bold: true
                };
            } else if (test.status === 'KNOWN DEFECT') {
                statusCell.font = {
                    color: { argb: 'FFFF9900' },
                    bold: true
                };
            } else if (
                ['FAILED', 'TIMEOUT', 'INTERRUPTED'].includes(test.status)
            ) {
                statusCell.font = {
                    color: { argb: 'FFFF0000' },
                    bold: true
                };
            }
        });

        const reportDirectory = path.resolve(
            process.cwd(),
            'reports'
        );

        fs.mkdirSync(reportDirectory, { recursive: true });

        const reportPath = path.join(
            reportDirectory,
            'test-results.xlsx'
        );

        await workbook.xlsx.writeFile(reportPath);

        console.log(`Detailed Excel report generated: ${reportPath}`);
    }
}