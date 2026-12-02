import { test, expect, Locator } from "@playwright/test";
//import json file
import testData from "../../test-data/qa/testData.json";

// setting type safety definition structure of test data
type TestData = {
  TestDataSet1: {
    Skill1: string;
    Skill2: string;
  };

  TestDataSet2: {
    Skill1: string;
    Skill2: string;
  };
};

const typeTestData = testData as TestData;

test("Data Driven Testing using JSON File in Playwright ", async ({ page }) => {
  // iFrame
  const searchBox: Locator = page.getByPlaceholder("Search privately");

  await test.step("Navigate to Google Test Page Using .env file", async () => {
    // https://jqueryui.com/checkboxradio/
    //Add an exclamation mark (!) to tell TypeScript, "I guarantee this variable is defined." Only use this if you are 100% sure your .env
    await page.goto(process.env.DUCK_DUCK_URL!);
  });

  await test.step("Fill in Test using QA testdata.json file", async () => {
    await searchBox.fill(typeTestData.TestDataSet1.Skill1);
    await searchBox.press("Enter");
  });

  await test.step("Validate URL contains Skill1", async () => {
    const currentURL = page.url();
    console.log(currentURL);
    expect(currentURL).toContain("TypeScript+by+Testers+Talk");
  });
});
