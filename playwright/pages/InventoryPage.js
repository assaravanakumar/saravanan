class InventoryPage {
  constructor(page) {
    this.page = page;
    this.inventoryList = page.getByTestId("inventory-list");
    this.inventoryItems = page.getByTestId("inventory-item");
    this.sortDropdown = page.getByTestId("product-sort-container");
    this.cartBadge = page.getByTestId("shopping-cart-badge");
    this.cartLink = page.getByTestId("shopping-cart-link");
    this.menuButton = page.locator("#react-burger-menu-btn");
    this.logoutLink = page.getByTestId("logout-sidebar-link");
  }

  async visit() {
    await this.page.goto("/inventory.html");
  }

  async assertOnInventoryPage() {
    await this.page.waitForURL("**/inventory.html");
    await this.inventoryList.waitFor({ state: "visible" });
  }

  async sortBy(option) {
    await this.sortDropdown.selectOption(option);
  }

  async getItemByName(name) {
    return this.page.locator('[data-test="inventory-item"]').filter({ hasText: name });
  }

  async addItemToCartByName(name) {
    const item = await this.getItemByName(name);
    await item.locator("button").click();
  }

  async removeItemFromCartByName(name) {
    const item = await this.getItemByName(name);
    await item.locator("button").click();
  }

  async clickItemByName(name) {
    await this.page.getByTestId("inventory-item-name").filter({ hasText: name }).click();
  }

  async getCartCount() {
    const badge = this.cartBadge;
    const isVisible = await badge.isVisible().catch(() => false);
    if (!isVisible) return 0;
    return parseInt(await badge.textContent(), 10);
  }

  async assertCartCount(count) {
    if (count === 0) {
      await this.cartBadge.waitFor({ state: "hidden" }).catch(() => {});
    } else {
      await this.cartBadge.waitFor({ state: "visible" });
      const text = await this.cartBadge.textContent();
      if (parseInt(text, 10) !== count) {
        throw new Error(`Expected cart count ${count} but got ${text}`);
      }
    }
  }

  async getItemCount() {
    return this.inventoryItems.count();
  }

  async getAllItemNames() {
    return this.page.getByTestId("inventory-item-name").allTextContents();
  }

  async getAllItemPrices() {
    const prices = await this.page.getByTestId("inventory-item-price").allTextContents();
    return prices.map((p) => parseFloat(p.replace("$", "")));
  }

  async goToCart() {
    await this.cartLink.click();
    await this.page.waitForURL("**/cart.html");
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.waitFor({ state: "visible" });
    await this.logoutLink.click();
    await this.page.waitForURL("/");
  }
}

module.exports = { InventoryPage };
