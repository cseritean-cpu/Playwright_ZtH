import {expect , test} from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto("https://playground.bondaracademy.com")
    await page.getByText("Forms").click()
    await page.getByText("Form Layouts").click()

})

test("Reusing locators", async ({ page }) => {
    const basicFormSection= page.locator("nb-card", {hasText: 'Basic form'})
    const emailInputField= basicFormSection.getByLabel('Email')

    await emailInputField.fill("test@example.com")
    await basicFormSection.getByLabel('Password').fill("playwright")
    await basicFormSection.locator('nb-checkbox').click()
    await basicFormSection.getByRole('button').click() 
    
    await expect(emailInputField).toHaveValue("test@example.com")
})    