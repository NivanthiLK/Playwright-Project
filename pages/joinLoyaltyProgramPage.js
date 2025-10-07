import { CheckoutPageClass } from "./checkoutPage";

export class JoinLoyaltyProgramPageClass{
    constructor(page){
        this.page = page;
    }

    async checkoutContinueAsGuest(){
          await this.page.getByRole('button', { name: 'Continue as Guest' }).click();
          return new CheckoutPageClass(this.page);
    }
}