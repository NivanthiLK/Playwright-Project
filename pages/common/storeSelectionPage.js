import { MainMenuPageClass } from '../menu/mainMenuPage';

export class StoreSelectionPageClass{
    constructor(page){
        this.page=page;
    }

    async selectStore(storeName){
        await this.page.getByText(`${storeName}`).click();
        await this.page.getByRole('button', {name: 'Continue'}).click();
        return new MainMenuPageClass(this.page);
    }
}