const BasePage = require("./BasePage");

/**
 * Page object for the Shadow DOM page
 * Handles interactions with shadow DOM elements and clipboard API
 * @class ShadowDomPage
 * @extends BasePage
 */
class ShadowDomPage extends BasePage {
  constructor() {
    super("/shadowdom");
  }

  /**
   * Navigates to the Shadow DOM page and prepares clipboard API for testing
   * @returns {void}
   */
  open() {
    super.open({
      onBeforeLoad(win) {
        // Add clipboard polyfill for browsers that don't support it
        if (!win.navigator.clipboard) {
          Object.defineProperty(win.navigator, "clipboard", {
            value: {
              writeText() {
                return Promise.resolve();
              },
            },
            configurable: true,
          });
        }

        // Ensure writeText method exists
        if (!win.navigator.clipboard.writeText) {
          win.navigator.clipboard.writeText = () => Promise.resolve();
        }

        cy.stub(win.navigator.clipboard, "writeText").resolves().as("clipboardWrite");
      },
    });
  }

  /**
   * Gets the shadow root of the guid-generator element
   * @returns {Cypress.Chainable} The shadow DOM root
   */
  getShadowRoot() {
    cy.log("Accessing shadow DOM root");
    return cy.get("guid-generator").shadow();
  }

  /**
   * Clicks the generate button to create a new GUID
   * @returns {void}
   */
  generateGuid() {
    cy.log("Generating new GUID");
    this.getShadowRoot().find("button").first().click();
  }

  /**
   * Clicks the copy button to copy the GUID to clipboard
   * @returns {void}
   */
  copyGuid() {
    cy.log("Copying GUID to clipboard");
    this.getShadowRoot().find("button").eq(1).click();
  }

  /**
   * Gets the current GUID value from the input field
   * @returns {Cypress.Chainable<string>} The GUID value
   */
  getGuidValue() {
    return this.getShadowRoot().find("input").invoke("val");
  }
}

module.exports = new ShadowDomPage();
