import {test,expect} from '@playwright/test'
import {LoginPage, loginpage} from '../pages/loginpage'

test('Verify login with valid credential' ,async({page})=>{
    const loginpage = new LoginPage(page)
    const username = "standard_user"
    const password = "secret_sauce"
    await loginpage.openApplication()
    await loginpage.login(username,password)
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

    await page.waitForTimeout(2000)

})

test('Verify login with invalid username' ,async({page})=>{
    const loginpage = new LoginPage(page)
    const username = "invalidusername"
    const password = "secret_sauce"
    await loginpage.openApplication()
    await loginpage.login(username,password)
    //await this.error_msg.textContent()
    await expect(page).toHaveURL('https://www.saucedemo.com/')

    await page.waitForTimeout(2000)

})

test('Verify login with invalid password' ,async({page})=>{
    const loginpage = new LoginPage(page)
    const username = "standard_user"
    const password = "invalid_password"
    await loginpage.openApplication()
    await loginpage.login(username,password)
    //await this.error_msg.textContent()
    await expect(page).toHaveURL('https://www.saucedemo.com/')

    await page.waitForTimeout(2000)

})