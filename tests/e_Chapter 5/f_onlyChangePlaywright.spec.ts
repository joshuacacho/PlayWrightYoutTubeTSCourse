// Dependencies
import { test, expect } from "@playwright/test";
import { HomePage } from '../../pageObjects/duckduckGo/a_homePage';
import { ResultSearchPage } from '../../pageObjects/duckduckGo/b_resultSearchPage';
import { DestinationPage } from '../../pageObjects/duckduckGo/c_destinationPage';

// Constant Test Case Definitions
const searchData = {
  query: 'Playwright By Testers Talk',
  linkName: 'Playwright by Testers Talk - YouTube',
  expectedTitle: 'Playwright by Testers Talk ✅ - YouTube',
};


test(`pageObjectModel with Duck Duck Go Search`, async ({ page }) => {

  console.log("Test execution started....");

  // Create Pabe Objects
  const homePage = new HomePage(page);
  const resultSearchPage = new ResultSearchPage(page);
  const destinationPage = new DestinationPage(page);

  await test.step("Navigate to DuckDuckGo Using .env file", async () => {
    //Add an exclamation mark (!) to tell TypeScript, "I guarantee this variable is defined." Only use this if you are 100% sure your .env
    await homePage.goToURL(process.env.DUCK_DUCK_URL!);
  });
  
  await test.step("Fill in Search Box", async () => {
    await homePage.searchSubmit(searchData.query);
  });

  await test.step("Click On Playwright By Testers Talk Link", async () => {
    await resultSearchPage.clickSearchResultLink(searchData.linkName);
    await expect(page).toHaveURL(/youtube\.com/); // wait for destination page to load
  });

  await test.step("Validate Page Title", async () => {
    await destinationPage.validatePageTitle(searchData.expectedTitle);
  });
  
 
});


