import { test, expect, Locator } from "@playwright/test";
//import csv file
import { parse } from "csv-parse/sync"; // need to work with CSV File
import fs from "fs"; // need to work with CSV File
import path from "path";

//define test data structure for type safety purpose
// define all headers in csv file
type TestRecords = {
  Skill1: string;
  Still2: string;
};

// access data from csv file
const records = parse(
  // location of csv file
  fs.readFileSync(path.join(__dirname, "../../test-data/qa/testData.csv")),
  {
    // congifurations for reading test records from csv file
    columns: true,
    skipEmptyLines: true,
  },
  // convert data into TestRecords
) as TestRecords[]; // object array

for (const record of records) {

  test(`Data Driven Testing using CSV File in Playwright ${record.Skill1} `, async ({ page }) => {
    // iFrame
    const searchBox: Locator = page.getByPlaceholder("Search privately");
    await test.step("Navigate to Google Test Page Using .env file", async () => {
      // https://jqueryui.com/checkboxradio/
      //Add an exclamation mark (!) to tell TypeScript, "I guarantee this variable is defined." Only use this if you are 100% sure your .env
      await page.goto(process.env.DUCK_DUCK_URL!);
    });
    await test.step("Fill in Test using QA testdata.json file", async () => {
      await searchBox.fill(record.Skill1);
      await searchBox.press("Enter");
    });
    await test.step("Validate Page Title", async () => {
      const pageTitle = await page.title();
      console.log(pageTitle);
      expect(pageTitle).toContain(record.Skill1);
    });
  });

}
