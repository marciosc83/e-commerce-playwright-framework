## Test Plan Prompt Instructions
- This is a web application that simulates an e-commerce site, created solely for practice purposes.
- Refer to the baseURL in the ```playwright.config.ts``` file
- In the First page (Login page), the username and password fields are displayed, as wel as the Login (submit) button.
- Also in the First page (Login page), there are a set of valid usernames that can be used and one single password. With these credentials, it' is possible to perform actions on this website.
- Create a Test Plan file named ```e-commerce-test-plan.md``` in the specs directory explorying the different workflows with the different credentials available.

## Test Generation Prompt Instructions
- The Test Plan created looks good! 
- Now create the Playwright automated test cases, considering the Test Plan's scope. 
- Keep in mynd that the test user credential are stored locally in an .env file and in the remote repository, they will be stored as environment secrets.

## Test Healing Prompt Instructions
- Run the tests, analyze and debug, if necessary, any tests that fail for some reason and fix them.

## Comments
- Add comments to all the test files (spec.ts files) to make the code easier to understand.

## Page Object Model
- Refactor the tests code by applying the Page Object Model pattern.

## README
- In the root folder, create a README.md file explaining this project. Make sure to include the context of the application under test, which is a simple web e-commerce (https://www.saucedemo.com/). 
- Also, include the technologies used in the project such as: Typescript, Playwright, Playwright Agents, best practices (Page Object Model, fixtures), CI/CD Pipeline Workflows, among others.