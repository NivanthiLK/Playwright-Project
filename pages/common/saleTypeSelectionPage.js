import { StoreSelectionPageClass } from "./storeSelectionPage";

export class SaleTypeSelectionPageClass{
    constructor(page){
        this.page = page;
    }

    async selectPickupSaleType(){
        await this.page.getByText('Pick Up').click();
        return new StoreSelectionPageClass(this.page);
    }
}