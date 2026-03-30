const BasePage = require("./BasePage");

/**
 * Page object for the File Upload page
 * Handles file uploads via browse button and drag-and-drop
 * @class UploadPage
 * @extends BasePage
 */
class UploadPage extends BasePage {
  constructor() {
    super("/upload");

    this.selectors = {
      iframe: "iframe",
      fileInput: 'input[type="file"]',
      dropzone: ".document-uploader",
    };
  }

  /**
   * Attaches a file using the browse file input control
   * @param {string} fileName - The filename to upload from fixtures
   * @returns {void}
   * @throws {Error} If the iframe or file input is not found
   */
  attachFileByBrowse(fileName) {
    cy.log(`Uploading file "${fileName}" via browse control`);
    cy.getIframeBody(this.selectors.iframe)
      .find(this.selectors.fileInput)
      .selectFile(`cypress/fixtures/${fileName}`, {
        force: true,
      });
  }

  /**
   * Attaches a file using drag-and-drop on the dropzone
   * @param {string} fileName - The filename to upload from fixtures
   * @returns {void}
   * @throws {Error} If the iframe or dropzone is not found
   */
  attachFileByDragAndDrop(fileName) {
    cy.log(`Uploading file "${fileName}" via drag-and-drop`);
    cy.getIframeBody(this.selectors.iframe)
      .find(this.selectors.dropzone)
      .selectFile(`cypress/fixtures/${fileName}`, {
        action: "drag-drop",
        force: true,
      });
  }

  /**
   * Asserts that the uploaded file appears in the list
   * @param {string} fileName - The filename to verify
   * @returns {void}
   */
  assertUploadedFileVisible(fileName) {
    cy.log(`Verifying file "${fileName}" appears in uploaded list`);
    cy.getIframeBody(this.selectors.iframe).should("contain.text", fileName);
  }
}

module.exports = new UploadPage();
