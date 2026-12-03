import {test,expect} from '@playwright/test'   

test('visual testing - Dynamic webpage',async({page})=>{

    await page.goto('https://selenium.qabible.in/index.php')
    await page.waitForLoadState('networkidle')
    await page.locator('//div[@id="carouselExampleIndicators"]').evaluate((element)=>{
        element.style.display='none' //hide the element from the page.
    })
    await expect(page).toHaveScreenshot('obsqurademosite.png',{threshold:0.2})
    

    await page.waitForTimeout(3000)
})
    

