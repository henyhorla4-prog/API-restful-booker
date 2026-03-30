const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const {
  addCucumberPreprocessorPlugin,
} = require("@badeball/cypress-cucumber-preprocessor");
const {
  createEsbuildPlugin,
} = require("@badeball/cypress-cucumber-preprocessor/esbuild");
const constants = require("./cypress/config/constants");

async function setupNodeEvents(on, config) {
  await addCucumberPreprocessorPlugin(on, config);

  on(
    "file:preprocessor",
    createBundler({
      plugins: [createEsbuildPlugin(config)],
    }),
  );

  return config;
}

module.exports = defineConfig({
  e2e: {
    async setupNodeEvents(on, config) {
      return setupNodeEvents(on, config);
    },
    specPattern: "cypress/e2e/features/**/*.feature",
    supportFile: "cypress/support/e2e.js",
    baseUrl: constants.BASE_URL,
    defaultCommandTimeout: constants.DEFAULT_COMMAND_TIMEOUT,
    pageLoadTimeout: constants.PAGE_LOAD_TIMEOUT,
    // SECURITY WARNING: chromeWebSecurity is disabled to allow cross-origin requests
    // This is ONLY for testing purposes and should NEVER be used in production
    // Enable this only if your application requires cross-origin access during testing
    chromeWebSecurity: false,
  },
  video: false,
  screenshotOnRunFailure: true,
  // Retry configuration: automatically retries failed tests in run mode
  // This helps mask flaky tests but should be monitored - ideally aim for 0 retries
  // for reliable tests that consistently pass or fail
  retries: {
    runMode: constants.RETRY_COUNT_RUN_MODE,
    openMode: constants.RETRY_COUNT_OPEN_MODE,
  },
});
