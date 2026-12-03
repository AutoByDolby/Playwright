import {test,expect} from '@playwright/test'  

/*
In pR, alerts are handled using the dialog event.
3 types of alers:
    1. simple alert - Displays a message with an "OK" button 
    2. confirm alert - Displays a message with "OK" and "Cancel" button
    3. prompt alert - Displays a message with a test input fields, "OK" and "Cancel".


*/

test('Simple alert handling ',async({page})=>{
    await page.goto('https://selenium.qabible.in/javascript-alert.php')
    page.on('dialog', async dialog=>{
        expect(dialog.message()).toBe('I am a Javascript alert box!')
        await dialog.accept()
        console.log(dialog.message())
        console.log(dialog.type())

    })
    // .on() is use to listen for events. when an alert appears, run this function.
    // 'dialog' (dialog event) - event is used to detect or listen when an alert appears.
    // dialog (dialog object) - use to handle or control the alerts.
    await page.locator('//button[@onclick="jsAlert()"]').click()



    

})

// page.on('dialog') - listen for an alert pop-up
//dialog.accept() - to click "OK"
//dialog.message() - to get the popup message.
//dialog.dismiss() - to click "Cancel"
//dialog.type() - to gets the dialog type.


test('Confirm alert handling - Accept ',async({page})=>{
    await page.goto('https://selenium.qabible.in/javascript-alert.php')
    page.on('dialog', async dialog=>{
        expect(dialog.message()).toBe('Press a button!')
        await dialog.accept() 
        console.log(dialog.message())
        console.log(dialog.type())

    })
    await page.locator('//button[@onclick="jsConfirm()"]').click()

})

test('Confirm alert handling - Cancel ',async({page})=>{
    await page.goto('https://selenium.qabible.in/javascript-alert.php')
    page.on('dialog', async dialog=>{
        expect(dialog.message()).toBe('Press a button!')
        await dialog.dismiss() 
        console.log(dialog.message())
        console.log(dialog.type())

    })
    await page.locator('//button[@onclick="jsConfirm()"]').click()

})

test('prompt alert handling ',async({page})=>{
    await page.goto('https://selenium.qabible.in/javascript-alert.php')
    page.on('dialog', async dialog=>{
        expect(dialog.message()).toBe('Please enter your name')
        await dialog.accept('Dolby') 
        console.log(dialog.message())
        console.log(dialog.type())

    })
    await page.locator('//button[@onclick="jsPrompt()"]').click()

})