import {Page, Locator} from "@playwright/test"
class PaymentPage
{
    page : Page
    paymentpg : Locator
    cod : Locator
    proceed : Locator

constructor(page : Page)
{
 this.page = page   
 this.paymentpg = page.locator('//*[@id="root"]/div[3]/nav/ol/li[3]/a')
 this.cod = page.locator('//*[@id="root"]/section[2]/article/div/form/div[1]/div/label[2]/span[1]/input')
 this.proceed = page.locator('//*[@id="root"]/section[2]/article/div/form/div[3]/button')
}
}
export default PaymentPage