# CI/CD Pipeline Documentation

This document describes the comprehensive CI/CD pipeline setup for the Cypress BDD test automation framework.

## 🚀 Pipeline Overview

The CI/CD pipeline consists of multiple GitHub Actions workflows that provide comprehensive testing, quality assurance, and monitoring capabilities.

### Workflows

| Workflow | Trigger | Purpose | Status |
|----------|---------|---------|--------|
| **Cypress UI Tests** | Push/PR to main/develop | Main test execution | ![Cypress Tests](https://github.com/your-username/ui-testing-playground-cypress/workflows/Cypress%20UI%20Tests/badge.svg) |
| **Code Quality Checks** | Push/PR to main/develop | Linting, validation, security | ![Code Quality](https://github.com/your-username/ui-testing-playground-cypress/workflows/Code%20Quality%20Checks/badge.svg) |
| **Nightly Tests** | Scheduled (2 AM UTC) | Cross-browser testing | ![Nightly Tests](https://github.com/your-username/ui-testing-playground-cypress/workflows/Nightly%20Cypress%20Tests/badge.svg) |
| **Performance Monitoring** | Manual trigger | Performance & Lighthouse audits | ![Performance](https://github.com/your-username/ui-testing-playground-cypress/workflows/Performance%20Monitoring/badge.svg) |

## 🔧 Main Test Workflow (`cypress.yml`)

### Features
- **Parallel Execution**: Tests run across 4 containers for faster execution
- **Multi-environment Support**: Configurable base URLs for staging/production
- **Cypress Dashboard Integration**: Test results recorded and visualized
- **Artifact Upload**: Screenshots and videos captured on failures
- **Test Results Summary**: Comprehensive reporting in GitHub UI

### Triggers
- Push to `main`, `master`, or `develop` branches
- Pull requests targeting these branches
- Manual workflow dispatch with environment selection

### Environment Variables
```bash
CYPRESS_BASE_URL=http://www.uitestingplayground.com  # Default
CYPRESS_RECORD_KEY=***                              # From secrets
GITHUB_TOKEN=***                                    # Auto-provided
```

## 🧹 Code Quality Workflow (`code-quality.yml`)

### Checks Performed
- **Syntax Validation**: Node.js syntax checking for all JS files
- **Security Audit**: npm audit for vulnerability scanning
- **Cypress Validation**: Configuration file validation
- **Structure Verification**: Ensures required directories and files exist
- **Test Coverage**: Optional code coverage reporting

### Quality Metrics
- Feature files count
- Page object files count
- Step definition files count
- Security vulnerability assessment

## 🌙 Nightly Testing (`nightly-tests.yml`)

### Cross-Browser Testing
- **Chrome**: Primary browser for CI
- **Firefox**: Cross-browser compatibility
- **Edge**: Microsoft browser testing

### Schedule
- Runs every night at 2:00 AM UTC
- Manual trigger available for on-demand testing
- 30-day artifact retention for debugging

## 📊 Performance Monitoring (`performance.yml`)

### Lighthouse Audits
- Performance scoring (target: 80+)
- Accessibility scoring (target: 90+)
- Best practices scoring (target: 90+)
- SEO scoring (target: 80+)

### Performance Metrics
- Page load times
- Core Web Vitals
- Bundle size analysis
- Runtime performance monitoring

## 🔄 Dependency Management

### Dependabot Configuration (`.github/dependabot.yml`)
- **Weekly Updates**: Monday 9:00 AM
- **Security-First**: Prioritizes security updates
- **Selective Updates**: Ignores major version bumps for critical packages
- **Automated PRs**: Creates pull requests for dependency updates

### Supported Ecosystems
- npm packages
- GitHub Actions

## 📋 Available npm Scripts

```bash
# Development
npm run cy:open          # Open Cypress Test Runner
npm run cy:headed        # Run tests with browser UI

# CI/CD
npm run test:ci          # Run tests for CI (parallel, recorded)
npm run test:smoke       # Run smoke tests (login only)
npm run test:regression  # Run all regression tests

# Quality Assurance
npm run lint             # Syntax validation
npm run validate         # Full validation (lint + cypress)
npm run pre-commit       # Pre-commit checks

# Maintenance
npm run clean            # Clean install
npm run ci               # Full CI pipeline locally
```

## 🔐 Required Secrets

### Cypress Dashboard (Optional but Recommended)
```
CYPRESS_RECORD_KEY=your_cypress_dashboard_record_key
```

### Notifications (Optional)
```
SLACK_WEBHOOK_URL=https://hooks.slack.com/...
```

## 🚦 Status Checks

The pipeline provides comprehensive status checks:

### Required Checks
- ✅ Cypress UI Tests
- ✅ Code Quality Checks
- ✅ Security Audit

### Branch Protection
Configure branch protection rules to require:
- All CI checks to pass
- Up-to-date branches
- Code reviews for pull requests

## 📊 Test Results & Reporting

### Cypress Dashboard
- Real-time test execution monitoring
- Historical test results
- Performance trends
- Failure analytics

### GitHub UI Integration
- Test results in pull request checks
- Artifact downloads for failed tests
- Performance metrics in workflow summaries

### Artifact Retention
- Screenshots: 7 days (CI), 30 days (nightly)
- Videos: 7 days (CI), 30 days (nightly)
- Performance reports: 30 days

## 🛠️ Local Development Setup

### Prerequisites
```bash
Node.js >= 18.0.0
npm >= 8.0.0
```

### Setup
```bash
npm install
npm run validate  # Verify setup
npm run cy:open   # Start development
```

### Pre-commit Hooks
```bash
npm run pre-commit  # Run before pushing
```

## 🔄 Workflow Customization

### Adding New Test Environments
1. Update workflow inputs in `cypress.yml`
2. Add environment-specific configuration
3. Update base URL logic

### Adding New Browsers
1. Update matrix strategy in workflows
2. Ensure browser compatibility
3. Update artifact naming

### Custom Notifications
1. Add webhook URLs to secrets
2. Update notification steps in workflows
3. Configure conditional notifications

## 📈 Monitoring & Analytics

### Key Metrics to Track
- Test execution time trends
- Failure rates by test/feature
- Browser compatibility issues
- Performance regression alerts

### Dashboard Integration
- Cypress Dashboard for detailed analytics
- GitHub Insights for workflow performance
- Codecov for coverage tracking (if enabled)

## 🚨 Troubleshooting

### Common Issues

**Tests failing in CI but passing locally:**
- Check environment variables
- Verify base URL configuration
- Review browser differences

**Workflow timeouts:**
- Increase timeout values in workflow
- Optimize test execution
- Consider test parallelization

**Artifact upload failures:**
- Check storage quotas
- Review retention policies
- Verify file paths

### Debug Mode
Run workflows with debug logging:
```yaml
- name: Enable debug logging
  run: echo "ACTIONS_RUNNER_DEBUG=true" >> $GITHUB_ENV
```

## 📚 Additional Resources

- [Cypress Documentation](https://docs.cypress.io)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Cypress Dashboard](https://dashboard.cypress.io)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)

## 🤝 Contributing

1. Create feature branch from `develop`
2. Make changes with tests
3. Ensure CI passes
4. Create pull request
5. Wait for review and CI completion

---

**Last Updated**: March 2024
**Pipeline Version**: 2.0