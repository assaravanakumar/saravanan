const { test: setup, expect } = require("@playwright/test");
const path = require("path");
const testdata = require("../fixtures/testdata.json");

const authFile = path.join(__dirname, "../.auth/user.json");

setup("authenticate", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("username").fill(testdata.users.standard.username);
  await page.getByTestId("password").fill(testdata.users.standard.password);
  await page.getByTestId("login-button").click();
  await page.waitForURL("**/inventory.html");
  await expect(page.getByTestId("inventory-list")).toBeVisible();
  await page.context().storageState({ path: authFile });
});
