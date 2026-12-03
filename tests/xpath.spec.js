import {test,expect} from '@playwright/test'   //pR test runner

//Absolute Xpath - start from the root node(not recomonded as it may break easly)
//relative Xpath - start from anywhere in the dom.

test('relative xpath',async({page})=>{
    //tagname[@attribue='value']
    const showmessage = page.locator('//button[@id="button-one"]')
    const description = page.locator('//textarea[@class="form-control"]')
    const ageoption = page.locator('//label[@for="inlineRadio22"]')
    const removeall_btn = page.locator('//button[@class="btn removeall btn-outline-secondary"]')
    const submit_btn = page.locator('//button[@type="submit"]')



})

test('text()',async({page})=>{
    // //tagname[text()='value']
    const showselect = page.locator("//button[text() = 'Show Selected Value']")
    const patientage = page.locator("//h4[text() = 'Pateints Age Group']")
    const show_page_no = page.locator("//div[text()='Showing 1 to 10 of 57 entries']")

})

test('contains 01',async({page})=>{
    //tagname[contains(@attribute,'value')]
    const input_msg = page.locator("//input[contains(@id,'gle-input-field')]")
    const enter_msg = page.locator("//input[contains(@id,'lue-b')]")
    const autoclose = page.locator("//button[contains(@id,'autoclosable-btn-danger')]")

    //tagname[contains(text(),'value')]
    const autoclose1 = page.locator("//button[contains(text(),'Autoclosable danger')]")
    const fb_like = page.locator("//a[contains(text(),'us On Facebook ')]")
    const date_range = page.locator("//div[contains(text(),'Date Range P')]") 

})

test('contains',async({page})=>{
    //tagname[starts-with(@attribute,'value')]
    //taganme[starts-with(text(),'value')]

    const show_date = page.locator("//button[starts-with(@id,'button-one')]")
    const downloadtab = page.locator("//button[starts-with(@id,'downloadB')]") 


    const page_no = page.locator("//div[starts-with(text(),'Showing 1 to 10')]")
    const submit = page.locator("//button[starts-with(text(),'Submit d')]")


    const input_msg = page.locator("//input[@class='form-control' and @placeholder='Message']")
    const show_msg = page.locator("//button[@type='button' and text()='Show Message']")




})

