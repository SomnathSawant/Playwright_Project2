
import fs from 'fs';
import path from 'path';

export class TestDataReader {
    static readJson<T>(relativePath: string): T {
        const filePath = path.resolve(
            process.cwd(),
            'test-data',
            relativePath
        );

        if (!fs.existsSync(filePath)) {
            throw new Error(
                `Test data file not found: ${filePath}`
            );
        }

        const fileContent = fs.readFileSync(
            filePath,
            'utf-8'
        );

        try {
            return JSON.parse(fileContent) as T;
        } catch (error) {
            throw new Error(
                `Invalid JSON in ${filePath}: ${String(error)}`
            );
        }
    }
}
