import { SaleTypeSelectionPageClass } from "./common/saleTypeSelectionPage";

export class LoginPageClass{
    constructor(page){
        this.page=page;

        //Locators
        this.loginPrompt = page.locator('xpath=//div[@class=\'modalBody\']');      
    }

    //Navigate to catscoffeeautomated, baseURL defined in playwright config file 
    async goto(){
        await this.page.goto('/app', {waitUntil:'load'});
    } 

    async selectContinueAsGuest() {
       await this.loginPrompt.focus();
       await this.page.getByText('Continue as Guest').click();
       return new SaleTypeSelectionPageClass(this.page)
    }
}