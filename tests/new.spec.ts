/*

1.storageState- completed
2. Handling dropdowns-completed
3. Handling multiple tabs-completed
4. Handling multiple windows-completed
5. Handling frames-completed
6. Handling alerts-completed
hooks:-
beforeeach<=naviagate to the url,aftereeach=>pause
Promise:

*/
import { expect, test } from "@playwright/test";
test.beforeEach(async({page})=>{
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    })
    test.afterEach(async({page})=>{
        await page.pause()
    })
test.skip("1.Storage State", async ({ page }) => {
    
  await page.goto("https://automationteststore.com/index.php?rt=account/login");
  await page.locator("input#loginFrm_loginname").fill("admin1");
  await page.locator("input#loginFrm_password").fill("admin");
  await page
    .locator("button[class='btn btn-orange pull-right']")
    .last()
    .click();
  await page.waitForLoadState();
  await page.context().storageState({ path: "hello.json" });
  await page.pause();
});
test.skip("tests", async ({ page }) => {
  await page.goto("https://automationteststore.com/index.php?rt=account/login");
  await page.pause();
});
test.skip("tests1", async ({ page }) => {
  await page.goto("https://automationteststore.com/index.php?rt=account/login");
  await page.pause();
});
test.skip("Handling drop downs", async ({ page }) => {
  /*
        await page.locator("").selectOption("value")=>select tag
    */
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     await page.locator("select[class='form-control']").selectOption("Teacher")
     await page.waitForTimeout(5000)
  await page.locator("select[class='form-control']").selectOption(['Consultant','Student']);
  await page.pause();
});
test.skip("Hellos",async({page,context})=>{

    const[newPage]=await Promise.all([
        context.waitForEvent('page'),
        await page.locator("a#opentab").first().click()
    ])
    await expect(newPage.getByText("Invalid SSL certificate")).toBeVisible()
})
test.skip("Handling multiple windows",async({page,context})=>{
    const[hello]=await Promise.all([
        context.waitForEvent('page'),
        await page.locator("button#openwindow").click()
    ])
    await expect(hello.getByText("Invalid SSL certificate")).toBeVisible()
    
})
test.skip("Handling Frames",async({page})=>{
    await page.frameLocator("iframe#courses-iframe").getByText("Courses").first().click()
})
test("handling alerts",async({page})=>{
    page.on('dialog',async(d)=>{
        await d.accept()
        
    })
    await page.locator("input#alertbtn").click()
    
})
