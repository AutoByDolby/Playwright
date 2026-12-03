import {test,expect} from '@playwright/test'   //pR test runner
//test - use to create test cases
//expect - use to validate
//@playwright/test - official playwright test runner package use to write, execute and validate test case.

//fixture - it is a reusable setup function.
//context fixture - provide fresh browser session( like incognito) means aclean browser env with no cookies or histories
//Page fixture - a single browser tab
test('url launching',async({browser})=>{    
    const context = await browser.newContext()        //use to create a new browser context (new browser session)
    const page = await context.newPage()
    await page.goto("https://selenium.qabible.in/index.php")
    await page.waitForTimeout(3000)

})

test('shortcut',async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")

})

test('get page title',async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
    const title = await page.title()
    console.log(title)
    await page.waitForTimeout(3000)

})

test('get url',async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")
    const url =  page.url()
    console.log(url)
    await page.waitForTimeout(3000)

}) 
