/// <reference types="cypress" />

const inventoryPage = require("../../cypress/pages/InventoryPage");
const cartPage = require("../../cypress/pages/CartPage");

describe("Inventory / Products Tests", { tags: ["regression"] }, () => {
  beforeEach(() => {
    cy.loginWithSession(Cypress.env("username"), Cypress.env("password"));
    inventoryPage.visit();
  });

  it("should display 6 products on the inventory page", { tags: "smoke" }, () => {
    inventoryPage.assertItemCount(6);
  });

  it("should sort products by name A to Z", () => {
    inventoryPage.sortBy("az");
    cy.get('[data-test="inventory-item-name"]').then(($items) => {
      const names = [...$items].map((el) => el.innerText);
      const sorted = [...names].sort();
      expect(names).to.deep.equal(sorted);
    });
  });

  it("should sort products by name Z to A", () => {
    inventoryPage.sortBy("za");
    cy.get('[data-test="inventory-item-name"]').then(($items) => {
      const names = [...$items].map((el) => el.innerText);
      const sorted = [...names].sort().reverse();
      expect(names).to.deep.equal(sorted);
    });
  });

  it("should sort products by price low to high", () => {
    inventoryPage.sortBy("lohi");
    inventoryPage.getItemPrices().then((prices) => {
      const sorted = [...prices].sort((a, b) => a - b);
      expect(prices).to.deep.equal(sorted);
    });
  });

  it("should sort products by price high to low", () => {
    inventoryPage.sortBy("hilo");
    inventoryPage.getItemPrices().then((prices) => {
      const sorted = [...prices].sort((a, b) => b - a);
      expect(prices).to.deep.equal(sorted);
    });
  });

  it("should add a single product to the cart", () => {
    inventoryPage.addItemToCartByName("Sauce Labs Backpack");
    inventoryPage.assertCartCount(1);
  });

  it("should add multiple products to the cart", () => {
    inventoryPage.addItemToCartByName("Sauce Labs Backpack");
    inventoryPage.addItemToCartByName("Sauce Labs Bike Light");
    inventoryPage.assertCartCount(2);
  });

  it("should remove a product from cart on the inventory page", () => {
    inventoryPage.addItemToCartByName("Sauce Labs Backpack");
    inventoryPage.assertCartCount(1);
    inventoryPage.removeItemFromCartByName("Sauce Labs Backpack");
    inventoryPage.assertCartCount(0);
  });

  it("should navigate to product detail page on item click", () => {
    inventoryPage.clickItemByName("Sauce Labs Backpack");
    cy.url().should("include", "inventory-item.html");
    cy.get('[data-test="inventory-item-name"]').should(
      "contain.text",
      "Sauce Labs Backpack"
    );
  });

  it("should navigate to cart page on cart icon click", () => {
    inventoryPage.goToCart();
    cartPage.assertOnCartPage();
  });
});
