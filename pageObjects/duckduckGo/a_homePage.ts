import { Locator, Page } from "@playwright/test";

class HomePage {

    //readonly means page can only be assigned where it's declared or in the constructor. After that, TypeScript won't let you reassign it.
    readonly page: Page;
    readonly searchBox : Locator;

     constructor(page : Page) {
        //activates browser for the entire page
        this.page = page;

        //define items that need to be used to. log in
        this.searchBox = page.getByPlaceholder("Search privately");
        
    }

    //Promise: an async function always returns a promise, which settles when the work inside finishes.
    // void: there's no useful value when it finishes. It just does something, here filling the box and pressing Enter.
    async goToURL(URL: string) : Promise<void> {
        await this.page.goto(URL);
    }

    //Promise: an async function always returns a promise, which settles when the work inside finishes.
    // void: there's no useful value when it finishes. It just does something, here filling the box and pressing Enter.
    async searchSubmit(text : string) : Promise<void> {

        await this.searchBox.fill(text);
        await this.searchBox.press("Enter");
    }

}

export { HomePage };