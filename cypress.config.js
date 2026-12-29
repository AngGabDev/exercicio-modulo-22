const { defineConfig } = require("cypress");
const Mochawesome = require("mochawesome");

module.exports = defineConfig({
  reporter:'mochawesome',
  reporterOptions: {
      reportDir: 'mochawesome-report',
      overwrite: 'false',
      reportFilename: 'index.html',
      html: 'true',
      json: 'true'
  },
  e2e: {
    baseUrl: 'http://lojaebac.ebaconline.art.br/',
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
    },
    
  },
});