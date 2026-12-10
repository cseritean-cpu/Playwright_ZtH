import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/')
})

test('iFrame', async ({ page }) => {
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Dialog').click()

    const frameLocator = page.frameLocator('[data-cy="esc-close-iframe"]')

    await frameLocator.getByRole('button', { name: "Open Dialog with esc close" }).click()
})

test('Drag and Drop', async ({ page }) => {
    await page.getByText('Extra Components').click()
    await page.getByText('Drag & Drop').click()
    //1
    await page.getByText('Clean my room').dragTo(page.locator('#drop-list'))

    //2
    await page.getByText('Get groceries').hover()
    await page.mouse.down()
    await page.locator('#drop-list').hover()
    await page.mouse.up()
})
