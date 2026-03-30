/**
 * Custom command to get the body element from an iframe
 * @param {string} iframeSelector - CSS selector for the iframe element
 * @returns {Cypress.Chainable} The iframe body element
 * @throws {Error} If iframe is not found or body is empty
 */
Cypress.Commands.add("getIframeBody", (iframeSelector) => {
  return cy
    .get(`${iframeSelector}`, { timeout: 10000 })
    .should("exist", `iframe with selector "${iframeSelector}" not found`)
    .its("0.contentDocument.body")
    .should(
      "not.be.empty",
      `iframe body is empty or not accessible for "${iframeSelector}"`
    )
    .then(cy.wrap);
});
