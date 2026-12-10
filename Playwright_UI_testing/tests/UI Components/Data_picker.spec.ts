import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
})

test('Datepicker', async ({ page }) => {
    await page.getByText('Forms').click()
    await page.getByText('Datepicker').click()

    const calendarInputField = page.getByPlaceholder('Form Picker')
    await calendarInputField.click()

    const date = new Date()
    date.setDate(date.getDate() + 75)
    const expectedDay = date.getDate().toString()
    const expectedMonth = date.toLocaleString('En-US', { month: 'short' })
    const expectedMonthLong = date.toLocaleString('En-US', { month: 'long' })
    const expectedYear = date.getFullYear()
    const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`

    let currentMonthYear = await page.locator('nb-calendar-view-mode').textContent()
    const expectedMonthYear = `${expectedMonthLong} ${expectedYear}`
    while (!currentMonthYear?.includes(expectedMonthYear)) {
        await page.locator('.next-month').click()
        currentMonthYear = await page.locator('nb-calendar-view-mode').textContent()

    }


    await page.locator('.day-cell:not(.bounding-month)').getByText(expectedDay, { exact: true }).click()
    await expect(calendarInputField).toHaveValue(expectedDate)
}) 