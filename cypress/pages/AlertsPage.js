const BasePage = require("./BasePage");

/**
 * Page object for the Alerts testing page
 * Handles interactions with alert, confirm, and prompt dialogs
 * @class AlertsPage
 * @extends BasePage
 */
class AlertsPage extends BasePage {
  constructor() {
    super("/alerts");

    this.selectors = {
      alertButton: "#alertButton",
      confirmButton: "#confirmButton",
      promptButton: "#promptButton",
    };
  }

  /**
   * Navigates to the alerts page and stubs dialog methods
   * @param {string} [defaultPromptValue="custom answer"] - Default value for the prompt dialog
   * @returns {void}
   */
  open(defaultPromptValue = "custom answer") {
    super.open();

    cy.window().then((win) => {
      cy.stub(win, "alert").as("alertStub");
      cy.stub(win, "confirm").returns(true).as("confirmStub");
      cy.stub(win, "prompt").returns(defaultPromptValue).as("promptStub");
    });
  }

  /**
   * Clicks the alert button to trigger an alert dialog
   * @returns {void}
   */
  clickAlert() {
    cy.get(this.selectors.alertButton).click();
  }

  /**
   * Clicks the confirm button to trigger a confirm dialog
   * @returns {void}
   */
  clickConfirm() {
    cy.get(this.selectors.confirmButton).click();
  }

  /**
   * Clicks the prompt button to trigger a prompt dialog
   * @returns {void}
   */
  clickPrompt() {
    cy.get(this.selectors.promptButton).click();
  }

  /**
   * Overrides the default prompt value
   * @param {string} promptValue - The value to return from the prompt dialog
   * @returns {void}
   */
  overridePrompt(promptValue) {
    cy.window().then((win) => {
      win.prompt.restore();
      cy.stub(win, "prompt").returns(promptValue).as("promptStub");
    });
  }
}

module.exports = new AlertsPage();
