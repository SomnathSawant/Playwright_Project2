
import dotenv from 'dotenv';
import path from 'path';

export type EnvironmentName = 'QA' | 'UAT' | 'PROD';

interface EnvironmentConfig {
    environment: EnvironmentName;
    baseURL: string;
    username: string;
    password: string;
    isProduction: boolean;
}

const selectedEnvironment = (
    process.env.ENV || 'QA'
).toUpperCase();

const allowedEnvironments: EnvironmentName[] = [
    'QA',
    'UAT',
    'PROD'
];

if (!allowedEnvironments.includes(
    selectedEnvironment as EnvironmentName
)) {
    throw new Error(
        `Invalid environment: ${selectedEnvironment}`
    );
}

const environment =
    selectedEnvironment as EnvironmentName;

const envFilePath = path.resolve(
    process.cwd(),
    'environments',
    `${environment}.env`
);

const envResult = dotenv.config({
    path: envFilePath,
    override: false
});

if (envResult.error) {
    throw new Error(
        `Unable to load ${environment}.env`
    );
}

const baseURL = process.env.BASE_URL;

if (!baseURL) {
    throw new Error(
        `BASE_URL missing in ${environment}.env`
    );
}

try {
    new URL(baseURL);
} catch {
    throw new Error(`Invalid BASE_URL: ${baseURL}`);
}

export const config: EnvironmentConfig = {
    environment,
    baseURL,
    username: process.env.TEST_USER_EMAIL || '',
    password: process.env.TEST_USER_PASSWORD || '',
    isProduction: environment === 'PROD'
};
