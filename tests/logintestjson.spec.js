import {test,expect} from '@playwright/test'
import {LoginPage, loginpage} from '../pages/loginpage'
import validLoginData from "../utils/testdata.json"

test('Verify login with valid credential' ,async({page})=>{
    const loginpage = new LoginPage(page)
    const username = validLoginData.username
    const password = validLoginData.password
    await loginpage.openApplication()
    await loginpage.login(username,password)
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

    await page.waitForTimeout(2000)

})