import { CheckoutPageClass } from "../checkoutPage";
import { JoinLoyaltyProgramPageClass } from "../joinLoyaltyProgramPage";

export class CartPageClass{

    constructor(page){
        this.page = page;
    }

    async clickOnCheckout(orderType){
      await this.page.getByRole('button', {name: 'Checkout'}).click();
      if(orderType=='Guest'){
      return new JoinLoyaltyProgramPageClass(this.page);
      }
      else{
      return new CheckoutPageClass(this.page);
      }
    }
}