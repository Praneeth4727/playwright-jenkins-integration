import { test, expect } from '@playwright/test';

test('verify login button', async ({ page }) => {

    await page.goto("https://rbg-qa.vercel.app/login")

    await expect(page.locator("button[type='submit']")).toBeVisible()

    await expect(page.locator("button[type='submit']")).toBeEnabled()

    await page.locator("button[type='submit']").click()

    console.log('Login button clicked successfully')

})