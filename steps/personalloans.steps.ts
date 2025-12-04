import { Given, When, Then, Before, After, setDefaultTimeout } from "@cucumber/cucumber";
import { chromium, Browser, BrowserContext, Page, expect } from "@playwright/test";
import { PersonalLoansPage } from "../pages/PersonalLoans";
import { CustomWorld } from "./world";

Then("I should see the Personal Loans page title", async function (this: CustomWorld) {
  const personalLoansPage = new PersonalLoansPage(this.page!);
  await personalLoansPage.assertTitle();
});

Then("I should see the Personal Loans page Sub Title", async function (this: CustomWorld) {
  const personalLoansPage = new PersonalLoansPage(this.page!);
  await personalLoansPage.assertPersonalLoansSubTitle();
});
