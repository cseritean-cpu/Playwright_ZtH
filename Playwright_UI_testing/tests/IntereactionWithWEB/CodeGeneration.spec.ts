import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.goto("https://playground.bondaracademy.com")
    await page.getByText("Forms").click()
    await page.getByText("Form Layouts").click()

})

test("Generate test", async ({ page }) => {
    await page.getByRole('textbox', { name: 'Email address' }).fill('test@exemple.com')
    await page.locator('#exampleInputPassword1').click();
    await page.locator('#exampleInputPassword1').fill('Bo$$');
    await page.locator('.form-group > .status-basic > .label > .custom-checkbox').click();
    await page.getByRole('checkbox', { name: 'Check me out' }).check();
    await page.locator('nb-card').filter({ hasText: 'Basic formEmail' }).getByRole('button').click();
})