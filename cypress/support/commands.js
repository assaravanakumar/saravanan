// Custom Cypress commands

/**
 * Login to SauceDemo application
 */
Cypress.Commands.add("login", (username, password) => {
  const user = username || Cypress.env("username");
  const pass = password || Cypress.env("password");
  cy.visit("/");
  cy.get('[data-test="username"]').clear().type(user);
  cy.get('[data-test="password"]').clear().type(pass);
  cy.get('[data-test="login-button"]').click();
});

/**
 * Login via session (cached, faster for subsequent tests)
 */
Cypress.Commands.add("loginWithSession", (username, password) => {
  const user = username || Cypress.env("username");
  const pass = password || Cypress.env("password");
  cy.session(
    [user, pass],
    () => {
      cy.visit("/");
      cy.get('[data-test="username"]').type(user);
      cy.get('[data-test="password"]').type(pass);
      cy.get('[data-test="login-button"]').click();
      cy.url().should("include", "/inventory.html");
    },
    {
      validate() {
        cy.getCookie("session-username").should("exist");
      },
    }
  );
});

/**
 * Add a product to cart by name
 */
Cypress.Commands.add("addToCart", (productName) => {
  cy.contains(".inventory_item", productName)
    .find('[class*="btn_inventory"]')
    .click();
});

/**
 * Remove a product from cart by name
 */
Cypress.Commands.add("removeFromCart", (productName) => {
  cy.contains(".inventory_item", productName)
    .find('[class*="btn_inventory"]')
    .click();
});

/**
 * Navigate to cart
 */
Cypress.Commands.add("goToCart", () => {
  cy.get('[data-test="shopping-cart-link"]').click();
  cy.url().should("include", "/cart.html");
});

/**
 * Assert cart badge count
 */
Cypress.Commands.add("assertCartCount", (count) => {
  if (count === 0) {
    cy.get('[data-test="shopping-cart-badge"]').should("not.exist");
  } else {
    cy.get('[data-test="shopping-cart-badge"]').should("have.text", String(count));
  }
});

/**
 * Complete checkout flow
 */
Cypress.Commands.add("completeCheckout", (firstName, lastName, postalCode) => {
  cy.get('[data-test="checkout"]').click();
  cy.get('[data-test="firstName"]').type(firstName || "Test");
  cy.get('[data-test="lastName"]').type(lastName || "User");
  cy.get('[data-test="postalCode"]').type(postalCode || "12345");
  cy.get('[data-test="continue"]').click();
});

/**
 * Make API request with auth headers
 */
Cypress.Commands.add("apiRequest", (method, endpoint, body = null) => {
  return cy.request({
    method,
    url: `${Cypress.env("apiUrl")}${endpoint}`,
    body,
    failOnStatusCode: false,
    headers: { "Content-Type": "application/json" },
  });
});
