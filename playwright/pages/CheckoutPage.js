class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.firstNameInput = page.getByTestId("firstName");
    this.lastNameInput = page.getByTestId("lastName");
    this.postalCodeInput = page.getByTestId("postalCode");
    this.continueButton = page.getByTestId("continue");
    this.cancelButton = page.getByTestId("cancel");
    this.errorMessage = page.getByTestId("error");
    this.finishButton = page.getByTestId("finish");
    this.successHeader = page.getByTestId("complete-header");
    this.summaryTotal = page.getByTestId("total-label");
    this.summaryItems = page.getByTestId("cart-item");
  }

  async assertOnStepOne() {
    await this.page.waitForURL("**/checkout-step-one.html");
  }

  async assertOnStepTwo() {
    await this.page.waitForURL("**/checkout-step-two.html");
  }

  async assertOnComplete() {
    await this.page.waitForURL("**/checkout-complete.html");
  }

  async fillInformation(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async clickFinish() {
    await this.finishButton.click();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }

  async getErrorMessage() {
    return this.errorMessage.textContent();
  }

  async assertErrorContains(text) {
    await this.errorMessage.waitFor({ state: "visible" });
    const message = await this.getErrorMessage();
    if (!message.includes(text)) {
      throw new Error(`Expected error "${text}" but got "${message}"`);
    }
  }

  async assertOrderSuccess() {
    await this.successHeader.waitFor({ state: "visible" });
    const text = await this.successHeader.textContent();
    if (!text.includes("Thank you for your order")) {
      throw new Error(`Expected success message but got "${text}"`);
    }
  }

  async getTotalPrice() {
    return this.summaryTotal.textContent();
  }

  async getSummaryItemCount() {
    return this.summaryItems.count();
  }
}

module.exports = { CheckoutPage };
