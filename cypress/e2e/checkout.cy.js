/// <reference types="cypress" />

const inventoryPage = require("../../cypress/pages/InventoryPage");
const cartPage = require("../../cypress/pages/CartPage");
const checkoutPage = require("../../cypress/pages/CheckoutPage");

describe("Checkout Tests", { tags: ["smoke", "regression"] }, () => {
  beforeEach(() => {
    cy.loginWithSession(Cypress.env("username"), Cypress.env("password"));
    inventoryPage.visit();
    inventoryPage.addItemToCartByName("Sauce Labs Backpack");
    inventoryPage.addItemToCartByName("Sauce Labs Bike Light");
    inventoryPage.goToCart();
  });

  it("should show added items in the cart", { tags: "smoke" }, () => {
    cartPage.assertItemInCart("Sauce Labs Backpack");
    cartPage.assertItemInCart("Sauce Labs Bike Light");
    cartPage.assertCartItemCount(2);
  });

  it("should remove an item from the cart", () => {
    cartPage.removeItemByName("Sauce Labs Bike Light");
    cartPage.assertItemNotInCart("Sauce Labs Bike Light");
    cartPage.assertCartItemCount(1);
  });

  it("should complete a full checkout flow successfully", { tags: "smoke" }, () => {
    cartPage.proceedToCheckout();
    checkoutPage.assertOnStepOne();
    checkoutPage.fillInformation("John", "Doe", "12345").clickContinue();
    checkoutPage.assertOnStepTwo();
    checkoutPage.clickFinish();
    checkoutPage.assertOnComplete();
    checkoutPage.assertOrderSuccess();
  });

  it("should display error when First Name is missing on checkout", () => {
    cartPage.proceedToCheckout();
    checkoutPage.fillInformation("", "Doe", "12345").clickContinue();
    checkoutPage.assertErrorMessage("Error: First Name is required");
  });

  it("should display error when Last Name is missing on checkout", () => {
    cartPage.proceedToCheckout();
    checkoutPage.fillInformation("John", "", "12345").clickContinue();
    checkoutPage.assertErrorMessage("Error: Last Name is required");
  });

  it("should display error when Postal Code is missing on checkout", () => {
    cartPage.proceedToCheckout();
    checkoutPage.fillInformation("John", "Doe", "").clickContinue();
    checkoutPage.assertErrorMessage("Error: Postal Code is required");
  });

  it("should cancel checkout and return to cart", () => {
    cartPage.proceedToCheckout();
    checkoutPage.clickCancel();
    cartPage.assertOnCartPage();
  });

  it("should show order summary before placing order", () => {
    cartPage.proceedToCheckout();
    checkoutPage.fillInformation("John", "Doe", "12345").clickContinue();
    checkoutPage.assertOnStepTwo();
    checkoutPage.summaryItems.should("have.length", 2);
    checkoutPage.summaryTotal.should("be.visible");
  });

  it("should navigate back to inventory from cart with continue shopping", () => {
    cartPage.continueShopping();
    inventoryPage.assertOnInventoryPage();
  });
});
