class CartPage {
  get cartItems() {
    return cy.get('[data-test="cart-item"]');
  }

  get checkoutButton() {
    return cy.get('[data-test="checkout"]');
  }

  get continueShoppingButton() {
    return cy.get('[data-test="continue-shopping"]');
  }

  visit() {
    cy.visit("/cart.html");
    return this;
  }

  assertOnCartPage() {
    cy.url().should("include", "/cart.html");
    return this;
  }

  assertItemInCart(name) {
    this.cartItems.should("contain.text", name);
    return this;
  }

  assertItemNotInCart(name) {
    this.cartItems.should("not.contain.text", name);
    return this;
  }

  assertCartItemCount(count) {
    if (count === 0) {
      this.cartItems.should("not.exist");
    } else {
      this.cartItems.should("have.length", count);
    }
    return this;
  }

  removeItemByName(name) {
    cy.contains('[data-test="cart-item"]', name)
      .find('[data-test*="remove"]')
      .click();
    return this;
  }

  proceedToCheckout() {
    this.checkoutButton.click();
    return this;
  }

  continueShopping() {
    this.continueShoppingButton.click();
    return this;
  }
}

module.exports = new CartPage();
