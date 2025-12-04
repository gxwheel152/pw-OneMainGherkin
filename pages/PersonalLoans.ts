import { Locator, Page, expect } from "@playwright/test";

export class PersonalLoansPage {
  readonly page: Page;
  readonly titleLocator: Locator;

  readonly personalLoansSubHeading = "#the-money-you-need-as-soon-as-one-hour-after-loan-closing";

  constructor(page: Page) {
    this.page = page;
    this.titleLocator = page.locator('h1 > p:has-text(" Personal Loans ")').first();
  }

  async assertTitle() {
    // console.log("Page URL:", this.page.url());
    // console.log("Page Title:", await this.page.title());
    // const h1Elements = await this.page.locator("h1").all();
    // console.log("Number of h1 elements:", h1Elements.length);
    // for (let i = 0; i < h1Elements.length; i++) {
    //   console.log(`h1[${i}]:`, await h1Elements[i].textContent());
    // }

    await expect(this.titleLocator).toBeVisible();
  }

  async assertPersonalLoansSubTitle() {
    const personalLoansSubTitleLocator = this.page.locator(this.personalLoansSubHeading);
    await expect(personalLoansSubTitleLocator).toBeVisible();
    await expect(personalLoansSubTitleLocator).toHaveText(
      "The money you need, as soon as one hour after loan closing1"
    );
  }
}
