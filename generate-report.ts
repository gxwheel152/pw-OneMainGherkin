const report = require("multiple-cucumber-html-reporter");

report.generate({
  jsonDir: "./gherkin-report",
  reportPath: "./gherkin-report/html",
  metadata: {
    browser: {
      name: "chrome",
      version: "Latest",
    },
    device: "Local test machine",
    platform: {
      name: "Windows",
      version: "11",
    },
  },
  customData: {
    title: "Test Execution Report",
    data: [
      { label: "Project", value: "OneMain Gherkin Tests" },
      { label: "Execution Date", value: new Date().toLocaleString() },
    ],
  },
});
