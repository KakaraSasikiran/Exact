import {expect, test} from '@playwright/test'

test.skip("Hello",async({page})=>{
    await page.goto("https://eventhub.rahulshettyacademy.com/login")
    await page.getByPlaceholder("you@email.com").fill("admin@gmail.com")
    await page.getByLabel("password").fill("Admin@12345")
    await page.getByText("Sign In").last().click()
    await expect(page.getByText("admin@gmail.com")).toBeVisible()
    await page.pause()
})

/*
StorageState:- 
cookies,sessions:-.json
test1:login in 
test2:
test3:
context.storageState({path:"one.json"}):- BrowserContext
playwright.config.ts=>
*/
test.skip("Hle",async({page})=>{
    await page.goto("https://automationteststore.com/index.php?rt=account/login")
    await page.locator("input#loginFrm_loginname").fill("admin1")
    await page.locator("input#loginFrm_password").fill("admin")
    await page.locator("button[class='btn btn-orange pull-right']").last().click()
    await expect(page.getByText("Welcome back admin1")).toBeVisible()
    await page.context().storageState({path:"one.json"})
    await page.pause()
})
test.skip("two",async({page})=>{
    await page.goto("https://automationteststore.com/index.php?rt=account/login")
    await page.pause()
})
test("three",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    const drop = page.locator("select[class='form-control']")
    await drop.selectOption("Teacher")
    await page.pause()
})