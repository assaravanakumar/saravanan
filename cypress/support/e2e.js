import "./commands";

// Suppress uncaught exception errors from the application under test
Cypress.on("uncaught:exception", (err) => {
  if (err.message.includes("ResizeObserver loop limit exceeded")) {
    return false;
  }
  return true;
});

// Log test lifecycle events
beforeEach(function () {
  cy.log(`Starting test: ${this.currentTest.title}`);
});

afterEach(function () {
  if (this.currentTest.state === "failed") {
    cy.log(`Test failed: ${this.currentTest.title}`);
  }
});
