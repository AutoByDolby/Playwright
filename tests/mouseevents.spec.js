import {test,expect} from '@playwright/test'   

test('mouse events - right',async({page})=>{

    await page.goto('https://selenium.qabible.in/drag-drop.php')
    await page.locator('//span[text() = "Draggable n°1"]').click({button:'right'})

    await page.waitForTimeout(3000)
})

test('mouse hover',async({page})=>{

    await page.goto('https://selenium.qabible.in/drag-drop.php')
    await page.locator('#others').hover()

    await page.waitForTimeout(3000)
})

test('mouse - double click',async({page})=>{

    await page.goto('https://selenium.qabible.in/drag-drop.php')
    await page.locator('//h4[text()="Draggable Items List"]').dblclick()

    await page.waitForTimeout(3000)
})

test('mouse - drag and drop',async({page})=>{

    await page.goto('https://selenium.qabible.in/drag-drop.php')
    await page.locator('//span[text()="Draggable n°1"]').dragTo(page.locator('#mydropzone'))

    await page.waitForTimeout(3000)
})