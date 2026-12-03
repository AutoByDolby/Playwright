import {test,expect} from '@playwright/test'   

test('checkbox handling- check',async({page})=>{

    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')

    const checkOpt4 = page.locator('//input[@value="option-4"]')
    await checkOpt4.check()
    await checkOpt4.check()             //will not uncheck the existing check
    await page.waitForTimeout(3000)
})

test('checkbox handling - click ',async({page})=>{

    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const checkOpt1 = page.locator('//input[@value="option-1"]')
    await checkOpt1.click()
    await checkOpt1.click()         // will get unchecked 
    await page.waitForTimeout(3000)
   
})

test('checkbox handling - uncheck ',async({page})=>{

    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const checkOpt3 = page.locator('//input[@value="option-3"]')
    await checkOpt3.uncheck()
    await page.waitForTimeout(3000)
   
})

test('Single checkbox',async({page})=>{
    await page.goto("https://selenium.qabible.in/check-box-demo.php")
    const single_ChkBx1 = page.locator('//input[@class="form-check-input"]')
    await single_ChkBx1.check()
    const statusChk = await single_ChkBx1.isChecked()
    console.log(statusChk)
    await page.waitForTimeout(3000)
})

test('Multiple checkbox',async({page})=>{
    await page.goto("https://selenium.qabible.in/check-box-demo.php")
    const multi_ChkBx1 = page.locator('//input[@id="check-box-two"]')
    await multi_ChkBx1.check()
    const multi_ChkBx2 = page.locator('//input[@id="check-box-three"]')
    await multi_ChkBx2.check()
    await page.waitForTimeout(3000)

})

test('Select all checkbox',async({page})=>{
    await page.goto("https://selenium.qabible.in/check-box-demo.php")
    const all_Chkbx = page.locator('#button-two')
    await all_Chkbx.click()
    await page.waitForTimeout(3000)
})

test('checkbox based on condition',async({page})=>{
    await page.goto("https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html")
    const checkbx4 = page.locator('//input[@value="option-4"]')
    if (await checkbx4.isChecked())
    {
        console.log("checkbox is already checked")
    }
    else
    {
        await checkbx4.check()
        console.log("checkbox selected")
    }
  
    await page.waitForTimeout(3000)
})


