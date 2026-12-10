import { test, expect } from '@playwright/test';
import { NavigationPage } from '../../page-objects/navigation-page';

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
})

test('Navigate to form layouts page', async ({ page }) => {
    const navigationPage = new NavigationPage(page);
    await navigationPage.formLayoutsPage();
    await expect(page).toHaveURL(/.*forms\/layouts/);
    await navigationPage.datepickerPage();
    await expect(page).toHaveURL(/.*forms\/datepicker/);
    await navigationPage.smartTablePage();
    await expect(page).toHaveURL(/.*tables\/smart-table/);
    await navigationPage.toastrPage();
    await expect(page).toHaveURL(/.*modal-overlays\/toastr/);
    await navigationPage.tooltipPage();
    await expect(page).toHaveURL(/.*modal-overlays\/tooltip/);
})
