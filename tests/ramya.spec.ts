import {test} from '@playwright/test'

test.skip("Storage State",async({page})=>{
    await page.goto("https://automationteststore.com/index.php?rt=account/login")
    await page.locator("input#loginFrm_loginname").fill("admin1")
    await page.locator("input#loginFrm_password").fill("admin")
    await page.locator("button[class='btn btn-orange pull-right']").last().click()
    await page.waitForLoadState()
    await page.context().storageState({path:"world.json"})
    await page.pause()
})
test("Hellos",async({page})=>{
    await page.goto("https://automationteststore.com/index.php?rt=account/login")
    await page.pause()
})