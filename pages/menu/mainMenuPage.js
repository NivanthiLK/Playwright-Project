import { ChoicesetOptionsPageClass } from "./choicesetOptionsPage";

export class MainMenuPageClass{
    constructor(page){
        this.page = page;    
    }

    //Pop up when navigating from store selection page to menu page
    async confirmSaleTypePopUp(){
        await this.page.getByRole('button', { name: 'OK', exact: true }).click();
    }

    //Select item from main menulist
    async selectMainItem(itemName){
        await this.page.getByText(`${itemName}`).click();
        return new ChoicesetOptionsPageClass(this.page);
    }

    async clickOnViewCart(){
      await this.page.getByRole('button',{name: 'View Cart'}).click();
    }
}