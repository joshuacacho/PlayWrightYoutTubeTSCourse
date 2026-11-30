import { test, expect, Locator } from "@playwright/test";

 // enabled parallel tests via playwright.config.ts

test("Playwright Loop Iteration ", async ({ page }) => {
   
  
   await test.step("Navigate to Github Page for Testers Talk", async () => {
      await page.goto("https://github.com/BakkappaN/");
   });

   console.log("Using for of loop to find all text contents for repositories on the page");

   await test.step("Using for of loop to find all text contents for repositories on the page", async () => {

      // can use $$ to find all elements that match on a page (overload method)
         // could use page.locator(".repo") also and get the SAME result
      const repoNames = await page.$$(".repo");

      for (const repoLinks of repoNames) {
         const repoTextForOfLoop = await repoLinks.textContent();
         console.log(repoTextForOfLoop);
      }
      
   })

   console.log("Using for loop to find all text contents for repositories on the page");

    await test.step("Using for loop to find all text contents for repositories on the page", async () => {

      // can use $$ to find all elements that match on a page (overload method)
         // could use page.locator(".repo") also and get the SAME result
      const repoNames = await page.$$(".repo");

      for (let i=0; i<repoNames.length; i++) {
         const repoTextForLoop = await repoNames[i].textContent();
         console.log(repoTextForLoop);
      }
      
   })

   console.log("Using For loop + nth() Method all text contents for repositories on the page");

    await test.step("Using For loop + nth() Method all text contents for repositories on the page", async () => {

      // use page.locator(".repo") also and get the SAME result
         // the override method wont work on this 
            // cant use $$ to find all elements for nth Method
      const repoNames = page.locator(".repo");
      const repoCount = await repoNames.count(); // using index number

      for (let i=0; i<repoCount; i++) {
         const repoTextForLoopNThMethod = await repoNames.nth(i).textContent();
         console.log(repoTextForLoopNThMethod);
      }
      
   })

   
   


});



