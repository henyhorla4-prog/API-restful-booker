const BasePage = require("./BasePage");

/**
 * Page object for the Dynamic Table page
 * Handles table data extraction and verification
 * @class DynamicTablePage
 * @extends BasePage
 */
class DynamicTablePage extends BasePage {
  constructor() {
    super("/dynamictable");

    this.selectors = {
      table: '[role="table"]',
      columnHeader: '[role="columnheader"]',
      row: '[role="row"]',
      cell: '[role="cell"]',
      chromeCpuSummary: "p.bg-warning",
    };
  }

  /**
   * Extracts the Chrome CPU value from the table
   * Finds the CPU column and retrieves the value for Chrome row
   * @returns {Cypress.Chainable<string>} The Chrome CPU value from the table
   * @throws {Error} If the CPU column cannot be found in the table
   */
  getChromeCpuFromTable() {
    cy.log("Extracting Chrome CPU value from table");
    return cy.get(this.selectors.table, { timeout: 30000 }).then(($table) => {
      const headers = [...$table.find(this.selectors.columnHeader)].map((header) =>
        header.textContent.trim(),
      );
      const cpuIndex = headers.indexOf("CPU");

      if (cpuIndex === -1) {
        const availableColumns = headers.join(", ");
        throw new Error(
          `CPU column not found in table. Available columns: ${availableColumns}`
        );
      }

      return cy
        .contains(this.selectors.row, "Chrome")
        .find(this.selectors.cell)
        .eq(cpuIndex)
        .invoke("text");
    });
  }

  /**
   * Gets the Chrome CPU value from the summary label
   * @returns {Cypress.Chainable<string>} The text content of the Chrome CPU summary
   */
  getChromeCpuFromLabel() {
    cy.log("Extracting Chrome CPU value from label");
    return cy.contains(this.selectors.chromeCpuSummary, "Chrome CPU").invoke("text");
  }
}

module.exports = new DynamicTablePage();
