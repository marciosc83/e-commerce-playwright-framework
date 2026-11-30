# E-Commerce Application Test Plan

## Application Overview

Functional test plan for the practice e-commerce application at https://www.saucedemo.com/ (baseURL in playwright.config.ts). Login offers six usernames and a shared password supplied through environment variables. Tests use a fresh browser context and empty cart unless stated otherwise. The ```STANDARD USER``` account is the baseline; special-account scenarios intentionally exercise the same critical flows to reveal account-specific behavior. Run each test independently and record any mismatch from its expected result as a defect.

## Test Scenarios

### 1. Authentication and session workflows

**Seed:** `tests/seed.spec.ts`

#### 1.1. ```STANDARD USER``` can log in and log out

**File:** `tests/authentication/standard-user-login.spec.ts`

**Steps:**
  1. Start in a fresh browser context with no saved cookies or site storage, then open the configured baseURL.
    - expect: The Swag Labs login page is displayed with Username, Password, and Login controls.
  2. Enter ```STANDARD USER``` valid credentials, then submit Login.
    - expect: Login succeeds and the Products inventory page is displayed.
    - expect: The cart is initially empty.
  3. Open the navigation menu and choose Logout.
    - expect: The login page is displayed and the authenticated session has ended.

#### 1.2. Login rejects incomplete and invalid credentials

**File:** `tests/authentication/login-validation.spec.ts`

**Steps:**
  1. Start with a fresh browser context and open the configured baseURL.
    - expect: The login form is displayed.
  2. Submit the form with both fields empty.
    - expect: Login is rejected and an actionable required-username validation message is shown.
  3. Enter ```STANDARD USER```, leave the password empty, and submit.
    - expect: Login is rejected and a required-password validation message is shown.
  4. Enter an unrecognized username and an incorrect password, then submit.
    - expect: Login is rejected, the user remains on the login page, and an invalid-credentials message is shown.

#### 1.3. Locked-out account cannot log in

**File:** `tests/authentication/locked-out-user.spec.ts`

**Steps:**
  1. Start in a fresh browser context and open the configured baseURL.
    - expect: The login form is displayed.
  2. Enter ```LOCKED OUT USER``` valid credentials, then submit Login.
    - expect: Authentication is denied with a clear locked-out account message.
    - expect: The user remains on the login page and cannot access inventory.

#### 1.4. All other provided accounts can authenticate

**File:** `tests/authentication/available-user-accounts.spec.ts`

**Steps:**
  1. Run this check separately from a fresh browser context for each account: ```PROBLEM USER```, ```PERFORMANCE GLITHC USER```, ```ERROR USER```, and ```VISUAL USER```. Open the configured baseURL for each run.
    - expect: The login form is displayed at the start of each run.
  2. For the current account, enter its valid credentials, then submit Login.
    - expect: Authentication succeeds and the Products inventory page loads for each account.
    - expect: Any unusual delay, layout change, or account-specific error is recorded for follow-up.
  3. Log out before starting the next account run.
    - expect: The session ends and the next account run starts unauthenticated.

### 2. Catalog and cart workflows

**Seed:** `tests/seed.spec.ts`

#### 2.1. Products can be sorted by each available order

**File:** `tests/catalog/product-sorting.spec.ts`

**Steps:**
  1. Start in a fresh browser context, log in as ```STANDARD USER``` with valid credentials, and open the Products page.
    - expect: The inventory displays six products and the default order is Name (A to Z).
  2. Select Name (Z to A), then inspect the displayed product sequence.
    - expect: Products are ordered by name descending.
  3. Select Price (low to high), then inspect the displayed product sequence and prices.
    - expect: Products are ordered by price ascending.
  4. Select Price (high to low), then inspect the displayed product sequence and prices.
    - expect: Products are ordered by price descending.

#### 2.2. Product details and cart add/remove stay consistent

**File:** `tests/catalog/product-details-and-cart.spec.ts`

**Steps:**
  1. Start in a fresh browser context, log in as ```STANDARD USER``` with valid credentials, and open the Products page.
    - expect: The inventory is shown with an empty cart.
  2. Open Sauce Labs Backpack from the inventory.
    - expect: The detail page identifies Sauce Labs Backpack and displays its description and price.
  3. Add the product to the cart.
    - expect: The cart count changes to one and the product action changes to Remove.
  4. Open the cart and review the line item.
    - expect: The cart contains one Sauce Labs Backpack with quantity one and the expected price.
  5. Remove the item, then return to the Products page.
    - expect: The cart is empty and the product can be added again.

#### 2.3. Cart retains multiple selected products

**File:** `tests/catalog/multi-item-cart.spec.ts`

**Steps:**
  1. Start in a fresh browser context, log in as ```STANDARD USER``` with valid credentials, and open the Products page.
    - expect: The Products page is displayed with an empty cart.
  2. Add two different products to the cart, including one from a product detail page and one from the inventory list.
    - expect: The cart count reflects two selected products.
  3. Open the cart and compare each line item against the selected products.
    - expect: Both correct products are present with quantity one and correct prices.
    - expect: Removing one item updates the cart count and leaves the other item intact.
  4. Choose Continue Shopping.
    - expect: The Products page is displayed and the remaining cart item is preserved.

### 3. Checkout workflows

**Seed:** `tests/seed.spec.ts`

#### 3.1. Checkout information fields are required

**File:** `tests/checkout/checkout-required-fields.spec.ts`

**Steps:**
  1. Start in a fresh browser context, log in as ```STANDARD USER``` with valid credentials, add one product, open the cart, and select Checkout.
    - expect: The Checkout: Your Information form is displayed with First Name, Last Name, and Zip/Postal Code fields.
  2. Submit Continue with all fields empty.
    - expect: Checkout does not advance and a message identifies the first required field.
  3. Fill First Name only and submit; then fill Last Name while leaving Zip/Postal Code empty and submit; finally fill Zip/Postal Code and submit.
    - expect: The missing required field is identified at each step.
    - expect: Checkout remains on the information form until all three fields are populated, then advances to the order overview.

#### 3.2. ```STANDARD USER``` completes a purchase

**File:** `tests/checkout/complete-purchase.spec.ts`

**Steps:**
  1. Start in a fresh browser context, log in as ```STANDARD USER``` with valid credentials, add two different products, open the cart, and select Checkout.
    - expect: The checkout information form opens with the selected products retained in the cart.
  2. Enter a first name, last name, and zip/postal code, then select Continue.
    - expect: The order overview lists the selected products and their prices.
    - expect: The item subtotal, tax, and total are displayed, with total equal to subtotal plus tax.
  3. Select Finish.
    - expect: The order confirmation page displays a successful completion message.
    - expect: The order can be returned from using Back Home.

### 4. Credential-specific workflow coverage

**Seed:** `tests/seed.spec.ts`

#### 4.1. Problem user catalog data matches product details

**File:** `tests/accounts/problem-user-catalog.spec.ts`

**Steps:**
  1. Start in a fresh browser context, log in as ```PROBLEM USER``` with valid credentials, and open the Products page.
    - expect: Login succeeds and the inventory is displayed.
  2. For each displayed product, compare its name, image, and price with its product detail page; then return to the inventory.
    - expect: Each image, name, price, and detail page refer to the same product.
    - expect: Any mismatch is captured with the affected product and account.
  3. Add one product to the cart and verify the cart line item matches the selected product.
    - expect: The cart contains the selected product with the correct name, quantity, and price.

#### 4.2. Error user cart actions update the intended items

**File:** `tests/accounts/error-user-cart.spec.ts`

**Steps:**
  1. Start in a fresh browser context, log in as ```ERROR USER``` with valid credentials, and open the Products page.
    - expect: Login succeeds and the inventory is displayed.
  2. Add two distinct products, then remove one of them.
    - expect: Each action affects only the intended product.
    - expect: The cart count and cart contents stay consistent with the actions.
  3. Open the cart and verify the remaining product.
    - expect: The correct remaining product, quantity, and price are shown without an unexpected error.

#### 4.3. Performance glitch user eventually reaches inventory

**File:** `tests/accounts/performance-glitch-login.spec.ts`

**Steps:**
  1. Start in a fresh browser context and open the configured baseURL.
    - expect: The login form is interactive.
  2. Enter ```PERFORMANCE GLITCH USER``` valid credentials, submit Login, and wait using the application's normal navigation/load conditions rather than a fixed sleep.
    - expect: The Products page eventually loads within the test's configured timeout.
    - expect: The resulting page is usable and the login flow does not end in an error state.

#### 4.4. Visual user shopping flow remains usable

**File:** `tests/accounts/visual-user-layout.spec.ts`

**Steps:**
  1. Start in a fresh browser context, log in as ```VISUAL USER``` with valid credentials, and open the Products page at the configured desktop viewport.
    - expect: The inventory, product names, prices, sort control, menu, and cart are visible and usable.
    - expect: Any account-specific visual difference from the ```STANDARD USER``` baseline is recorded.
  2. Open a product detail page, add the product, and open the cart.
    - expect: Product details and cart controls remain visible and operable.
    - expect: The correct selected product appears in the cart.
