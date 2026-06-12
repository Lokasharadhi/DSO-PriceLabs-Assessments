const { defineConfig } = require("cypress");

module.exports = defineConfig({
  // allowCypressEnv: false,
  screenshotOnRunFailure: true,
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    charts: true,
    reporterPageTitle: 'Cypress Test Report',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false
  },

  env: {
    loginUrl: 'https://pricelabs.co/signin',
    multicalendarPageUrl: 'https://app.pricelabs.co/multicalendar',
  },

  e2e: {
    watchForFileChanges: false,
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require('cypress-mochawesome-reporter/plugin')(on);

      return config;
    },
  },
});
