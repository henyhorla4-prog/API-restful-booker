const BasePage = require("./BasePage");
const constants = require("../config/constants");

/**
 * Page object for the Client-Side Delay page
 * Handles client-side processing delays and result verification
 * @class ClientDelayPage
 * @extends BasePage
 */
class ClientDelayPage extends BasePage {
  constructor() {
    super("/clientdelay");

    this.selectors = {
      triggerButton: "#ajaxButton",
      successMessage: "#content p.bg-success",
    };
  }

  /**
   * Clicks the button to trigger client-side delay processing
   * @returns {void}
   */
  triggerDelay() {
    cy.log("Triggering client-side delay");
    cy.get(this.selectors.triggerButton).click();
  }

  /**
   * Asserts that the delayed result message is visible
   * Waits up to the configured timeout for the message to appear
   * @returns {void}
   */
  assertResultVisible() {
    cy.log("Verifying delayed result message is visible");
    cy.get(this.selectors.successMessage, { timeout: constants.DELAY_WAIT_TIMEOUT })
      .should("be.visible")
      .and("contain.text", "Data calculated on the client side.");
  }

  /**
   * Clicks the success result message
   * @returns {void}
   */
  clickResult() {
    cy.log("Clicking the result message");
    cy.get(this.selectors.successMessage, { timeout: constants.DELAY_WAIT_TIMEOUT }).click();
  }
}

module.exports = new ClientDelayPage();
