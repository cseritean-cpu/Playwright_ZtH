import {expect, test} from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto("https://playground.bondaracademy.com")
    await page.getByText("Modal & Overlays").click()
    await page.getByText("Dialog").click()
    await expect(page).toHaveURL(/modal-overlays\/dialog/)
})

test("Auto-waiting", async ({ page }) => {
    const dialogWithDelayForm = page.locator("nb-card", {hasText: "Open Dialog with Delay"})
    await dialogWithDelayForm.getByRole("button", {name: "3 seconds"}).click()

    const dialogContainer = page.locator("nb-dialog-container")
    //await dialogContainer.getByRole("button", {name: "OK"}).click()

    
    const dialogHeaderText =await dialogContainer.locator('nb-card-header').textContent()
    //const dialogHeaderText =await dialogContainer.locator('nb-card-header').allTextContents()
    expect(dialogHeaderText).toEqual('Friendly reminder')

})

test("Alternative waiting", async ({ page }) => {
    const dialogWithDelayForm = page.locator("nb-card", {hasText: "Open Dialog with Delay"})
    await dialogWithDelayForm.getByRole("button", {name: "3 seconds"}).click()
    const dialogContainer = page.locator("nb-dialog-container")

    //--wait for the element
    //await dialogContainer.waitFor()
    //await page.waitForSelector("nb-dialog-container")

    //--wait for API response
    //await page.waitForResponse("**/delay/*")

    //--wait for load state(NOT RECOMANDED)
    //await page.waitForLoadState('networkidle')

    //--hardcode wait (never use it)
    //await page.waitForTimeout(3500)



    //const dialogHeaderText =await dialogContainer.locator('nb-card-header').allTextContents()
    //expect(dialogHeaderText).toContain('Friendly reminder')

    await expect(dialogContainer.locator('nb-card-header')).toContainText('Friendly reminder')
})