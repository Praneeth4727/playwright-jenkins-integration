import { test, expect } from '@playwright/test';

test('verify successful login', async ({ page }) => {

    await page.goto("https://rbg-qa.vercel.app/login")

    await page.locator('#login-email').fill("admin@testsphere.com")

    await page.locator('#login-password').fill("Admin@123")

    await page.locator("button[type='submit']").click()

    // await expect(page).toHaveURL('https://rbg-qa.vercel.app/login')

    // await expect(page.locator('.title')).toHaveText('RBG technologies — QA Automation Practice Platform')

    console.log('clicked sign in button')

})