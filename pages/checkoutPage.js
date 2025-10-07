import { OrderConfirmationPageClass } from "./order/orderConfirmationPage";

export class CheckoutPageClass{

    constructor(page){
        this.page = page;
    }

    async enterFirstName(firstName){
        await this.page.getByRole('textbox', { name: 'Name', exact: true }).click();
        await this.page.getByRole('textbox', {name: 'Name', exact:true}).fill(`${firstName}`);
    }

    async enterFamilyName(familyName){
        await this.page.getByRole('textbox', {name: 'Family Name'}).click();
        await this.page.getByRole( 'textbox', {name: 'Family Name'}).fill(`${familyName}`);
    }

    async enterMobileNumber(mobileNo){
        await this.page.getByRole('textbox', {name: 'Mobile'}).click();
        await this.page.getByRole('textbox', {name: 'Mobile'}).fill(`${mobileNo}`);
    }

    async enterEmail(email){
        await this.page.getByRole('textbox', {name: 'Email'}).click();
        await this.page.getByRole('textbox', {name: 'Email'}).fill(`${email}`);
    }

    async clickGiftCardButton(){
          await this.page.getByRole('button', { name: 'Gift Card' }).getByRole('button').click();
    }

    async enterGiftCardDetails(giftCardNumber,promocode){
          await this.page.getByRole('textbox', { name: 'Gift Card Number' }).click();
          await this.page.getByRole('textbox', { name: 'Gift Card Number' }).fill(`${giftCardNumber}`);
          await this.page.getByRole('textbox', { name: 'PIN' }).click();
          await this.page.getByRole('textbox', { name: 'PIN' }).fill(`${promocode}`);
    }

    async clickApplyGiftCardButton(){
          await this.page.getByRole('button', { name: 'Apply', exact: true }).click();
    }

    async clickDismissButton(){
            await this.page.getByRole('button', { name: 'DISMISS' }).click();
    }

    async clickCreditCardButton(){
          await this.page.getByRole('button', { name: 'Credit Card Secure payment' }).getByRole('button').click();
    }

    async enterCreditCardNumber(cardNumber){
        const creditCardFrame = this.page.frameLocator('xpath=//div[@class=\'__PrivateStripeElement\']//iframe[contains(@name,\'__privateStripeFrame\')]');
        await creditCardFrame.locator('xpath=//div[@class=\'CardField-input-wrapper\']//input[@name=\'cardnumber\']').click();
        await creditCardFrame.locator('xpath=//div[@class=\'CardField-input-wrapper\']//input[@name=\'cardnumber\']').fill(`${cardNumber}`);
    }

    async enterExpiryDate(expiryDate){
        const creditCardFrame = this.page.frameLocator('xpath=//div[@class=\'__PrivateStripeElement\']//iframe[contains(@name,\'__privateStripeFrame\')]');
        await creditCardFrame.locator('xpath=//div[@class=\'CardField-input-wrapper\']//input[@name=\'exp-date\']').click();
        await creditCardFrame.locator('xpath=//div[@class=\'CardField-input-wrapper\']//input[@name=\'exp-date\']').fill(`${expiryDate}`);
    }

    async enterCVC(cvcNo){
        const creditCardFrame = this.page.frameLocator('xpath=//div[@class=\'__PrivateStripeElement\']//iframe[contains(@name,\'__privateStripeFrame\')]');
        await creditCardFrame.locator('xpath=//div[@class=\'CardField-input-wrapper\']//input[@name=\'cvc\']').click();
        await creditCardFrame.locator('xpath=//div[@class=\'CardField-input-wrapper\']//input[@name=\'cvc\']').fill(`${cvcNo}`);
    }

    async clickPlaceOrderButton(){
        await this.page.getByRole('button', {name: 'Place Order'}).click();
        await this.page.waitForTimeout(2000);
        return new OrderConfirmationPageClass(this.page);
    }
}