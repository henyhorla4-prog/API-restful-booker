/**
 * Base class for all page objects
 * Provides common functionality for page interaction
 * @class BasePage
 */
class BasePage {
  /**
   * Initialize a page with a path
   * @param {string} path - The path to the page
   */
  constructor(path) {
    this.path = path;
  }

  /**
   * Navigate to the page
   * @param {object} [options={}] - Cypress visit options
   * @returns {void}
   */
  open(options = {}) {
    cy.visit(this.path, options);
  }
}

module.exports = BasePage;
