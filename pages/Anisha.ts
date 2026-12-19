import { Page } from "@playwright/test";
import { About } from "./About";
import { Google } from "./Google";

export class Anisha{

    constructor(private page:Page){
        this.page=page
    }

    get getAbout(){
        return new About(this.page)
    }
    get getGoogle(){
        return new Google(this.page)
    }

}