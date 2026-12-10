import { test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto("https://playground.bondaracademy.com")
    await page.getByText("Forms").click()
    await page.getByText("Form Layouts").click()

})

test("Locate parent element", async ({ page }) => {
    await page.locator("nb-card", { hasText: "Using the Grid" }).getByRole("button", { name: "Sign in" }).click()
    await page.locator("nb-card", { has: page.locator("#inputEmail1") }).getByRole("button").click()

    await page.locator("nb-card").filter({ hasText: "Using the Grid" }).getByRole("button").click()

    await page.locator("nb-card")
        .filter({ has: page.locator("nb-checkbox") })
        .filter({ hasText: 'Sign in' })
        .getByLabel('Email')
        .fill('test@example.com')

    await page.getByText('Using the Grid').locator('..').getByRole('button').click()
})