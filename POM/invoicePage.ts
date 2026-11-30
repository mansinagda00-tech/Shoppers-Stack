import {Page, Locator} from "@playwright/test"
class InvoicePage
{
    page : Page
    accSetting : Locator
    myorder : Locator
    invoicebtn : Locator

constructor(page : Page)
{
 this.page = page   
 this.accSetting = page.locator('//*[@id="root"]/section[1]/article/div[3]/div[1]/button/span[1]/div')
 this.myorder = page.locator('//*[@id="account-menu"]/div[3]/ul/li[4]')
 this.invoicebtn = page.getByRole('button', {
    name: 'Invoice',
    exact: true
}).first()
}
}
export default InvoicePage