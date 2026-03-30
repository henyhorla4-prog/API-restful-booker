# UI Testing Playground Cypress BDD Framework

[![Cypress Tests](https://github.com/your-username/ui-testing-playground-cypress/workflows/Cypress%20UI%20Tests/badge.svg)](https://github.com/your-username/ui-testing-playground-cypress/actions)
[![Code Quality](https://github.com/your-username/ui-testing-playground-cypress/workflows/Code%20Quality%20Checks/badge.svg)](https://github.com/your-username/ui-testing-playground-cypress/actions)
[![Nightly Tests](https://github.com/your-username/ui-testing-playground-cypress/workflows/Nightly%20Cypress%20Tests/badge.svg)](https://github.com/your-username/ui-testing-playground-cypress/actions)
[![Performance](https://github.com/your-username/ui-testing-playground-cypress/workflows/Performance%20Monitoring/badge.svg)](https://github.com/your-username/ui-testing-playground-cypress/actions)

This project uses Cypress, Cucumber-style BDD, and the Page Object Model to automate `http://www.uitestingplayground.com`.

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.0.0
- npm >= 8.0.0

### Installation & Setup
```bash
npm install
npm run validate  # Verify setup
npm run cy:open   # Open Cypress Test Runner
```

### Running Tests
```bash
npm test              # Run all tests
npm run test:smoke    # Run smoke tests only
npm run test:ci       # Run tests for CI (parallel)
```

## 📊 Test Coverage

| Feature | Tests | Status |
|---------|-------|--------|
| Sample App Login | 2 | ✅ |
| Client Side Delay | 1 | ✅ |
| Dynamic Table | 1 | ✅ |
| Shadow DOM | 1 | ✅ |
| Alerts | 1 | ✅ |
| File Upload | 2 | ✅ |
| **Total** | **8** | **✅** |

## 🔄 CI/CD Pipeline

This project includes a comprehensive CI/CD pipeline with the following workflows:

### Main Workflows
- **Cypress UI Tests**: Parallel test execution across 4 containers
- **Code Quality Checks**: Linting, validation, and security scanning
- **Nightly Tests**: Cross-browser testing (Chrome, Firefox, Edge)
- **Performance Monitoring**: Lighthouse audits and performance metrics

### Key Features
- ✅ Parallel test execution (4x faster)
- ✅ Cross-browser compatibility testing
- ✅ Automatic dependency updates (Dependabot)
- ✅ Security vulnerability scanning
- ✅ Performance monitoring
- ✅ Artifact collection on failures
- ✅ Cypress Dashboard integration

For detailed CI/CD documentation, see [CI_CD_README.md](CI_CD_README.md).

## Covered flows

- Sample App login success and failure
- Client Side Delay
- Dynamic Table
- Shadow DOM
- Alerts
- File Upload

## Scope note

The target application does not provide native sign-up, product catalog, cart, or checkout pages. Because those routes do not exist on `uitestingplayground.com`, this framework documents that gap instead of adding misleading test cases for unsupported functionality.

## Standardized structure

```text
.
├── .github/workflows/cypress.yml
├── cypress.config.js
├── cypress
│   ├── e2e/features
│   ├── fixtures
│   ├── pages
│   └── support
│       ├── commands.js
│       ├── e2e.js
│       └── step_definitions
├── scripts/run-cypress.js
└── package.json
```

## NPM scripts

```bash
npm run cy:open
npm run cy:run
npm run cy:headed
npm run cy:verify
```

The Cypress launcher is standardized through `scripts/run-cypress.js`, which also neutralizes the local `ELECTRON_RUN_AS_NODE` override that was breaking Cypress on this macOS environment.

## Framework conventions

- Feature files live in `cypress/e2e/features`.
- Shared Cucumber step definitions live in `cypress/support/step_definitions`.
- Page objects expose a consistent `open()` entry point and keep route-specific selectors/actions together.
- Shared Cypress commands live in `cypress/support/commands.js`.
- CI runs the same framework through GitHub Actions.

## Run locally

```bash
npm install
npm run cy:run
```

For a visible browser run:

```bash
npm run cy:headed
```
