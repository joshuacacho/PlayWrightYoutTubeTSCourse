import { test, expect, Locator, FrameLocator } from "@playwright/test";

 // enabled parallel tests via playwright.config.ts

test("Read .env File in Playwright ", async ({ page }) => {
   
   // iFrame
   const iFrame : FrameLocator = page.frameLocator(".demo-frame");

   await test.step("Navigate to jquery CheckBox Radio Button Test Page Using .env file", async () => {
      // https://jqueryui.com/checkboxradio/
         //Add an exclamation mark (!) to tell TypeScript, "I guarantee this variable is defined." Only use this if you are 100% sure your .env
      await page.goto(process.env.JQUERY_CHECKBOX_URL!);
   });


   await test.step("Check New York Radio Button", async () => {
      
      // the getByRole("label". { name : 'New York'}) did not work
      const newYorkRB : Locator = iFrame.locator("label", { hasText: "New York" });

      //verify its not checked
      await expect(newYorkRB).not.toBeChecked();
      
      //now check it
      await newYorkRB.check();

      //verify its checked
      await expect(newYorkRB).toBeChecked();
   })

   await test.step("Check 5 Start CheckBox ", async () => {
      
      // the getByRole("label". { name : 'New York'}) did not work
      const fiveStarCB : Locator = iFrame.locator("label", { hasText: "5 Star" });

      //verify its not checked
      await expect(fiveStarCB).not.toBeChecked();
      
      //now check it
      await fiveStarCB.check();

      //verify its checked
      await expect(fiveStarCB).toBeChecked();
   })

    await test.step("Nested CheckBox ", async () => {
      
      // the getByRole("label". { name : 'New York'}) did not work
      const twoStarCBNested : Locator = iFrame.locator("label", { hasText: "2 Double" });

      //verify its not checked
      await expect(twoStarCBNested).not.toBeChecked();
      
      //now check it
      await twoStarCBNested.check();

      //verify its checked
      await expect(twoStarCBNested).toBeChecked();
   })

   
   
});



