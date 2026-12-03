/*
A Frame is an html document embedded inside another webpage, usually through an iframe element.

Q. How do you handle frames in pR?
    we can use page.frameLocator() to locate elements inside a iframe and perform actions such as clicking, filling, validating.

Q. What is the difference between page.locator() and page.frameLocator()

            page.locator() - locates elements in the main page.
            page.frameLocator() - Locates elements inside a iframe element. 

*/

import {test,expect} from '@playwright/test'   

test('frame handling',async({page})=>{

    await page.goto('https://demoqa.com/frames')
    const framePage = page.frameLocator('#frame1')
    console.log(await framePage.locator('#sampleHeading').textContent())
    

    await page.waitForTimeout(3000)
})