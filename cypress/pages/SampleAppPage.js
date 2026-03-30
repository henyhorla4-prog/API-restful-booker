const BasePage = require("./BasePage");

/**
 * Page object for the Sample App login page
 * Handles login interactions and status verification
 * @class SampleAppPage
 * @extends BasePage
 */
class SampleAppPage extends BasePage {
  constructor() {
    super("/sampleapp");

    this.selectors = {
      usernameInput: 'input[name="UserName"]',
      passwordInput: 'input[name="Password"]',
      statusLabel: "#loginstatus",
    };
  }

  /**
   * Fills the username input field
   * @param {string} username - The username to enter
   * @returns {void}
   */
  fillUsername(username) {
    cy.log(`Entering username: ${username}`);
    cy.get(this.selectors.usernameInput).clear().type(username);
  }

  /**
   * Fills the password input field (logging disabled for security)
   * @param {string} password - The password to enter
   * @returns {void}
   */
  fillPassword(password) {
    cy.log("Entering password");
    cy.get(this.selectors.passwordInput).clear().type(password, { log: false });
  }

  /**
   * Submits the login form by clicking the login/logout button
   * @returns {void}
   */
  submit() {
    cy.log("Submitting login form");
    cy.contains("button", /log in|log out/i).click();
  }

  /**
   * Asserts that the status label contains the expected text
   * @param {string} expectedText - The text to verify in the status label
   * @returns {void}
   */
  assertStatusContains(expectedText) {
    cy.log(`Verifying status contains: ${expectedText}`);
    cy.get(this.selectors.statusLabel).should("contain.text", expectedText);
  }
}

module.exports = new SampleAppPage();
