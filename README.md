# Playwright QA Starter

A TypeScript end-to-end test starter using **Playwright Test**, the **Page Object Model**, and [SauceDemo](https://www.saucedemo.com) as the target application.

## Features

- **Page Object Model** — login, inventory, cart, and checkout pages
- **Shared fixtures** — page objects plus a logged-in inventory session
- **Coverage** — authentication, product sorting, cart, and checkout
- **HTML reports** — Playwright report with traces, screenshots, and video on failure
- **CI** — GitHub Actions runs Chromium tests on every push and pull request

## Project structure

```
├── .github/workflows/playwright.yml
├── pages/
│   ├── login.page.ts
│   ├── inventory.page.ts
│   ├── cart.page.ts
│   └── checkout.page.ts
├── tests/
│   ├── fixtures.ts
│   ├── login.spec.ts
│   ├── inventory.spec.ts
│   └── checkout.spec.ts
├── utils/config.ts
├── playwright.config.ts
└── package.json
```

## Prerequisites

- Node.js 20+
- npm

## Setup

```bash
npm install
npx playwright install --with-deps chromium
```

## Run tests

```bash
# Headless Chromium
npm test

# Headed browser
npm run test:headed

# Interactive UI mode
npm run test:ui

# Debug a failing test
npm run test:debug

# One file
npx playwright test tests/login.spec.ts
```

Open the last HTML report with:

```bash
npm run report
```

## Test suites

| Suite | What it covers |
|-------|----------------|
| `login.spec.ts` | Valid login, invalid credentials, locked user, missing username or password |
| `inventory.spec.ts` | Sort by name and price, add a named product to the cart |
| `checkout.spec.ts` | Single-item and multi-item checkout, required-field validation |

SauceDemo accounts used by the suite:

| User | Password | Purpose |
|------|----------|---------|
| `standard_user` | `secret_sauce` | Happy-path shopping flows |
| `locked_out_user` | `secret_sauce` | Login rejection |

Override the target URL or password with `BASE_URL` and `SAUCE_PASSWORD` if needed.

## CI

The workflow in `.github/workflows/playwright.yml` runs on every push and pull request:

1. Installs npm dependencies
2. Installs Playwright Chromium
3. Runs the full suite
4. Uploads the HTML report as an artifact

Download the report from the **Actions** tab → select the workflow run → **Artifacts**.

## Why SauceDemo?

[SauceDemo](https://www.saucedemo.com) is a stable demo store built for automation practice: predictable `data-test` selectors, no CAPTCHA, and a realistic login → browse → cart → checkout path.
