# OrangeHRM Automation Testing Project

## Overview

Automation testing project using Playwright and TypeScript for OrangeHRM.

## Tech Stack

- Playwright
- TypeScript
- Node.js

## Project Structure

```text
├── helpers
├── pages
├── resources
├── tests
├── utils
├── playwright.config.ts
└── README.md
```

## Installation

```bash
npm install
npx playwright install
```

## Run Tests

Run all tests:

```bash
npx playwright test
```

Run login tests:

```bash
npx playwright test tests/login.spec.ts
```

Run PIM tests:

```bash
npx playwright test tests/pim.spec.ts
```

## Report

```bash
npx playwright show-report
```

## Author

Do Thi Thanh Nuong