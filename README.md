# QA Automation Core

A scalable UI test automation framework built using **TypeScript, Playwright and Page Object Model (POM)**. The framework is designed for maintainability, reusability, parallel execution and future integration with API automation and CI/CD pipelines.

## 1. Technology Stack

| Technology | Purpose |
|---|---|
| TypeScript | Programming language |
| Playwright | UI automation and test runner |
| Node.js | JavaScript runtime |
| npm | Dependency management |
| NVM | Node.js version management |
| dotenv | Environment configuration |
| Git | Version control |


## 2. Prerequisites

Install the following on your development machine:

- Git
- Node.js (version specified in `.nvmrc`)
- NVM (Node Version Manager)
- npm (bundled with Node.js)

## 3. Framework Setup

### Step 1: Clone the repository

```bash
git clone <GITHUB_REPOSITORY_URL>
cd qa-automation-core
```

### Step 2: Run the setup script

```bash
bash ./scripts/setup.sh
```

The setup script:

- Activates the Node.js version specified in `.nvmrc`.
- Installs project dependencies.
- Installs configured Playwright browsers.
- Creates `.env` from `.env.example` if it does not exist.

### Step 3: Configure environment

Update the `.env` file:

```env
BASE_URL=https://www.saucedemo.com
```

The `.env` file is local to each developer and must not be committed.

## 5. Test Execution

Execute all tests:

```bash
npm test - --headed
```

Execute tests in a specific browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=webkit
```

Run TypeScript type checking:

```bash
npx tsc --noEmit
```

## 6. Reports and Debugging

Generate the HTML report after test execution:

```bash
npx playwright show-report
```

The framework configuration supports:

- HTML and list reporters.
- Screenshots on failure.
- Video recording on failure.
- Trace collection on failure.
- Test retries.
- Parallel test execution.

## 7. Framework Design Principles

The framework follows these principles:

1. **Page Object Model:** Page-specific locators and UI actions reside in page classes.
2. **Base Page:** Common browser interaction methods are maintained centrally.
3. **Custom Fixtures:** Page objects are initialised and injected into test cases through Playwright fixtures.
4. **Separation of Concerns:** Test scenarios, page interactions, test data and configuration are separated.
5. **Reusable Components:** Common methods are implemented once and reused.
6. **Environment Configuration:** Application URLs and environment-specific settings are maintained outside test scripts.
7. **Test Isolation:** Playwright's test-scoped browser contexts provide isolation between tests.

## 8. Test Coverage

The current framework automates the following SauceDemo workflows:

| Module | Scenarios |
|---|---|
| Login | Valid and invalid login |
| Products | Product listing and sorting |
| Cart | Add product to cart |
| Checkout | Complete checkout and verify order confirmation |

Application under test: https://www.saucedemo.com/

## 9. Dependencies

Project dependencies are maintained in:

- `package.json` – dependency declarations and execution scripts.
- `package-lock.json` – exact dependency version lock.

Use the following command to install dependencies:

```bash
npm ci
```

Avoid installing project dependencies globally.

## 10. Git Contribution Guidelines

Follow this workflow when contributing changes:

```bash
git pull
git checkout -b feature/<feature-name>

# Implement changes

npx tsc --noEmit
npm test

git add .
git commit -m "Add <feature-description>"
git push -u origin feature/<feature-name>
```

Submit a Pull Request for review before merging into the main branch.

## 11. Security Guidelines

- Never commit `.env` files.
- Do not hardcode credentials in test scripts.
- Keep sensitive test data outside source code.
- Ensure generated reports and test artefacts do not expose secrets.

---

**Framework:** QA Automation Core  
**Language:** TypeScript  
**Automation:** Playwright  
**Design Pattern:** Page Object Model  
**Test Runner:** Playwright Test Runner

## Author

**Samujjal**

 Automation Engineer | TypeScript | Playwright