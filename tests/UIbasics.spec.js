//Code generated using codegen tool

import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('Dolby');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('Vincent');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill('686662');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
});

test("@web child window and new tab handling",async({browser})=>{
  const context = await browser.newContext()    //browser context and it provides new session
  const page = await context.newPage()
  await page.goto("https://www.saucedemo.com")
  
  const [childPage] = await Promise.all([
    context.waitForEvent('page'),
    page.evaluate(()=>window.open('https://www.google.com'))
  ])

  const newTab = await context.newPage()
  await newTab.goto('https://www.github.com')

  

})