import {Page} from '@playwright/test'
export class Google{
    constructor(private page:Page){
        this.page = page
    }
    async navigateURL(url:string){
        await this.page.goto(url)
    }
}