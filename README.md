# Playwright TypeScript Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-Automation-green)
![TypeScript](https://img.shields.io/badge/TypeScript-7.x-blue)
![Node.js](https://img.shields.io/badge/Node.js-26.x-green)
![GitHub Actions](https://img.shields.io/badge/CI-GitHub_Actions-success)

---

## 1. Project Overview

This is an end-to-end test automation framework developed using **Playwright with TypeScript**.

The framework automates UI and REST API testing for an e-commerce application. It follows Page Object Model (POM), reusable fixtures, environment-based configuration, and session management.

**Application Under Test:** https://shop.qaautomationlabs.com/

**GitHub Repository:** https://github.com/SomnathSawant/Playwright_Project2

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | UI and API automation |
| TypeScript | Programming language |
| Node.js | Runtime environment |
| REST API | Backend API testing |
| POM | Framework design pattern |
| Git | Version control |
| GitHub | Source code repository |
| GitHub Actions | CI/CD automation |

## 3. Framework Features

- End-to-end UI automation
- REST API automation
- Page Object Model (POM) architecture
- Reusable test fixtures
- Cross-browser execution
- Chromium, Firefox and WebKit support
- Environment-based configuration
- Session management and renewal
- Reusable API client and utilities
- HTML test reporting
- Screenshots and traces on failure
- GitHub Actions CI/CD integration

## 4. Project Setup Story – Framework Development Journey

The framework was developed in the following phases.

### Phase 1: Project Initialization

- Created a Playwright project using TypeScript.
- Configured Node.js, npm and Playwright dependencies.
- Established the project folder structure.
- Configured TypeScript and Playwright settings.

### Phase 2: Framework Architecture

- Implemented Page Object Model (POM).
- Created reusable page classes.
- Implemented reusable test fixtures.
- Separated test scripts, page objects, configurations and utilities.

### Phase 3: Environment Configuration

- Implemented environment-based configuration.
- Created QA environment settings.
- Used environment variables for application URLs and test credentials.
- Excluded sensitive environment files from Git.

### Phase 4: UI Automation

- Developed UI automation test scenarios.
- Implemented reusable page interactions and assertions.
- Added cross-browser testing.
- Configured screenshots and traces for failure analysis.

### Phase 5: API Automation

- Developed reusable API client utilities.
- Implemented REST API test scenarios.
- Added response validation and status code assertions.

### Phase 6: Session Management

- Implemented session management utilities.
- Added session expiry and renewal policies.
- Implemented session counter and lock mechanisms.
- Validated session reuse and renewal scenarios.

### Phase 7: Reporting and CI/CD

- Configured Playwright HTML reports.
- Integrated the project with GitHub.
- Created a GitHub Actions CI workflow.
- Configured GitHub Secrets for QA credentials.
- Automated test execution through GitHub Actions.

## 5. Project Folder Structure

```text
QA_Automation_Labs_Playwright_TS/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── config/
│   └── config-environment.ts
│
├── environments/
│   └── QA.env
│
├── fixtures/
│
├── pages/
│
├── tests/
│   ├── api/
│   ├── auth/
│   └── ui/
│
├── utils/
│   ├── api/
│   └── session/
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## 6. Project Setup – Prerequisites

Install the following software before running the project.

| Software | Version |
|---|---|
| Node.js | 22 or compatible version |
| npm | Included with Node.js |
| Git | Latest stable version |
| Visual Studio Code | Recommended editor |

### Verify Installation

Open PowerShell or the VS Code terminal and execute:

```powershell
node -v
npm -v
git --version
```

## 7. Clone and Install the Project

Follow these steps to set up the project on a new machine.

### Step 1: Clone the GitHub Repository

```powershell
git clone https://github.com/SomnathSawant/Playwright_Project2.git
```

### Step 2: Navigate to the Project Directory

```powershell
cd Playwright_Project2
```

### Step 3: Install Dependencies

```powershell
npm ci
```

### Step 4: Install Playwright Browsers

```powershell
npx playwright install
```

For Linux CI environments:

```bash
npx playwright install --with-deps
```

## 8. Environment Configuration

The framework uses environment-specific configuration files.

Create the following file:

**File:** `environments/QA.env`

```env
BASE_URL=https://shop.qaautomationlabs.com/
TEST_USER_EMAIL=your_test_email
TEST_USER_PASSWORD=your_test_password
```

Replace the example credentials with your registered QA test account details.

**Important:**

- Never commit real credentials.
- Environment files are excluded through `.gitignore`.
- Configure GitHub Secrets separately for CI execution.

### GitHub Repository Secrets

Navigate to:

**Repository → Settings → Secrets and variables → Actions**

Configure the following secrets:

| Secret Name | Description |
|---|---|
| QA_BASE_URL | QA application URL |
| QA_TEST_USER_EMAIL | QA test account email |
| QA_TEST_USER_PASSWORD | QA test account password |

## 9. Project Execution Steps

Execute the following commands from the project root directory.

### Step 1: Validate TypeScript

```powershell
npm run typecheck
```

### Step 2: Execute All Tests

```powershell
npm test
```

### Step 3: Execute QA Environment Tests

```powershell
npm run test:qa
```

### Step 4: Execute Browser-Specific Tests

**Chromium**

```powershell
npm run test:chromium
```

**Firefox**

```powershell
npm run test:firefox
```

**WebKit**

```powershell
npm run test:webkit
```

### Step 5: View HTML Report

```powershell
npm run report
```

## 10. GitHub Actions – CI/CD Integration

The project is integrated with GitHub Actions for continuous integration.

The workflow is triggered automatically when code is pushed to the `main` branch or a pull request is created.

### CI Pipeline Execution Flow

1. Checkout source code.
2. Set up Node.js.
3. Install npm dependencies.
4. Install Playwright browsers.
5. Create QA environment configuration using GitHub Secrets.
6. Run TypeScript validation.
7. Execute Playwright test cases.
8. Upload HTML reports and test results.

### GitHub Actions Workflow

Workflow file:

`.github/workflows/playwright.yml`

View execution history:

https://github.com/SomnathSawant/Playwright_Project2/actions

## 11. Test Reports and Debugging

The framework is configured to generate:

- HTML execution reports
- Screenshots on test failure
- Playwright traces on failure
- Test execution results

### View HTML Report

```powershell
npm run report
```

GitHub Actions also uploads execution reports as workflow artifacts.

## 12. Cross-Browser Testing

The framework supports execution on three browser engines.

| Browser | Engine |
|---|---|
| Chromium | Chromium |
| Firefox | Firefox |
| WebKit | WebKit |

This helps validate application behavior across different browser environments.

## 13. Version Control

The project uses Git and GitHub for source code management.

Common Git commands:

```powershell
git status
git add .
git commit -m "Update automation framework"
git push origin main
git pull origin main
```

## 14. Author

**Somnath Sawant**

Playwright TypeScript Automation Framework

Developed as a portfolio project to demonstrate practical knowledge of:

- Playwright with TypeScript
- UI and API Automation Testing
- Page Object Model (POM)
- Test Fixtures and Reusable Components
- Session Management
- Cross-Browser Testing
- Environment Configuration
- Git and GitHub
- GitHub Actions CI/CD Integration

**GitHub Profile:**  
https://github.com/SomnathSawant

**Project Repository:**  
https://github.com/SomnathSawant/Playwright_Project2

---

*This project is developed for learning, practical automation testing experience and portfolio demonstration.*