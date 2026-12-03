/*
Visual testing in pR verifies the visual appearance of a webpage by comparing the current screenshot with a
previously saved baseline screenshot.
For a static page, capture the baseline using toHaveScreenshot(), then run the test again to detect unexpected
changes in the layout, colours, fonts or other UI elements

How does Visual testing works?
    1. Capture the baseline screenshot.
            take the first screenshot of the page. This become the expected appearance. 
            This is called the baseline screenshot
    2. Run the test again.
            pR captures a new screenshot of the same page.
    3. Compare screenshot
            pR compares the new screenshot with the baseline screenshot and reports the visual difference.
    
What can Visual testing detect?
    1. Login button moved to different position.
    2. Background color change.
    3. Font size or text allignment change.
    4. Logo disappear
    5. Input fields become wider or narrow

*/

import {test,expect} from '@playwright/test'   

test('visual testing',async({page})=>{

    await page.goto('https://www.saucedemo.com/')
    await page.waitForLoadState('networkidle')
    await expect(page).toHaveScreenshot('loginpage.png',{threshold:0})
    // threshold - how much visual difference(per pixel) is allowed.
    //0 - strict (no difference allowed)
    //0.1 - very small difference allowed
    //0.2 - small difference allowed
    //1 - Large difference allowed.

    await page.waitForTimeout(3000)
})
    


test("Visual testing",async({page})=>{
    await page.goto("https://www.saucedemo.com")
    expect(await page.screenshot()).toMatchSnapshot("saucedemo.png")

})

