# OneMain Financial Test Automation

A Playwright + Cucumber (Gherkin) BDD test automation framework for the OneMain Financial website.

## 🎯 Overview

This framework uses Cucumber (BDD) with Playwright to test OneMain Financial's website. Tests are written in Gherkin syntax and follow the Page Object Model pattern.

## 📁 Project Structure

```
pw-OneMainGherkin/
├── features/              # Gherkin feature files
├── steps/                 # Step definitions
├── pages/                 # Page Object Models
├── gherkin-report/        # Cucumber HTML reports
├── playwright-report/     # Playwright HTML reports
└── test-results/          # Test artifacts
```

## 🔧 Prerequisites

- Node.js 14+
- npm

## 📦 Installation

```bash
npm install
npx playwright install
```

## 🚀 Running Tests

```bash
# Run all tests
npm run test:cucumber

# Run specific feature
npm run test:cucumber:single features/homepage.feature

# Run tests and view report
npm run test:cucumber:report
```

## 📊 Reports

- **Cucumber Report**: `gherkin-report/html/index.html`
- **Playwright Report**: `playwright-report/index.html`

View reports:

```bash
npm run show-cucumber-report
npm run show-report
```

## ✍️ Writing Tests

### Feature File Example

```gherkin
Feature: Homepage
  Scenario: Verify homepage loads
    Given I am on the OneMain Financial homepage
    Then I should see the OneMain Financial logo
```

### Step Definition Example

```typescript
Given("I am on the OneMain Financial homepage", async function (this: CustomWorld) {
  const commonElements = new CommonElements(this.page!);
  await commonElements.gotoBasePage();
});
```

### Page Object Example

```typescript
export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto("/");
  }
}
```

## ⚙️ Configuration

Playwright Configuration - Edit `playwright.config.ts` to modify:

- Test directory
- Browser settings
- Screenshots and video recording
- Headless mode

```typescript
export default defineConfig({
  testDir: "./tests",
  use: {
    headless: true,
    screenshot: "on",
    video: "retain-on-failure",
  },
});
```

## 🛠️ Key Scripts

| Command                            | Description             |
| ---------------------------------- | ----------------------- |
| `npm run test:cucumber`            | Run all Cucumber tests  |
| `npm run test:cucumber:report`     | Run tests + open report |
| `npm run generate-cucumber-report` | Generate HTML report    |
| `npm run show-cucumber-report`     | View Cucumber report    |

## 📚 Key Files

- **`pages/Common.ts`**: Reusable elements (nav, logo, hero sections)
- **`steps/world.ts`**: Shared context between steps
- **`cucumber.config.js`**: Cucumber configuration
- **`playwright.config.ts`**: Playwright configuration

---

For questions, please open an issue in the repository.
