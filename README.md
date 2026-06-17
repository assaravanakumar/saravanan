# Test Automation Framework

A dual-framework test automation suite for web applications using **Cypress** and **Playwright** with JavaScript.

**Target Application:** [SauceDemo](https://www.saucedemo.com) — a sample e-commerce app

---

## Project Structure

```
├── cypress/
│   ├── e2e/               # Test specs
│   │   ├── login.cy.js
│   │   ├── inventory.cy.js
│   │   ├── checkout.cy.js
│   │   └── api.cy.js
│   ├── fixtures/          # Test data
│   ├── pages/             # Page Object Models
│   │   ├── LoginPage.js
│   │   ├── InventoryPage.js
│   │   ├── CartPage.js
│   │   └── CheckoutPage.js
│   └── support/           # Commands & hooks
│       ├── commands.js
│       └── e2e.js
├── playwright/
│   ├── tests/             # Test specs
│   │   ├── auth.setup.js
│   │   ├── login.spec.js
│   │   ├── inventory.spec.js
│   │   ├── checkout.spec.js
│   │   └── api.spec.js
│   ├── fixtures/          # Test data & base fixture
│   ├── pages/             # Page Object Models
│   │   ├── LoginPage.js
│   │   ├── InventoryPage.js
│   │   ├── CartPage.js
│   │   └── CheckoutPage.js
│   └── .auth/             # Auth state storage (gitignored)
├── .github/workflows/
│   └── test.yml           # CI/CD pipeline
├── cypress.config.js
├── playwright.config.js
└── package.json
```

---

## Prerequisites

- Node.js >= 18.0.0
- npm >= 8.0.0

---

## Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install --with-deps

# Copy env file (optional — defaults are pre-configured for SauceDemo)
cp .env.example .env
```

---

## Running Tests

### Cypress

```bash
# Open interactive Test Runner
npm run cy:open

# Run all tests headless
npm run cy:run

# Run on specific browser
npm run cy:run:chrome

# Run headed
npm run cy:run:headed

# Run smoke tests only
npm run cy:run:smoke
```

### Playwright

```bash
# Run all tests
npm run pw:test

# Run headed (visible browser)
npm run pw:test:headed

# Open interactive UI mode
npm run pw:test:ui

# Debug mode (step through)
npm run pw:test:debug

# Run smoke tests only
npm run pw:test:smoke

# View HTML report
npm run pw:report

# Generate tests with Codegen
npm run pw:codegen
```

### Run Both Frameworks

```bash
npm run test:all
```

---

## Test Coverage

| Area | Cypress Tests | Playwright Tests |
|------|:---:|:---:|
| Login (valid/invalid/edge cases) | 9 | 8 |
| Inventory / Product sorting | 10 | 10 |
| Cart & Checkout flow | 9 | 8 |
| API tests (CRUD + schema) | 13 | 13 |

### Browsers (Playwright)

| Project | Browser |
|---------|---------|
| chromium | Chrome/Edge |
| firefox | Firefox |
| webkit | Safari |
| mobile-chrome | Pixel 5 (mobile) |
| api-tests | Chromium (API only) |

---

## Key Features

- **Page Object Model (POM)** — all pages abstracted for maintainability
- **Session-based auth** — Cypress uses `cy.session()`, Playwright uses `storageState`
- **Custom fixtures** — Playwright uses extended `test` fixture for DI
- **Custom commands** — Cypress has reusable `cy.login()`, `cy.addToCart()`, etc.
- **Tagged tests** — run by `@smoke`, `@regression`, or `@api` tags
- **API testing** — both frameworks test REST API (reqres.in)
- **CI/CD** — GitHub Actions with parallel matrix execution
- **Retry on failure** — 2 retries in CI for both frameworks

---

## CI/CD

GitHub Actions runs on every push and pull request:

- Cypress: Chrome + Firefox in parallel
- Playwright: Chromium + Firefox + WebKit in parallel
- Playwright API: Separate job for API tests
- Artifacts: HTML reports and screenshots uploaded on failure
