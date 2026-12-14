import {expect, test} from '@playwright/test'

test.skip("Handling Multiple Windows",async({page,context})=>{
    await page.goto("https://www.cleartrip.com/")
    await page.getByTestId("closeIcon").click()
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        await page.getByText("Know more").last().click()
    ])
    await page.waitForLoadState()
    await expect(newPage.getByText("PRIVACY POLICY").first()).toBeVisible()
    const text_test = await newPage.getByText("PRIVACY POLICY").first().allInnerTexts()
    console.log(text_test)
    await newPage.getByText("Press info").click()
    await page.pause()
})
test.skip("Hello",async({page,context})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    const [testings]= await Promise.all([
        context.waitForEvent('page'),
        await page.getByText("Open Window").click()
    ])
    await expect(testings.getByText("Invalid SSL certificate")).toBeVisible()
    await page.pause()
})
test("Iframes",async({page})=>{
    
     await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
     await page.frameLocator("iframe#courses-iframe").getByText("Courses").first().click()
     await page.pause()
})