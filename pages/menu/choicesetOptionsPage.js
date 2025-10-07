import { MainMenuPageClass } from "./mainMenuPage";

export class ChoicesetOptionsPageClass{
    constructor(page){
        this.page = page;
    }

    async selectCompositeVariety(variety){
        await this.page.getByRole('button', {name:`${variety}`}).click();
    }

    async increaseQuantity(){
        await this.page.getByRole('button',{name:'increase quantity', exact: true}).click();
    }

    async clickOnAddToCart(){
      await this.page.getByText('Add To Cart').click();
      return new MainMenuPageClass(this.page);
    }
}