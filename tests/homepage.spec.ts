import { test } from "@playwright/test";
import { HomePage } from "../pages/HomePage";

test("homepage has title and navbar", async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.assertLogo();
  await homePage.assertTitle();
  await homePage.assertNavBar();
});
