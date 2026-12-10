import { Locator, Page } from '@playwright/test';
import { step } from '../helpers/test-step-decorator';

export class NavigationPage {
    private readonly page: Page;



    constructor(page: Page) {
        this.page = page;

    }
    @step
    async formLayoutsPage() {
        await this.selectGroupMenuItem('Forms');
        await this.page.getByText('Form Layouts').click();
    }
    @step
    async datepickerPage() {
        await this.selectGroupMenuItem('Forms');
        await this.page.getByText('Datepicker').click();
    }

    @step
    async smartTablePage() {
        await this.selectGroupMenuItem('Tables & Data');
        await this.page.getByText('Smart Table').click();
    }
    @step
    async toastrPage() {
        await this.selectGroupMenuItem('Modal & Overlays');
        await this.page.getByText('Toastr').click();
    }
    @step
    async tooltipPage() {
        await this.selectGroupMenuItem('Modal & Overlays');
        await this.page.getByText('Tooltip').click();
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
