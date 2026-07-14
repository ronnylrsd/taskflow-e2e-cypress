const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: true,

  e2e: {
    viewportHeight: 720,
    viewportWidth: 1280,
    watchForFileChanges: false,
    specPattern: 'cypress/e2e/**/*.feature',
    baseUrl: 'https://task-flow-web-nine.vercel.app',
    env: {
      apiUrl: 'https://task-flow-api-five.vercel.app'
    },
    setupNodeEvents(on, config) {
      // implement node event listeners here
      const cucumber = require("cypress-cucumber-preprocessor").default;
      on("file:preprocessor", cucumber());
    },
  },
});
