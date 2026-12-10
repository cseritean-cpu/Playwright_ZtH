import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto("https://playground.bondaracademy.com")
    await page.getByText("Forms").click()
    await page.getByText("Form Layouts").click()

})

test("Extracting values from elements", async ({ page }) => {
    //Extracting text from elements
    const basicFormSection = page.locator("nb-card", { hasText: 'Basic form' })
    const submitButtonText = await basicFormSection.getByRole('button').textContent()
    console.log("Submit button text is: " + await submitButtonText)
    await expect(submitButtonText).toEqual("Submit")

    //extract multiple text values from elements
    const allRadioButtons = await page.locator("nb-radio").allTextContents()
    console.log("All radio buttons text are: " + await allRadioButtons)
    expect(allRadioButtons).toContain("Option 1")

    //extract filed imput values
    const emailField = basicFormSection.getByRole('textbox', { name: 'Email' })
    await emailField.fill("test@test.com")
    const emailFieldValue = await emailField.inputValue()
    console.log("Email field value is: " + await emailFieldValue)
    await expect(emailFieldValue).toEqual("test@test.com")

    //extract attribute values
    const emailPlaceholder = await emailField.getAttribute("placeholder")
    console.log(emailPlaceholder)

}) 