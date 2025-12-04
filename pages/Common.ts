import { Locator, Page, expect } from "@playwright/test";

export class CommonElements {
  readonly page: Page;

  readonly oneMainFinancialLogo = 'a[data-role="header-home-link"] img';
  readonly oneMainFinancialLogoLink = 'a[data-role="header-home-link"]';

  readonly nav = 'nav[role="navigation"]';
  readonly personalLoansLink = 'a[data-role="header-personal-loans-link"]';
  readonly creditCardsLink = 'a[data-role="header-credit-cards-link"]';
  readonly branchesLink = 'a[data-role="header-branches-link"]';
  readonly resourcesLink = 'a[data-role="header-resources-link"]';

  readonly heroSection = '[data-role="section-hero"]';
  readonly heroH1 = '[data-role="section-hero"] h1';
  readonly heroH2 = '[data-role="section-hero"] h2';

  constructor(page: Page) {
    this.page = page;
  }

  async gotoBasePage() {
    await this.page.goto("https://www.onemainfinancial.com/");
    // await this.page.waitForLoadState("networkidle");
  }

  async assertLogo() {
    const logoImg = this.page.locator(this.oneMainFinancialLogo);
    const logoLink = this.page.locator(this.oneMainFinancialLogoLink);
    await logoLink.waitFor({ state: "visible", timeout: 10000 });
    await expect(logoImg).toHaveAttribute("alt", "OneMain Financial Logo");
    // href is on the anchor
    await expect(logoLink).toHaveAttribute("href", "/");
  }

  // Validate navbar links: visibility, text, href
  async assertNavBar(linkCount: number) {
    const navLocator = this.page.locator(this.nav);
    await navLocator.waitFor({ state: "visible", timeout: 10000 });

    // expect exactly 4 anchors in the nav
    await expect(navLocator.locator("a")).toHaveCount(linkCount);

    const checks = [
      { sel: this.personalLoansLink, text: /Personal\s+Loans/i, href: "/personal-loans" },
      { sel: this.creditCardsLink, text: /Credit\s+Cards/i, href: /credit-cards/ },
      { sel: this.branchesLink, text: /Branches/i, href: "/branches" },
      { sel: this.resourcesLink, text: /Resources/i, href: /resources/ },
    ];

    for (const c of checks) {
      const el = this.page.locator(c.sel);
      await expect(el).toBeVisible();
      await expect(el).toHaveText(c.text);
      await expect(el).toHaveAttribute("href", c.href as any);
    }
  }

  // Example of adding more reusable actions
  async clickByText(text: string) {
    // Map text to specific selectors
    const linkMap: { [key: string]: string } = {
      "Personal Loans": this.personalLoansLink,
      "Credit Cards": this.creditCardsLink,
      Branches: this.branchesLink,
      Resources: this.resourcesLink,
    };

    const selector = linkMap[text];
    if (selector) {
      await this.page.locator(selector).click();
    } else {
      // Fallback to getByRole for better reliability
      await this.page.getByRole("link", { name: text, exact: false }).click();
    }
  }

  async assertHeroHeadings(expectedH1: string, expectedH2: string) {
    // const heroSectionLocator = this.page.locator('div.hero-container, [data-role="section-hero"]').first();
    const heroSectionLocator =
      (await this.page.locator(this.heroSection).count()) > 0
        ? this.page.locator(this.heroSection)
        : this.page.locator('[data-role="section"]').first();

    await heroSectionLocator.waitFor({ state: "visible", timeout: 10000 });

    const h1 = heroSectionLocator.locator("h1").first();
    const h2 = heroSectionLocator.locator("h2").first();

    await expect(h1).toBeVisible();
    await expect(h1).toContainText(expectedH1);

    await expect(h2).toBeVisible();
    await expect(h2).toContainText(expectedH2);
  }
}
