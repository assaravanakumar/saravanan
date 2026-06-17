const { defineConfig } = require("cypress");
require("dotenv").config();

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL || "https://www.saucedemo.com",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    fixturesFolder: "cypress/fixtures",
    screenshotsFolder: "cypress/screenshots",
    videosFolder: "cypress/videos",
    downloadsFolder: "cypress/downloads",
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    retries: {
      runMode: 2,
      openMode: 0,
    },
    video: false,
    screenshotOnRunFailure: true,
    env: {
      username: process.env.STANDARD_USER || "standard_user",
      lockedUser: process.env.LOCKED_OUT_USER || "locked_out_user",
      problemUser: process.env.PROBLEM_USER || "problem_user",
      password: process.env.PASSWORD || "secret_sauce",
      apiUrl: "https://reqres.in/api",
    },
    reporter: "spec",
    reporterOptions: {
      mochaFile: "cypress/reports/results-[hash].xml",
      toConsole: true,
    },
    setupNodeEvents(on, config) {
      on("task", {
        log(message) {
          // eslint-disable-next-line no-console
          console.log(message);
          return null;
        },
      });
      return config;
    },
  },
});
