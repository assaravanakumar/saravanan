const { expect } = require("@playwright/test");
const { test } = require("../fixtures/base.fixture");
const testdata = require("../fixtures/testdata.json");

test.describe("Inventory / Products Tests @regression", () => {
  test.use({ storageState: "playwright/.auth/user.json" });

  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.visit();
  });

  test("should display 6 products on the inventory page @smoke", async ({
    inventoryPage,
  }) => {
    const count = await inventoryPage.getItemCount();
    expect(count).toBe(6);
  });

  test("should sort products by name A to Z", async ({ inventoryPage }) => {
    await inventoryPage.sortBy("az");
    const names = await inventoryPage.getAllItemNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  });

  test("should sort products by name Z to A", async ({ inventoryPage }) => {
    await inventoryPage.sortBy("za");
    const names = await inventoryPage.getAllItemNames();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  });

  test("should sort products by price low to high", async ({ inventoryPage }) => {
    await inventoryPage.sortBy("lohi");
    const prices = await inventoryPage.getAllItemPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test("should sort products by price high to low", async ({ inventoryPage }) => {
    await inventoryPage.sortBy("hilo");
    const prices = await inventoryPage.getAllItemPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  });

  test("should add a single product to cart", async ({ inventoryPage }) => {
    await inventoryPage.addItemToCartByName(testdata.products.backpack);
    await inventoryPage.assertCartCount(1);
  });

  test("should add multiple products to cart", async ({ inventoryPage }) => {
    await inventoryPage.addItemToCartByName(testdata.products.backpack);
    await inventoryPage.addItemToCartByName(testdata.products.bikeLight);
    await inventoryPage.assertCartCount(2);
  });

  test("should remove a product from cart on inventory page", async ({
    inventoryPage,
  }) => {
    await inventoryPage.addItemToCartByName(testdata.products.backpack);
    await inventoryPage.assertCartCount(1);
    await inventoryPage.removeItemFromCartByName(testdata.products.backpack);
    await inventoryPage.assertCartCount(0);
  });

  test("should navigate to product detail page on item click", async ({
    inventoryPage,
    page,
  }) => {
    await inventoryPage.clickItemByName(testdata.products.backpack);
    await expect(page).toHaveURL(/inventory-item\.html/);
    await expect(page.getByTestId("inventory-item-name")).toContainText(
      testdata.products.backpack
    );
  });

  test("should navigate to cart page on cart icon click", async ({
    inventoryPage,
    cartPage,
    page,
  }) => {
    await inventoryPage.goToCart();
    await cartPage.assertOnCartPage();
    await expect(page).toHaveURL(/cart\.html/);
  });
});
