class CheckoutPage {
  get firstNameInput() {
    return cy.get('[data-test="firstName"]');
  }

  get lastNameInput() {
    return cy.get('[data-test="lastName"]');
  }

  get postalCodeInput() {
    return cy.get('[data-test="postalCode"]');
  }

  get continueButton() {
    return cy.get('[data-test="continue"]');
  }

  get cancelButton() {
    return cy.get('[data-test="cancel"]');
  }

  get errorMessage() {
    return cy.get('[data-test="error"]');
  }

  get finishButton() {
    return cy.get('[data-test="finish"]');
  }

  get successMessage() {
    return cy.get('[data-test="complete-header"]');
  }

  get summaryTotal() {
    return cy.get('[data-test="total-label"]');
  }

  get summaryItems() {
    return cy.get('[data-test="cart-item"]');
  }

  visitStepOne() {
    cy.visit("/checkout-step-one.html");
    return this;
  }

  assertOnStepOne() {
    cy.url().should("include", "/checkout-step-one.html");
    return this;
  }

  assertOnStepTwo() {
    cy.url().should("include", "/checkout-step-two.html");
    return this;
  }

  assertOnComplete() {
    cy.url().should("include", "/checkout-complete.html");
    return this;
  }

  fillInformation(firstName, lastName, postalCode) {
    this.firstNameInput.clear().type(firstName);
    this.lastNameInput.clear().type(lastName);
    this.postalCodeInput.clear().type(postalCode);
    return this;
  }

  clickContinue() {
    this.continueButton.click();
    return this;
  }

  clickFinish() {
    this.finishButton.click();
    return this;
  }

  clickCancel() {
    this.cancelButton.click();
    return this;
  }

  assertErrorMessage(message) {
    this.errorMessage.should("be.visible").and("contain.text", message);
    return this;
  }

  assertOrderSuccess() {
    this.successMessage
      .should("be.visible")
      .and("contain.text", "Thank you for your order");
    return this;
  }

  assertTotalPrice(expectedTotal) {
    this.summaryTotal.should("contain.text", expectedTotal);
    return this;
  }
}

module.exports = new CheckoutPage();
