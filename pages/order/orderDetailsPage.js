import { expect } from "@playwright/test";

export class OrderDetailsPageClass{
    constructor(page){
        this.page = page
    }

    async verifyOrderDetails(saleType,storeName,itemName){
        await expect(this.page.locator('#main-container')).toContainText(`${saleType}`);
        await expect(this.page.locator('#main-container')).toContainText(`${storeName}`.toUpperCase());
        await expect(this.page.locator('#main-container')).toContainText(`${itemName}`);
    }
}