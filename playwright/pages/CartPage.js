class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.getByTestId("cart-item");
    this.checkoutButton = page.getByTestId("checkout");
    this.continueShoppingButton = page.getByTestId("continue-shopping");
  }

  async visit() {
    await this.page.goto("/cart.html");
  }

  async assertOnCartPage() {
    await this.page.waitForURL("**/cart.html");
  }

  async getCartItemCount() {
    return this.cartItems.count();
  }

  async assertCartItemCount(count) {
    const actual = await this.getCartItemCount();
    if (actual !== count) {
      throw new Error(`Expected ${count} items in cart but found ${actual}`);
    }
  }

  async assertItemInCart(name) {
    await this.page
      .locator('[data-test="cart-item"]')
      .filter({ hasText: name })
      .waitFor({ state: "visible" });
  }

  async assertItemNotInCart(name) {
    await this.page
      .locator('[data-test="cart-item"]')
      .filter({ hasText: name })
      .waitFor({ state: "hidden" });
  }

  async removeItemByName(name) {
    const item = this.page.locator('[data-test="cart-item"]').filter({ hasText: name });
    await item.locator('[data-test*="remove"]').click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
    await this.page.waitForURL("**/checkout-step-one.html");
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
    await this.page.waitForURL("**/inventory.html");
  }
}

module.exports = { CartPage };
