import {test,expect} from '@playwright/test'   

test('form submit',async({page})=>{
    await page.goto('https://selenium.qabible.in/form-submit.php')
    const fname = page.locator('#validationCustom01')
    await fname.fill('Dolby')
    const Lname = page.locator('#validationCustom02')
    await Lname.fill('Vincent')
    const Uname = page.locator('#validationCustomUsername')
    await Uname.fill('Dolby123')
    const city = page.locator('#validationCustom03')
    await city.fill('Westmead')
    const state = page.locator('#validationCustom04')
    await state.fill('sydney')
    const zip = page.locator('input[placeholder="Zip"]')
    await zip.fill('21456')
    const button = page.locator('//button[@type="submit"]')
    await button.click()
    await page.waitForTimeout(5000)

})