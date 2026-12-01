## Running the e-commerce tests

The specs use page objects in `tests/pages` for page-specific locators and
actions. `tests/fixtures/fixtures.ts` provides those objects to each test using its
isolated Playwright page; account credentials remain in `tests/helpers`.

Use Node.js 20.12 or newer and install dependencies with `npm ci`. Create a
local `.env` file containing the following environment variable names (without
committing their values): `STANDARD_USER`, `LOCKED_OUT_USER`, `PROBLEM_USER`,
`PERFORMANCE_GLITCH_USER`, `ERROR_USER`, `VISUAL_USER`, and `SECRET_KEY`. The
last variable is the shared password. Existing process environment variables
take precedence over `.env`; CI maps the same names from GitHub Actions secrets.
Run `npm test` or select a scenario with `npx playwright test login-validation`.
Test reports and traces can contain credential values; handle them as sensitive and do not publish them without reviewing their contents.

The special accounts deliberately expose defects in the practice application.
Three tests are marked `test.fixme` for known cart removal, product image, and product title alignment defects. Their assertions retain the intended behavior;
remove the markers to check whether the application defects have been fixed.
GitHub Actions does not provide repository secrets to workflows triggered by fork pull requests; those runs need an appropriately secured credential provisioning strategy.
