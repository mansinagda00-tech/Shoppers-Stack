import {Page, Locator} from "@playwright/test"
class AddressPage
{
    page : Page
    addresspg : Locator
    radioBtn1 : Locator
    proceed : Locator

constructor(page : Page)
{
 this.page = page   
 this.addresspg = page.locator('//*[@id="root"]/div[3]/nav/ol/li[3]/a')
 this.radioBtn1 = page.locator('input[id="189861"]')
 this.proceed = page.locator('//*[@id="root"]/div[4]/div[3]/button')
}
}
export default AddressPage 