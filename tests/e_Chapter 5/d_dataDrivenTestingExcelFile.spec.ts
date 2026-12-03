import { test, expect, Locator } from "@playwright/test";
//import excel file
import path from 'path'
import { readExcelFile } from '../../src/utils/excelHelper'

// join paths
const filePath = path.join(__dirname, '../../test-data/qa/testData.xlsx');
//return test records
const records = readExcelFile(filePath);


for (const record of records) {

  test(`Data Driven Testing using Excel File in Playwright ${record.Skill2} `, async ({ page }) => {
    // iFrame
    const searchBox: Locator = page.getByPlaceholder("Search privately");
    await test.step("Navigate to Google Test Page Using .env file", async () => {
      // https://jqueryui.com/checkboxradio/
      //Add an exclamation mark (!) to tell TypeScript, "I guarantee this variable is defined." Only use this if you are 100% sure your .env
      await page.goto(process.env.DUCK_DUCK_URL!);
    });
    await test.step("Fill in Test using QA testdata.json file", async () => {
      await searchBox.fill(record.Skill2);
      await searchBox.press("Enter");
    });
    await test.step("Validate Page Title", async () => {
      const pageTitle = await page.title();
      console.log(pageTitle);
      expect(pageTitle).toContain(record.Skill2 + " at DuckDuckGo");
    });
  });

}
