import {test} from '@playwright/test'
import { Google } from '../pages/Google';
import { About } from '../pages/About';
import { Store } from '../pages/Store';
import { Anisha } from '../pages/Anisha';

test("Hello",async({page})=>{
 
    const anishas = new Anisha(page)
    await anishas.getGoogle.navigateURL("https://www.google.com")
    await anishas.getAbout.clickAbout()
    await page.pause()
    
})