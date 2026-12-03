import {test,expect} from '@playwright/test'  

test('Login page automation using correct username & password',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('#login-button').click()

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')    //validation

    await page.waitForTimeout(3000)
})

test('Login page automation using incorrect username & password',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill('username')
    await page.locator('//input[@id="password"]').fill('password')
    await page.locator('#login-button').click()

    await expect(page.locator('//h3[@data-test="error"]')).toBeVisible()    //validation //toContainText("pass the error text here")

    await page.waitForTimeout(3000)
})

test('Login page automation using incorrect username & correct password',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill('username')
    await page.locator('//input[@id="password"]').fill('secret_sauce')
    await page.locator('#login-button').click()

    await expect(page.locator('//h3[@data-test="error"]')).toBeVisible()    //validation

    await page.waitForTimeout(3000)
})

test('Login page automation using correct username & incorrect password',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill('standard_user')
    await page.locator('//input[@id="password"]').fill('password')
    await page.locator('#login-button').click()

    await expect(page.locator('//h3[@data-test="error"]')).toBeVisible()    //validation

    await page.waitForTimeout(3000)
})