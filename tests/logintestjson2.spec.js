import {test,expect} from '@playwright/test'
import {LoginPage} from '../pages/loginpage'
import dataSet from '../utils/testdata2.json'

for(const data of dataSet){
    test(`t2 ${data.username} ${data.password}`,async({page})=>{
        const loginpage = new LoginPage(page)
        //const username = validLoginData.username
        //const password = validLoginData.password
        await loginpage.openApplication()
        await loginpage.login(data.username,data.password)
        //await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')

        await page.waitForTimeout(2000)

    })

}