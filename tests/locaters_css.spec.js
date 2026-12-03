import {test,expect} from '@playwright/test'


//in playwright, webelement is an element on a web page that we want to interact with, such as button, checkbox etc
/*
//Q. how do you handle webelements in playwright?
1. locator() - locate an element
2. fill() - enter text
3. click() - to click buttons
4. textContent() - to get text
5. check() - to select a checkbox

webelement declaration syntax

const webelementName = page.locator('value')

locators()
1. general locators
        css,xpath
3. special locators
        1. getByRole()
        2. getByText()
        3. getByLabel()
        4. getByPlaceholder()
        5. getByTestId()
        6. getByAltText()
        7. getByTitle()


css selector is a way of identifing an html element using its tag, id, class or attributes.
In pR, we commonly use css selector with page.locator() to locate elements and perform actions
    such as fill(), click() and check() etc.

syntax:

id - #id
class - .class
tag and attribute - tagName[attribute = 'value']
*/

test('locator-css selector',async({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    const message = page.locator('#single-input-field')
    await message.fill('Dolby')
    const showmessage = page.locator('#button-one')
    await showmessage.click()
    await page.waitForTimeout(3000)

})

test('css-id',async({page})=>{
        await page.goto('https://selenium.qabible.in/simple-form-demo.php')
        const message = page.locator('#single-input-field')
        const showmessage = page.locator('#button-one')
        const buttonfirst = page.locator('#button-first')
        const autocloss_alert = page.locator('#autoclosable-btn-success')

})

test('css-class',async({page})=>{
    const datepick = page.locator('.form-control')
    const fbtab = page.locator('.btn btn-primary windowSingle')
    const generatefiletab = page.locator('.btn btn-primary')
    const data_range = page.locator('.my-2')
    const submit_data_button = page.locator('.btn btn-success btn-block')

})
test('css-tag',async({page})=>{
    //tag and attribute:
    //tagname[attribute='value']
    //eg: input[placeholder="one"]
    const msginput = page.locator('input[placeholder="Message"]')
    const selectall = page.locator('input[value="Select All"]')
    const submitform = page.locator('button[class="btn btn-primary"]')
    const add_list = page.locator('button[class="btn btn-sm btn-block btn-info add"]')
    const states_value = page.locator('span[class="select2-selection select2-selection--multiple"]')


    })