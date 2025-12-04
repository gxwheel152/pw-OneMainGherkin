import { Locator, Page, expect } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly titleLocator: Locator;

  readonly homeSubheadingClearAndEasy = 'h2:has-text("Clear and easy from start to finish")';
  readonly homeSubheadingCorner = 'h2:has-text("In your corner")';
  readonly homeSubheadingGetAhead = 'h2:has-text("Get ahead and stay ahead")';
  readonly homeSubheadingMoveForward = 'h2:has-text("Get the money you need to move you forward")';

  constructor(page: Page) {
    this.page = page;
    this.titleLocator = page.locator('h1:has-text("Money today")').first();
  }

  async assertTitle() {
    await expect(this.titleLocator).toBeVisible();
  }

  async assertSubheadings(headingText: string) {
    if (headingText === "Clear and easy from start to finish") {
      const locator = this.page.locator(this.homeSubheadingClearAndEasy);
      await expect(locator).toBeVisible();
    } else if (headingText === "In your corner") {
      const locator = this.page.locator(this.homeSubheadingCorner);
      await expect(locator).toBeVisible();
    } else if (headingText === "Get ahead and stay ahead") {
      const locator = this.page.locator(this.homeSubheadingGetAhead);
      await expect(locator).toBeVisible();
    } else if (headingText === "Get the money you need to move you forward") {
      const locator = this.page.locator(this.homeSubheadingMoveForward);
      await expect(locator).toBeVisible();
    }
  }
}
