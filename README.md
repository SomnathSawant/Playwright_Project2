\# Playwright TypeScript Automation Framework



!\[Playwright](https://img.shields.io/badge/Playwright-Automation-green)

!\[TypeScript](https://img.shields.io/badge/TypeScript-7.x-blue)

!\[Node.js](https://img.shields.io/badge/Node.js-22%2B-green)

!\[GitHub Actions](https://img.shields.io/badge/CI-GitHub%20Actions-success)



\## 1. Project Overview



This is an end-to-end test automation framework developed using Playwright and TypeScript.



The framework automates UI and REST API testing for an e-commerce application. It follows Page Object Model (POM), reusable fixtures, environment-based configuration, and session management.



\*\*Application Under Test:\*\* https://shop.qaautomationlabs.com/



\*\*GitHub Repository:\*\* https://github.com/SomnathSawant/Playwright\_Project2



\## 2. Technology Stack



\- Playwright

\- TypeScript

\- Node.js

\- REST API Testing

\- Page Object Model (POM)

\- Git and GitHub

\- GitHub Actions



\## 3. Framework Features



\- End-to-end UI automation

\- REST API automation

\- Page Object Model architecture

\- Reusable test fixtures

\- Cross-browser execution

\- Chromium, Firefox and WebKit

\- Environment-based configuration

\- Session management and renewal

\- API client and reusable utilities

\- HTML reporting

\- Screenshots and traces on failure

\- GitHub Actions CI/CD integration



\## 4. Project Setup Story – Framework Development Journey



The framework was developed in the following stages:



\### Phase 1: Project Initialization



\- Created a Playwright project using TypeScript.

\- Configured Node.js, npm and Playwright dependencies.

\- Established the project folder structure.

\- Configured TypeScript compilation and Playwright settings.



\### Phase 2: Framework Architecture



\- Implemented Page Object Model (POM).

\- Created reusable page classes.

\- Implemented reusable test fixtures.

\- Separated test scripts, page objects, configurations and utilities.



\### Phase 3: Environment Configuration



\- Implemented environment-based configuration.

\- Created QA environment settings.

\- Used environment variables for application URLs and test credentials.

\- Excluded sensitive environment files from Git.



\### Phase 4: UI Automation



\- Developed UI automation test scenarios.

\- Implemented reusable page interactions and assertions.

\- Added cross-browser testing.

\- Configured screenshots and traces for failure analysis.



\### Phase 5: API Automation



\- Developed reusable API client utilities.

\- Implemented REST API test scenarios.

\- Added response validation and status code assertions.



\### Phase 6: Session Management



\- Implemented session management utilities.

\- Added session expiry and renewal policies.

\- Implemented session counter and lock mechanisms.

\- Validated session reuse and renewal scenarios.



\### Phase 7: Reporting and CI/CD



\- Configured Playwright HTML reports.

\- Integrated the project with GitHub.

\- Created a GitHub Actions CI workflow.

\- Configured GitHub Secrets for QA credentials.

\- Automated test execution through GitHub Actions.



\## 5. Project Folder Structure



```text

QA\_Automation\_Labs\_Playwright\_TS/

│

├── .github/

│   └── workflows/

│       └── playwright.yml

│

├── config/

│   └── config-environment.ts

│

├── environments/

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



\## 6. Project Setup – Prerequisites



Install the following before running the project:



| Software | Requirement |

|---|---|

| Node.js | Node.js 22 or compatible version |

| npm | Comes with Node.js |

| Git | Latest stable version |

| VS Code | Recommended editor |



Verify installation:



```bash

node -v

npm -v

git --version

```



\## 7. Clone and Install the Project



\### Step 1: Clone GitHub repository



```bash

git clone https://github.com/SomnathSawant/Playwright\_Project2.git

```



\### Step 2: Navigate to project



```bash

cd Playwright\_Project2

```



\### Step 3: Install dependencies



```bash

npm ci

```



\### Step 4: Install Playwright browsers



```bash

npx playwright install

```



For Linux CI environments:



```bash

npx playwright install --with-deps

```



\## 8. Environment Configuration



Create the QA environment file:



\*\*File:\*\* `environments/QA.env`



```env

BASE\_URL=https://shop.qaautomationlabs.com/

TEST\_USER\_EMAIL=your\_test\_email

TEST\_USER\_PASSWORD=your\_test\_password

```



Replace the example credentials with your registered QA test account details.



\*\*Important:\*\*

\- Never commit real credentials.

\- Environment files are excluded through `.gitignore`.

\- Configure GitHub Secrets separately for CI execution.



\## 9. Project Execution Steps



Run the following commands from the project root directory.



\### Step 1: Validate TypeScript



```bash

npm run typecheck

```



\### Step 2: Execute all tests



```bash

npm test

```



\### Step 3: Execute QA environment tests



```bash

npm run test:qa

```



\### Step 4: Execute browser-specific tests



Chromium:



```bash

npm run test:chromium

```



Firefox:



```bash

npm run test:firefox

```



WebKit:



```bash

npm run test:webkit

```



\### Step 5: View HTML report



```bash

npm run report

```



\## 10. GitHub Actions – CI/CD Execution



The project is integrated with GitHub Actions.



The workflow executes automatically when code is pushed to the `main` branch or a pull request is created.



\### Pipeline execution flow



1\. Checkout source code.

2\. Set up Node.js.

3\. Install npm dependencies.

4\. Install Playwright browsers.

5\. Create QA environment configuration using GitHub Secrets.

6\. Run TypeScript validation.

7\. Execute Playwright tests.

8\. Upload HTML reports and test results.



\### Required GitHub Secrets



Configure these under:



Repository → Settings → Secrets and variables → Actions.



| Secret | Purpose |

|---|---|

| `QA\_BASE\_URL` | QA application URL |

| `QA\_TEST\_USER\_EMAIL` | QA test account email |

| `QA\_TEST\_USER\_PASSWORD` | QA test account password |



GitHub Actions:



https://github.com/SomnathSawant/Playwright\_Project2/actions



\## 11. Test Reports and Debugging



The framework is configured to generate:



\- HTML execution reports

\- Screenshots on test failure

\- Playwright traces on failure

\- Test execution results



Reports can be viewed locally using:



```bash

npm run report

```



GitHub Actions also uploads execution reports as workflow artifacts.



\## 12. Author



\*\*Somnath Sawant\*\*



Playwright TypeScript Automation Framework



Developed as a portfolio project to demonstrate:



\- Playwright with TypeScript

\- UI and API Automation Testing

\- Page Object Model (POM)

\- Session Management

\- Cross-Browser Testing

\- GitHub Actions CI/CD Integration



\*\*GitHub:\*\* https://github.com/SomnathSawant

