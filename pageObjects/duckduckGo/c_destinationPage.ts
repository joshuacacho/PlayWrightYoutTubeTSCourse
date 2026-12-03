import { expect, Page } from "@playwright/test";

class DestinationPage {

    //readonly means page can only be assigned where it's declared or in the constructor. After that, TypeScript won't let you reassign it.
    readonly page: Page;
   
     constructor(page : Page) {
        //activates browser for the entire page
        this.page = page;

     }

    // Promise: an async function always returns a promise, which settles when the work inside finishes.
    // void: there's no useful value when it finishes. It just does something, here filling the box and pressing Enter.
    async getPageTitle(): Promise<String> {
        return this.page.title();
    }

    // promise voide this this returns nothing
    async validatePageTitle(title:string) : Promise<void> {
        await expect(this.page).toHaveTitle(title);
    }
}

export { DestinationPage };