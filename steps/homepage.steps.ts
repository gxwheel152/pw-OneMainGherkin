import { Given, When, Then, Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium, Browser, BrowserContext, Page, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { CommonElements } from "../pages/Common";
import { CustomWorld } from "./world";

Then("I should see the {string} heading", async function (this: CustomWorld, headingText: string) {
  const homePage = new HomePage(this.page!);
  await homePage.assertTitle();
});

Then("I should see the {string} subheading", async function (this: CustomWorld, headingText: string) {
  const homePage = new HomePage(this.page!);
  await homePage.assertSubheadings(headingText);
});
