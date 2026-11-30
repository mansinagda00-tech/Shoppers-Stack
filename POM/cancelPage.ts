import {Page, Locator} from "@playwright/test"
class CancelPage
{
    page : Page
    accSetting : Locator
    myorder : Locator
    cancelbox : Locator
    cancelbtn1 : Locator
    yesbtn : Locator

constructor(page : Page)
{
 this.page = page   
 this.accSetting = page.locator('//*[@id="root"]/section[1]/article/div[3]/div[1]/button/span[1]/div')
 this.myorder = page.locator('//*[@id="account-menu"]/div[3]/ul/li[4]')
 //this.cancelbtn1 = page.locator('//*[@id="panel2a-header"]/div/div/div/div[5]/div/button/text()').first()
 this.cancelbtn1 = page.getByRole('button', {
    name: 'Cancel Order',
    exact: true
}).first()
// this.cancelbtn1 = page.getByRole('button', { name: 'Cancel Order' }).first();
 this.cancelbox = page.locator('//*[@id="root"]/div[4]/div[2]')
 this.yesbtn = page.locator('body > div.MuiModal-root.MuiDialog-root.css-126xj0f > div.MuiDialog-container.MuiDialog-scrollPaper.css-ekeie0 > div > div.MuiDialogActions-root.MuiDialogActions-spacing.css-j84qyi > button.MuiButtonBase-root.MuiButton-root.MuiButton-text.MuiButton-textError.MuiButton-sizeMedium.MuiButton-textSizeMedium.css-1ap6el4')
}
}
export default CancelPage