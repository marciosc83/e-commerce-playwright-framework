# E-commerce Playwright Framework

A TypeScript end-to-end testing framework for [Sauce Demo](https://www.saucedemo.com/), a simple practice e-commerce application. The application simulates login, product browsing, shopping carts, and checkout; it is an external demo site, not an application hosted by this repository.

## What is tested

The suite covers authentication and session handling, product sorting and details, cart operations, checkout validation and order completion. It also exercises the different demo accounts, including locked-out, performance, error, problem, and visual scenarios. See the [test plan](specs/e-commerce-test-plan.md) for individual workflows.

Some special accounts intentionally exhibit application defects. Three tests are marked `test.fixme` for known cart-removal, product-image, and product-title alignment issues; their assertions describe the intended behavior. Remove the markers when rechecking those defects.

## Technologies and practices

- **TypeScript and Node.js** for the test code and tooling.
- **Playwright Test** for browser automation, assertions, isolated test contexts, parallel execution, and HTML reporting. Chromium is currently the only enabled browser project.
- **Page Object Model** to keep page-specific locators and actions in reusable page objects.
- **Playwright fixtures** to provide page objects to each test using its isolated page.
- **Playwright agents**: the included planner, generator, and healer agent definitions support test planning, creation, and debugging with Playwright tools.
- **GitHub Actions** for automated test workflows and Copilot development-environment setup.
- **Environment variables** for credentials, loaded locally from an ignored `.env` file or supplied as GitHub Actions secrets.

## Project structure

```text
.github/actions/cached-deps/     Dependency caching action
.github/agents/                  Playwright planner, generator, and healer definitions
.github/workflows/               GitHub Actions workflows
specs/                          Test plan and additional test documentation
tests/accounts/                 Account-specific scenarios
tests/authentication/           Login and session scenarios
tests/catalog/                  Product and cart scenarios
tests/checkout/                 Checkout scenarios
tests/fixtures/                 Shared Playwright fixtures
tests/helpers/                  Credential environment-variable helper
tests/pages/                    Page objects and reusable product component
tests/seed.spec.ts              Seed test for Playwright agent workflows
playwright.config.ts            Playwright configuration
```

## Getting started

### Prerequisites

- Node.js 20.12 or newer and npm.
- Internet access to the Sauce Demo site.

Install dependencies and the configured browser:

```bash
npm ci
npx playwright install chromium
```

### Configure credentials

Create a `.env` file in the project root using the credentials shown on the Sauce Demo login page:

```dotenv
STANDARD_USER=<standard-username>
LOCKED_OUT_USER=<locked-out-username>
PROBLEM_USER=<problem-username>
PERFORMANCE_GLITCH_USER=<performance-username>
ERROR_USER=<error-username>
VISUAL_USER=<visual-username>
SECRET_KEY=<shared-password>
```

`.env` is ignored by Git. Do not commit credentials. Existing process environment variables take precedence over values in the file; missing required variables produce an explicit error.

### Run tests

```bash
npm test
```

Run a specific scenario or view a local report:

```bash
npx playwright test login-validation
npx playwright show-report
```

The base URL, browser projects, `data-test` locator attribute, retries, and reporter are configured in [playwright.config.ts](playwright.config.ts). Playwright writes the HTML report to `playwright-report/`; in CI, a line reporter also writes progress to the log. Traces are collected on the first retry. Reports and traces can contain sensitive values; review them before sharing.

## CI workflows

[Playwright E-commerce Tests](.github/workflows/playwright.yml) runs on pushes and pull requests targeting `main`, or manually through `workflow_dispatch`. It uses Node.js LTS, the dependency-caching action, Playwright browser installation, and `npm test`. The job uses the `testing` GitHub environment and reads the credential variables above from Actions secrets. Secrets are not normally available to pull requests from forks, so those runs require an appropriately secured credential-provisioning strategy.

When the test step fails, the workflow uploads the complete HTML report directory as the `playwright-failure-report` artifact. Download and extract it from the workflow run's summary page, then run `npx playwright show-report <extracted-directory>` to view the results, errors, and available attachments. The upload reports an error if the report directory was not created.

[Copilot Setup Steps](.github/workflows/copilot-setup-steps.yml) installs Node.js dependencies and Playwright browsers for the Copilot environment. These workflows automate testing and setup; they do not deploy an application.
