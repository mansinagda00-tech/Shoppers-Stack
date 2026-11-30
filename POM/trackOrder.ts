import {Page, Locator} from "@playwright/test"
class TrackPage
{
    page : Page
    accSetting : Locator
    myorder : Locator
    trackbtn : Locator

constructor(page : Page)
{
 this.page = page   
 this.accSetting = page.locator('//*[@id="root"]/section[1]/article/div[3]/div[1]/button/span[1]/div')
 this.myorder = page.locator('//*[@id="account-menu"]/div[3]/ul/li[4]')
 this.trackbtn = page.getByRole('button', {
    name: 'Track Order',
    exact: true
}).first()
}
}
export default TrackPage