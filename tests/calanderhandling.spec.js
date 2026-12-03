import {test,expect} from '@playwright/test'  

test('Calander validation',async({page})=>{
    await page.goto('https://selenium.qabible.in/date-picker.php')
    await page. locator('#single-input-field').click()
    const targetyear = 1997
    await expect(page.locator('.dropdown-menu')).toBeVisible()
    const switchbtn = page.locator('.datepicker-switch:visible')
    await switchbtn.click()
    await switchbtn.click()
    let attempt = 5
    while(attempt--)
    {
        const decade = await switchbtn.innerText()   // get the text visible on the screen
        //decade = "2020-2029"
        //
        const startYear = parseInt(decade.split('-')[0].trim());
        //decades.split('-') = ["2020" "2029"]
        // [0] = " 2020 "
        //.trim() = "2020"   //remove white spaces from begining and end
        // parseInt - convert string to int
        // startYear = 2020

        //1997>=2020
        //1997>=2010
        //1997>=2000
        //1997>=1990  && 1997<=1990 + 9
        if(targetyear>=startYear && targetyear<= startYear+9)
        {

             break;
        }
        await page.locator('.prev:visible').click()

    }
    await page.locator('.year:visible').filter({hasText:"1997"}).click()
    await page.locator('.month:visible').filter({hasText:"Jun"}).click()
    
    await page.locator('.day:not(.old):not(.new)').filter({ hasText: /^8$/ }).click()
    await page.locator("#button-one").click()

await page.waitForTimeout(2000)









})