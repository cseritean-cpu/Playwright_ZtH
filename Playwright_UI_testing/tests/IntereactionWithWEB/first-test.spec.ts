import { test, type Page } from '@playwright/test';

test.beforeEach(async ({ page }: { page: Page }) => {
    await page.goto("https://playground.bondaracademy.com")
})

test.describe("My first test suite", () => {
    test.beforeEach(async ({ page }) => {
        await page.getByText("Forms").click()

    })


    test("this is first test", async ({ page }) => {
        
    })

    test("this is second test", async ({ page }) => {
        await page.getByText("Datepicker").click()
    })

    test("this is third test", async ({ page }) => {

    })
})

test.describe("My second test suite", () => {
    test.beforeEach(async ({ page }) => {
        await page.getByText("Charts").click()

    })


    test("this is first test", async ({ page }: { page: Page }) => {
        await page.getByText("Form Layouts").click()
    })

    test("this is second test", async ({ page }: { page: Page }) => {
        await page.getByText("Datepicker").click()
    })

    test("this is third test", async ({ page }: { page: Page }) => {

    })
})


