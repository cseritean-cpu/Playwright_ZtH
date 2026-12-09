import { Locator, Page } from '@playwright/test';

export class NavigationPage {
    private readonly page: Page;
    readonly formLayoutsMenu: Locator
    readonly datePickerMenu: Locator
    readonly smartTableMenu: Locator
    readonly toastrMenu: Locator
    readonly tooltipMenu: Locator


    constructor(page: Page) {
        this.page = page;
        this.formLayoutsMenu = page.getByText('Form Layouts');
        this.datePickerMenu = page.getByText('Datepicker');
        this.smartTableMenu = page.getByText('Smart Table');
        this.toastrMenu = page.getByText('Toastr');
        this.tooltipMenu = page.getByText('Tooltip');
    }

    async formLayoutsPage() {
        await this.selectGroupMenuItem('Forms');
        await this.formLayoutsMenu.click();
    }

    async datepickerPage() {
        await this.selectGroupMenuItem('Forms');
        await this.datePickerMenu.click();
    }

    async smartTablePage() {
        await this.selectGroupMenuItem('Tables & Data');
        await this.smartTableMenu.click();
    }

    async toastrPage() {
        await this.selectGroupMenuItem('Modal & Overlays');
        await this.toastrMenu.click();
    }

    async tooltipPage() {
        await this.selectGroupMenuItem('Modal & Overlays');
        await this.tooltipMenu.click();
    }

    // Expands a sidebar group only if it is collapsed, so repeated calls don't close it
    private async selectGroupMenuItem(groupItemTitle: string) {
        const groupMenuItem: Locator = this.page.getByTitle(groupItemTitle);
        const expandedState = await groupMenuItem.getAttribute('aria-expanded');
        if (expandedState === 'false') {
            await groupMenuItem.click();
        }
    }
}
