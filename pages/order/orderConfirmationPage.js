import { OrderDetailsPageClass } from "./orderDetailsPage";

export class OrderConfirmationPageClass{
    constructor(page){
        this.page = page
    }

    async clickOnViewOrderDetailsButton(){
        await this.page.getByRole('button', {name:'View order details'}).click();
        return new OrderDetailsPageClass(this.page);
    }
}