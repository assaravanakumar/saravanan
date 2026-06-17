class LoginPage {
  get usernameInput() {
    return cy.get('[data-test="username"]');
  }

  get passwordInput() {
    return cy.get('[data-test="password"]');
  }

  get loginButton() {
    return cy.get('[data-test="login-button"]');
  }

  get errorMessage() {
    return cy.get('[data-test="error"]');
  }

  get errorButton() {
    return cy.get('[data-test="error-button"]');
  }

  visit() {
    cy.visit("/");
    return this;
  }

  enterUsername(username) {
    this.usernameInput.clear().type(username);
    return this;
  }

  enterPassword(password) {
    this.passwordInput.clear().type(password);
    return this;
  }

  clickLogin() {
    this.loginButton.click();
    return this;
  }

  login(username, password) {
    this.enterUsername(username).enterPassword(password).clickLogin();
    return this;
  }

  assertErrorMessage(message) {
    this.errorMessage.should("be.visible").and("contain.text", message);
    return this;
  }

  dismissError() {
    this.errorButton.click();
    return this;
  }

  assertOnLoginPage() {
    cy.url().should("eq", `${Cypress.config("baseUrl")}/`);
    this.loginButton.should("be.visible");
    return this;
  }
}

module.exports = new LoginPage();
