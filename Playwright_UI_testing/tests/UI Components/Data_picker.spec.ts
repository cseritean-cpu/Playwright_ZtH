import {test, expect} from'@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
})

test('Datepicker', async ({ page }) => {
    await page.getByText('Forms').click()
    await page.getByText('Datepicker').click()

    const calendarInputField = page.getByPlaceholder('Form Picker') 
    await calendarInputField.click()

    await page.locator('.day-cell:not(.bounding-month)').getByText('2', {exact: true}).click()
    await expect(calendarInputField).toHaveValue('Dec 2, 2026')
}) 