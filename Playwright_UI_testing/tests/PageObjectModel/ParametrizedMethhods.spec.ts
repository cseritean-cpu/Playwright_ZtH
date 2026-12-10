import { test, expect } from '@playwright/test';
import { NavigationPage } from '../../page-objects/navigation-page';
import { FormLayoutsPage } from '../../page-objects/form-layouts-page';
import { DatepickerPage } from '../../page-objects/datepicker-page';

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
})


test("Parametrized page object methods", async ({ page }) => {
    const navigateTo = new NavigationPage(page);
    const formLayoutsPage = new FormLayoutsPage(page);
    const datepickerPage = new DatepickerPage(page);
    await navigateTo.formLayoutsPage();
    await formLayoutsPage.submitUsingTheGridForm('test@yahoo.com', 'test123', 'Option 2');
    await formLayoutsPage.submitInlineForm('Test User', 'test@yahoo.com', true);
    await navigateTo.datepickerPage();
    await datepickerPage.selectCommonDatepickerDateFromToday(75);
    await datepickerPage.selectDatepickerWithRangeFromToday(75, 80);

})


