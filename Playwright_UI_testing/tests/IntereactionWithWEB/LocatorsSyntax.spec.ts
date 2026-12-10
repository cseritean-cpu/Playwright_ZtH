import { test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto("https://playground.bondaracademy.com")
    await page.getByText("Forms").click()
    await page.getByText("Form Layouts").click()

})

test("locator syntax Rules", async ({ page }) => {
    //find by tag name
    page.locator("input")

    //find by id
    page.locator("#inputEmail1")

    //find by class value
    page.locator(".input-full-width")

    //find by any attribute
    page.locator("[placeholder='Email']")

    //find by fullclass value  
    page.locator("[class='input-full-width size-medium status-basic shape-rectangle']")

    //find by several selectors
    page.locator('input [placeholder="Email"] .shape-rectangle')

    //find by xpath
    page.locator("//*[@id='inputEmail1']")

    //find by partial text
    page.locator(":text('Using')")

    //find by exact text
    page.locator(":text-is('Using the Grid')")
})