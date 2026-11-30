import { test, expect, Locator } from "@playwright/test";

 // enabled parallel tests via playwright.config.ts

test("Parallel Test 1 ", async ({ page }) => {
   
   // link to click to bring up popup
   const alertLink : Locator = page.getByText('See an example alert', { exact: true });
   let alertText : String;
   let alertType : String;
  
   await test.step("Navigate to Page For Alerts", async () => {
      await page.goto("https://www.selenium.dev/documentation/webdriver/interactions/alerts/");
   });

   await test.step("click Alert Link to Bring up PopUp", async () => {
          
      page.once('dialog', async (dialog) => {
         alertText = dialog.message();
         alertType = dialog.type();
         await dialog.accept();  
      });

      // Now click the button to bring up the alert
      await alertLink.click();

      // now log the message grabbed from above
      console.log(alertType,alertText);
   });

   await test.step("Validate alert is present with correct Text", async () => {
      expect(alertText).toBe("Sample alert")
   });


});

test("Parallel Test 2", async ({ page }) => {
   
   // link to click to bring up popup
   const alertLink : Locator = page.getByText('See an example alert', { exact: true });
   let alertText : String;
   let alertType : String;
  
   await test.step("Navigate to Page For Alerts", async () => {
      await page.goto("https://www.selenium.dev/documentation/webdriver/interactions/alerts/");
   });

   await test.step("click Alert Link to Bring up PopUp", async () => {
          
      page.once('dialog', async (dialog) => {
         alertText = dialog.message();
         alertType = dialog.type();
         await dialog.accept();  
      });

      // Now click the button to bring up the alert
      await alertLink.click();

      // now log the message grabbed from above
      console.log(alertType,alertText);
   });

   await test.step("Validate alert is present with correct Text", async () => {
      expect(alertText).toBe("Sample alert")
   });


});


test("Parallel Test 3", async ({ page }) => {
   
   // link to click to bring up popup
   const alertLink : Locator = page.getByText('See an example alert', { exact: true });
   let alertText : String;
   let alertType : String;
  
   await test.step("Navigate to Page For Alerts", async () => {
      await page.goto("https://www.selenium.dev/documentation/webdriver/interactions/alerts/");
   });

   await test.step("click Alert Link to Bring up PopUp", async () => {
          
      page.once('dialog', async (dialog) => {
         alertText = dialog.message();
         alertType = dialog.type();
         await dialog.accept();  
      });

      // Now click the button to bring up the alert
      await alertLink.click();

      // now log the message grabbed from above
      console.log(alertType,alertText);
   });

   await test.step("Validate alert is present with correct Text", async () => {
      expect(alertText).toBe("Sample alert")
   });


});



