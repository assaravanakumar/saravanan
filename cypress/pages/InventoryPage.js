class InventoryPage {
  get inventoryList() {
    return cy.get('[data-test="inventory-list"]');
  }

  get inventoryItems() {
    return cy.get('[data-test="inventory-item"]');
  }

  get sortDropdown() {
    return cy.get('[data-test="product-sort-container"]');
  }

  get cartBadge() {
    return cy.get('[data-test="shopping-cart-badge"]');
  }

  get cartLink() {
    return cy.get('[data-test="shopping-cart-link"]');
  }

  get menuButton() {
    return cy.get("#react-burger-menu-btn");
  }

  get logoutLink() {
    return cy.get('[data-test="logout-sidebar-link"]');
  }

  visit() {
    cy.visit("/inventory.html");
    return this;
  }

  assertOnInventoryPage() {
    cy.url().should("include", "/inventory.html");
    this.inventoryList.should("be.visible");
    return this;
  }

  sortBy(option) {
    this.sortDropdown.select(option);
    return this;
  }

  getItemByName(name) {
    return cy.contains('[data-test="inventory-item"]', name);
  }

  addItemToCartByName(name) {
    this.getItemByName(name).find("button").click();
    return this;
  }

  removeItemFromCartByName(name) {
    this.getItemByName(name).find("button").click();
    return this;
  }

  clickItemByName(name) {
    cy.contains('[data-test="inventory-item-name"]', name).click();
    return this;
  }

  assertCartCount(count) {
    if (count === 0) {
      this.cartBadge.should("not.exist");
    } else {
      this.cartBadge.should("have.text", String(count));
    }
    return this;
  }

  goToCart() {
    this.cartLink.click();
    return this;
  }

  logout() {
    this.menuButton.click();
    this.logoutLink.click();
    return this;
  }

  getItemPrices() {
    return cy.get('[data-test="inventory-item-price"]').then(($prices) => {
      return [...$prices].map((el) => parseFloat(el.innerText.replace("$", "")));
    });
  }

  assertItemCount(count) {
    this.inventoryItems.should("have.length", count);
    return this;
  }
}

module.exports = new InventoryPage();
