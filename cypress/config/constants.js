/**
 * Global constants for Cypress configuration and test timeouts
 * These values are centralized to ensure consistency across the project
 */

module.exports = {
  // Timeouts (in milliseconds)
  DEFAULT_COMMAND_TIMEOUT: 20000,
  PAGE_LOAD_TIMEOUT: 30000,
  DELAY_WAIT_TIMEOUT: 20000,
  IFRAME_TIMEOUT: 10000,

  // Retry configuration
  RETRY_COUNT_RUN_MODE: 1,
  RETRY_COUNT_OPEN_MODE: 0,

  // Base URL
  BASE_URL: "http://www.uitestingplayground.com",

  // Page paths
  PAGES: {
    SAMPLE_APP: "/",
    ALERTS: "/alerts",
    CLIENT_DELAY: "/clientdelay",
    DYNAMIC_TABLE: "/dynamictable",
    SHADOW_DOM: "/shadowdom",
    FILE_UPLOAD: "/upload",
  },
};
