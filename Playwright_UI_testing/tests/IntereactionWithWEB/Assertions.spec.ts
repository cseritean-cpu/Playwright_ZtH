import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto("https://playground.bondaracademy.com")
    await page.getByText("Forms").click()
    await page.getByText("Form Layouts").click()

})

test('Assertions', async ({ page }) => {
    //Generic assertions
    const value = 5
    expect(value).toEqual(5)

    const BasicFormSectionButton = page.locator("nb-card", { hasText: 'Basic form' }).getByRole('button')
    const submitButtonText = await BasicFormSectionButton.textContent()
    expect(submitButtonText).toEqual("Submit")

    // locator assertion

    await expect(BasicFormSectionButton).toHaveText("Submit")

    //soft assertions

    await expect.soft(BasicFormSectionButton).toHaveText("Submit")
    await BasicFormSectionButton.click()


})
