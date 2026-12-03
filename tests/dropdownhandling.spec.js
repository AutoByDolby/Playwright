
/*
Two types of dropdown
    1. Standard dropdown - when tagname is 'select'
    2. Custome dropdown - when tagname other than 'select'

In pR, a native html dropdown(standard dropdown) can be handled using the selectOption() method.
    We can select an option by value, label or any text.

For custome dropdown, we normally click the dropdown and then click the required option.
    
*/


import {test,expect} from '@playwright/test'   

test('dropdown handling using index',async({page})=>{
    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const drpdwnJava = page.locator('#dropdowm-menu-1')
    await drpdwnJava.selectOption({index:2})
    await page.waitForTimeout(3000)
})


test('dropdown handling using value',async({page})=>{
    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const drpdwnTestng = page.locator('#dropdowm-menu-2')
    await drpdwnTestng.selectOption({value:'testng'})
    await page.waitForTimeout(3000)
})

test('dropdown handling using label',async({page})=>{
    await page.goto('https://webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html')
    const drpdwnJS = page.locator('#dropdowm-menu-3')
    await drpdwnJS.selectOption({label:'JavaScript'})
    await page.waitForTimeout(3000)
})
