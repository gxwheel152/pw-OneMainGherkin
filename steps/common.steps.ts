import { Given, When, Then, Before, After, setDefaultTimeout, DataTable } from "@cucumber/cucumber";
import { chromium, Browser, BrowserContext, Page, expect } from "@playwright/test";
import { CommonElements } from "../pages/Common";
import { CustomWorld } from "./world";

setDefaultTimeout(60000);

// Hooks - only in ONE file
Before(async function (this: CustomWorld) {
  this.browser = await chromium.launch({ headless: false }); // Set to false for debugging
  this.context = await this.browser.newContext({
    viewport: { width: 1280, height: 720 },
    permissions: ["geolocation"], // Deny all permissions by default
    geolocation: { latitude: 40.7128, longitude: -74.006 }, // Don't provide location
  });
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld) {
  await this.page?.close();
  await this.context?.close();
  await this.browser?.close();
});

When(
  "I click on the {string} link in the navigation bar",
  async function (this: CustomWorld, linkText: string) {
    const commonElements = new CommonElements(this.page!);
    await commonElements.clickByText(linkText);
    // Wait for navigation to complete
    await this.page!.waitForLoadState("load");
  }
);

Given("I navigate to the OneMain Financial homepage", async function (this: CustomWorld) {
  const commonElements = new CommonElements(this.page!);
  await commonElements.gotoBasePage();
});

When("the page is fully loaded", async function (this: CustomWorld) {
  await this.page!.waitForLoadState("domcontentloaded");
});

Then("I should see the OneMain Financial logo", async function (this: CustomWorld) {
  const commonElements = new CommonElements(this.page!);
  await commonElements.assertLogo();
});

Then("the logo should link to the homepage", async function (this: CustomWorld) {
  const commonElements = new CommonElements(this.page!);
  const logoLink = this.page!.locator(commonElements.oneMainFinancialLogoLink);
  await expect(logoLink).toHaveAttribute("href", "/");
});

Then("I should see the text {string} in the URL", async function (this: CustomWorld, text: string) {
  await this.page!.waitForURL(`**/${text}*`, { timeout: 10000 }); // Wait for URL to contain the text
  const url = this.page!.url();
  expect(url).toContain(text);
});

Then(
  "I should see the hero section with the {string} heading and the {string} subheading",
  async function (this: CustomWorld, heading: string, subheading: string) {
    const commonElements = new CommonElements(this.page!);
    await commonElements.assertHeroHeadings(heading, subheading);
  }
);

Then("I should see the NavBar with {int} links", async function (this: CustomWorld, linkCount: number) {
  const commonElements = new CommonElements(this.page!);
  const navLocator = this.page!.locator(commonElements.nav);
  await navLocator.waitFor({ state: "visible", timeout: 10000 });
  await expect(navLocator.locator("a")).toHaveCount(linkCount);
});

Then(
  "The following NavBar links should be visible with correct hrefs",
  async function (this: CustomWorld, dataTable: DataTable) {
    const commonElements = new CommonElements(this.page!);
    const links = dataTable.hashes();

    // // Add this temporarily to see what links exist
    // const allNavLinks = await this.page!.locator("nav a").all();
    // for (const link of allNavLinks) {
    //   console.log("Text:", await link.textContent());
    //   console.log("Href:", await link.getAttribute("href"));
    // }
    // Locate the specific navigation element

    const navigation = this.page!.locator('nav[role="navigation"]');

    for (const link of links) {
      // Search within the navigation element only
      const navLink = navigation.locator(`a`, { hasText: link.linkText });
      await expect(navLink).toBeVisible();

      // Verify the href attribute contains the expected path
      const href = await navLink.getAttribute("href");
      expect(href).toContain(link.href);
    }
  }
);
