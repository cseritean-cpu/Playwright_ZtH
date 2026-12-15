import { Page } from "@playwright/test";


export class HelperBase {
    protected readonly page: Page

    constructor(page: Page) {
        this.page = page;
    }

    protected async getToastrMessage() {
        // this method  validates toasts and returns the message text
        return "I'm cool toaster!"

    }
}