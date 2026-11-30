import { test, expect, Locator } from "@playwright/test";

 // enabled parallel tests via playwright.config.ts

test("Playwright Methods ", async ({ page }) => {
   
   // link to click to bring up popup
   
  
   await test.step("Navigate to Github Page for Testers Talk", async () => {
      await page.goto("https://github.com/BakkappaN/");
   });

   await test.step("Playwright Method textContent()", async () => {
      const vCardText: string | null = await page.locator('.vcard-fullname').textContent();
      console.log("text content method returns : " + vCardText);
         
     // The ?. is optional chaining. It means "call trim() only if vCardText isn't null or undefined."
      expect(vCardText?.trim()).toBe("Testers Talk");
   });

   await test.step("Playwright Method innerTexxt()", async () => {
      const innerText: string | null = await page.locator('.vcard-fullname').innerText();
      console.log("inner text content method returns : " + innerText);
      

      // validate the inner text which should remove the spaces for us, no need for .trim()
      expect(innerText).toBe("Testers Talk");

   });

   await test.step("Playwright Method getAttribute of Follow Button underneath Testers Talk Text Above", async () => {
      const buttonAttribute: string | null =  await page.getByRole("link", { name: 'Follow', exact : true}).first().getAttribute("data-hydro-click");
      console.log("button attribute getAttribute() data-hydro-click returns : " + buttonAttribute);
         
      //validate getAttribute of button to have followButton
      expect(buttonAttribute).toContain("follow button");

   });

});



