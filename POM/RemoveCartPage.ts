import {Page, Locator} from "@playwright/test"
class RemoveCartPage
{
    page : Page
    cartpg : Locator
    removebtn : Locator
    yesbtn : Locator
constructor(page : Page)
{
 this.page = page   
 this.cartpg = page.locator('//*[@id="root"]/div[3]/nav/ol/li[3]/a')
 this.removebtn = page.locator('//*[@id="root"]/section[2]/article/div[1]/div[1]/div/div[2]/div[3]/button')
 this.yesbtn = page.locator('body > div.MuiModal-root.MuiDialog-root.css-126xj0f > div.MuiDialog-container.MuiDialog-scrollPaper.css-ekeie0 > div > div.MuiDialogActions-root.MuiDialogActions-spacing.css-j84qyi > button.MuiButtonBase-root.MuiButton-root.MuiButton-text.MuiButton-textError.MuiButton-sizeMedium.MuiButton-textSizeMedium.css-1ap6el4')
}
}
export default RemoveCartPage