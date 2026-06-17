/// <reference types="cypress" />

const loginPage = require("../../cypress/pages/LoginPage");
const inventoryPage = require("../../cypress/pages/InventoryPage");

describe("Login Tests", { tags: ["smoke", "regression"] }, () => {
  beforeEach(() => {
    loginPage.visit();
  });

  it("should login successfully with valid credentials", { tags: "smoke" }, () => {
    loginPage.login(Cypress.env("username"), Cypress.env("password"));
    inventoryPage.assertOnInventoryPage();
  });

  it("should display error for locked out user", () => {
    loginPage.login(Cypress.env("lockedUser"), Cypress.env("password"));
    loginPage.assertErrorMessage("Epic sadface: Sorry, this user has been locked out");
  });

  it("should display error for invalid credentials", () => {
    loginPage.login("invalid_user", "wrong_pass");
    loginPage.assertErrorMessage(
      "Epic sadface: Username and password do not match any user in this service"
    );
  });

  it("should display error when username is empty", () => {
    loginPage.enterPassword(Cypress.env("password")).clickLogin();
    loginPage.assertErrorMessage("Epic sadface: Username is required");
  });

  it("should display error when password is empty", () => {
    loginPage.enterUsername(Cypress.env("username")).clickLogin();
    loginPage.assertErrorMessage("Epic sadface: Password is required");
  });

  it("should dismiss error message when close button is clicked", () => {
    loginPage.login("invalid_user", "wrong_pass");
    loginPage.errorMessage.should("be.visible");
    loginPage.dismissError();
    loginPage.errorMessage.should("not.exist");
  });

  it("should allow re-entry after failed login", () => {
    loginPage.login("invalid_user", "wrong_pass");
    loginPage.assertErrorMessage("Epic sadface");
    loginPage.login(Cypress.env("username"), Cypress.env("password"));
    inventoryPage.assertOnInventoryPage();
  });

  it("should persist login session across page reload", () => {
    loginPage.login(Cypress.env("username"), Cypress.env("password"));
    inventoryPage.assertOnInventoryPage();
    cy.reload();
    inventoryPage.assertOnInventoryPage();
  });

  it("should logout successfully", () => {
    loginPage.login(Cypress.env("username"), Cypress.env("password"));
    inventoryPage.logout();
    loginPage.assertOnLoginPage();
  });
});
