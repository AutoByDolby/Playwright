import {test,expect} from '@playwright/test'  

test('Radio button check',async({page})=>{
    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const check_Blue = page.locator('//input[@value="blue"]')
    await check_Blue.check()
    const statusCheck = await check_Blue.isChecked()
    console.log(statusCheck)
    await page.waitForTimeout(3000)
})

test('Radio button click',async({page})=>{
    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const check_Purple = page.locator('//input[@value="purple"]')
    await check_Purple.click()
    const status = await check_Purple.isChecked()   //True or False status
    console.log(status)
    await expect(check_Purple).toBeChecked()
    await page.waitForTimeout(3000)
})
