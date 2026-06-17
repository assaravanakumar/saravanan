const { expect } = require("@playwright/test");
const { test } = require("../fixtures/base.fixture");
const testdata = require("../fixtures/testdata.json");

test.describe("Login Tests @smoke @regression", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.visit();
  });

  test("should login successfully with valid credentials @smoke", async ({
    loginPage,
    page,
  }) => {
    await loginPage.login(
      testdata.users.standard.username,
      testdata.users.standard.password
    );
    await page.waitForURL("**/inventory.html");
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test("should display error for locked out user", async ({ loginPage }) => {
    await loginPage.login(
      testdata.users.locked.username,
      testdata.users.locked.password
    );
    await loginPage.assertErrorContains("Sorry, this user has been locked out");
  });

  test("should display error for invalid credentials", async ({ loginPage }) => {
    await loginPage.login(
      testdata.users.invalid.username,
      testdata.users.invalid.password
    );
    await loginPage.assertErrorContains(
      "Username and password do not match any user in this service"
    );
  });

  test("should display error when username is empty", async ({ loginPage }) => {
    await loginPage.enterPassword(testdata.users.standard.password);
    await loginPage.clickLogin();
    await loginPage.assertErrorContains("Username is required");
  });

  test("should display error when password is empty", async ({ loginPage }) => {
    await loginPage.enterUsername(testdata.users.standard.username);
    await loginPage.clickLogin();
    await loginPage.assertErrorContains("Password is required");
  });

  test("should dismiss error message when close button is clicked", async ({
    loginPage,
  }) => {
    await loginPage.login(
      testdata.users.invalid.username,
      testdata.users.invalid.password
    );
    await loginPage.assertErrorVisible();
    await loginPage.dismissError();
    await expect(loginPage.errorMessage).not.toBeVisible();
  });

  test("should allow re-entry after failed login", async ({
    loginPage,
    page,
  }) => {
    await loginPage.login(
      testdata.users.invalid.username,
      testdata.users.invalid.password
    );
    await loginPage.assertErrorVisible();
    await loginPage.login(
      testdata.users.standard.username,
      testdata.users.standard.password
    );
    await page.waitForURL("**/inventory.html");
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test("should persist login state across page reload", async ({
    loginPage,
    page,
  }) => {
    await loginPage.login(
      testdata.users.standard.username,
      testdata.users.standard.password
    );
    await page.waitForURL("**/inventory.html");
    await page.reload();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test("should logout successfully", async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.login(
      testdata.users.standard.username,
      testdata.users.standard.password
    );
    await inventoryPage.assertOnInventoryPage();
    await inventoryPage.logout();
    await expect(page).toHaveURL("/");
    await expect(loginPage.loginButton).toBeVisible();
  });
});
