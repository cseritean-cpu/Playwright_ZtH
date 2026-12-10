import { test, expect } from '@playwright/test';
import { PageManager } from '../../page-objects/page-manager';


test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
})


test("Parametrized page object methods", async ({ page }) => {
    const pom = new PageManager(page)
    await pom.navigationPage.formLayoutsPage();
    await pom.formLayoutsPage.submitUsingTheGridForm('test@yahoo.com', 'test123', 'Option 2');
    await pom.formLayoutsPage.submitInlineForm('Test User', 'test@yahoo.com', true);
    await pom.navigationPage.datepickerPage();
    await pom.datepickerPage.selectCommonDatepickerDateFromToday(75);
    await pom.datepickerPage.selectDatepickerWithRangeFromToday(75, 80);

})


