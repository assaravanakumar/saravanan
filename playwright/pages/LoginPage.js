class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByTestId("username");
    this.passwordInput = page.getByTestId("password");
    this.loginButton = page.getByTestId("login-button");
    this.errorMessage = page.getByTestId("error");
    this.errorButton = page.locator('[data-test="error-button"]');
  }

  async visit() {
    await this.page.goto("/");
  }

  async enterUsername(username) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async getErrorMessage() {
    return this.errorMessage.textContent();
  }

  async dismissError() {
    await this.errorButton.click();
  }

  async assertErrorVisible() {
    await this.errorMessage.waitFor({ state: "visible" });
  }

  async assertErrorContains(text) {
    await this.errorMessage.waitFor({ state: "visible" });
    const message = await this.getErrorMessage();
    if (!message.includes(text)) {
      throw new Error(`Expected error message to contain "${text}" but got "${message}"`);
    }
  }
}

module.exports = { LoginPage };
