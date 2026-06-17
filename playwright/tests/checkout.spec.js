const { expect } = require("@playwright/test");
const { test } = require("../fixtures/base.fixture");
const testdata = require("../fixtures/testdata.json");

test.describe("Checkout Tests @smoke @regression", () => {
  test.use({ storageState: "playwright/.auth/user.json" });

  test.beforeEach(async ({ inventoryPage, cartPage }) => {
    await inventoryPage.visit();
    await inventoryPage.addItemToCartByName(testdata.products.backpack);
    await inventoryPage.addItemToCartByName(testdata.products.bikeLight);
    await inventoryPage.goToCart();
    await cartPage.assertOnCartPage();
  });

  test("should show added items in the cart @smoke", async ({ cartPage }) => {
    await cartPage.assertItemInCart(testdata.products.backpack);
    await cartPage.assertItemInCart(testdata.products.bikeLight);
    await cartPage.assertCartItemCount(2);
  });

  test("should remove an item from the cart", async ({ cartPage }) => {
    await cartPage.removeItemByName(testdata.products.bikeLight);
    await cartPage.assertItemNotInCart(testdata.products.bikeLight);
    await cartPage.assertCartItemCount(1);
  });

  test("should complete full checkout flow successfully @smoke", async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutPage.assertOnStepOne();
    await checkoutPage.fillInformation(
      testdata.checkout.firstName,
      testdata.checkout.lastName,
      testdata.checkout.postalCode
    );
    await checkoutPage.clickContinue();
    await checkoutPage.assertOnStepTwo();
    await checkoutPage.clickFinish();
    await checkoutPage.assertOnComplete();
    await checkoutPage.assertOrderSuccess();
  });

  test("should display error when First Name is missing", async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutPage.fillInformation("", "Doe", "12345");
    await checkoutPage.clickContinue();
    await checkoutPage.assertErrorContains("First Name is required");
  });

  test("should display error when Last Name is missing", async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutPage.fillInformation("John", "", "12345");
    await checkoutPage.clickContinue();
    await checkoutPage.assertErrorContains("Last Name is required");
  });

  test("should display error when Postal Code is missing", async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutPage.fillInformation("John", "Doe", "");
    await checkoutPage.clickContinue();
    await checkoutPage.assertErrorContains("Postal Code is required");
  });

  test("should cancel checkout and return to cart", async ({
    cartPage,
    checkoutPage,
    page,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutPage.clickCancel();
    await cartPage.assertOnCartPage();
    await expect(page).toHaveURL(/cart\.html/);
  });

  test("should show order summary before placing order", async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.proceedToCheckout();
    await checkoutPage.fillInformation(
      testdata.checkout.firstName,
      testdata.checkout.lastName,
      testdata.checkout.postalCode
    );
    await checkoutPage.clickContinue();
    await checkoutPage.assertOnStepTwo();
    const itemCount = await checkoutPage.getSummaryItemCount();
    expect(itemCount).toBe(2);
    await expect(checkoutPage.summaryTotal).toBeVisible();
  });

  test("should return to inventory with continue shopping from cart", async ({
    cartPage,
    page,
  }) => {
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/inventory\.html/);
  });
});
