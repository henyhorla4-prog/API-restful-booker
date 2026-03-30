const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");
const sampleAppPage = require("../../pages/SampleAppPage");
const clientDelayPage = require("../../pages/ClientDelayPage");
const dynamicTablePage = require("../../pages/DynamicTablePage");
const shadowDomPage = require("../../pages/ShadowDomPage");
const alertsPage = require("../../pages/AlertsPage");
const uploadPage = require("../../pages/UploadPage");

// ============================================================================
// SAMPLE APP PAGE STEPS
// ============================================================================

/** Navigate to the Sample App login page */
Given("I open the Sample App page", () => {
  sampleAppPage.open();
});

/** Fill login credentials and submit the form */
When("I log in with username {string} and password {string}", (username, password) => {
  sampleAppPage.fillUsername(username);
  sampleAppPage.fillPassword(password);
  sampleAppPage.submit();
});

/** Verify that the login status message contains the expected text */
Then("I should see the login status {string}", (expectedText) => {
  sampleAppPage.assertStatusContains(expectedText);
});

// ============================================================================
// CLIENT-SIDE DELAY PAGE STEPS
// ============================================================================

/** Navigate to the Client-Side Delay page */
Given("I open the Client Side Delay page", () => {
  clientDelayPage.open();
});

/** Trigger the client-side delay processing */
When("I trigger the client-side delay", () => {
  clientDelayPage.triggerDelay();
});

/** Verify that the delayed result appears and click it */
Then("the delayed message should be displayed", () => {
  clientDelayPage.assertResultVisible();
  clientDelayPage.clickResult();
});

// ============================================================================
// DYNAMIC TABLE PAGE STEPS
// ============================================================================

/** Navigate to the Dynamic Table page */
Given("I open the Dynamic Table page", () => {
  dynamicTablePage.open();
});

/** Verify that Chrome CPU values match between table and label */
Then("the Chrome CPU values should match", () => {
  dynamicTablePage.getChromeCpuFromTable().then((tableValue) => {
    dynamicTablePage.getChromeCpuFromLabel().then((labelText) => {
      const labelValue = labelText.split(":").pop().trim();
      expect(tableValue.trim()).to.eq(labelValue);
    });
  });
});

// ============================================================================
// SHADOW DOM PAGE STEPS
// ============================================================================

/** Navigate to the Shadow DOM page */
Given("I open the Shadow DOM page", () => {
  shadowDomPage.open();
});

/** Generate a new GUID in the shadow DOM element */
When("I generate a new GUID", () => {
  shadowDomPage.generateGuid();
});

/** Copy the generated GUID to clipboard */
When("I copy the generated GUID", () => {
  shadowDomPage.copyGuid();
});

/** Verify that the clipboard write was called with the generated GUID */
Then("the clipboard should match the generated GUID", () => {
  shadowDomPage.getGuidValue().then((guidValue) => {
    cy.get("@clipboardWrite").should("have.been.calledOnceWith", guidValue);
  });
});

// ============================================================================
// ALERTS PAGE STEPS
// ============================================================================

/** Navigate to the Alerts page */
Given("I open the Alerts page", () => {
  alertsPage.open();
});

/** Accept the alert dialog */
When("I accept the alert dialog", () => {
  alertsPage.clickAlert();
});

/** Accept the confirm dialog */
When("I accept the confirm dialog", () => {
  alertsPage.clickConfirm();
});

/** Submit the prompt dialog with a specific value */
When("I submit the prompt dialog with {string}", (promptValue) => {
  alertsPage.overridePrompt(promptValue);
  alertsPage.clickPrompt();
});

/** Verify that alert messages contain the expected prompt value and all dialogs were called */
Then("the prompt result alert should mention {string}", (promptValue) => {
  cy.get("@alertStub").should((stub) => {
    const messages = stub.getCalls().map((call) => call.args[0]);

    expect(messages[0]).to.contain("working day");
    expect(messages[messages.length - 1]).to.contain(promptValue);
  });

  cy.get("@confirmStub").should("have.been.calledOnce");
  cy.get("@promptStub").should("have.been.calledOnce");
});

// ============================================================================
// FILE UPLOAD PAGE STEPS
// ============================================================================

/** Navigate to the File Upload page */
Given("I open the File Upload page", () => {
  uploadPage.open();
});

/** Upload a file using the browse control */
When("I upload {string} using the browse control", (fileName) => {
  uploadPage.attachFileByBrowse(fileName);
});

/** Upload a file using drag and drop */
When("I upload {string} using drag and drop", (fileName) => {
  uploadPage.attachFileByDragAndDrop(fileName);
});

/** Verify that a file appears in the uploaded file list */
Then("{string} should appear in the uploaded file list", (fileName) => {
  uploadPage.assertUploadedFileVisible(fileName);
});
