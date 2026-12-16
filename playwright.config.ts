import {defineConfig,devices} from '@playwright/test'

export default defineConfig({
    testDir:'./tests',
    fullyParallel:true,
    use:{
        headless:false,
        // baseURL:'https://demowebshop.tricentis.com/',
        // storageState:'hello.json'
    },
    reporter:'html',
    projects:[{
        name:"chromium",
        ...devices['Desktop Chrome']
    }]
})