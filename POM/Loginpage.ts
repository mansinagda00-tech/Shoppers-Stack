import {Page, Locator} from "@playwright/test"
class LoginPage
{
    page : Page
    emailtf : Locator
    passwordtf : Locator
    loginbtn : Locator
    loginpg : Locator
    wlcpg : Locator
    clickloginbtn : Locator
    constructor(page : Page)
    {
        this.page = page
        this.emailtf = page.locator('input[id="Email"]')
        this.passwordtf = page.locator('input[id="Password"]')
        this.loginbtn = page.locator('//*[@id="Login"]/span[1]')
        this.loginpg = page.locator('//*[@id="vertical-tabpanel-0"]/div/div/section/article/form/h5/strong')
        this.wlcpg = page.locator('//h3[.="Welcome to ShoppersStack. Enjoy shopping with us."]')
        this.clickloginbtn = page.locator('button[id="loginBtn"]')
    }
}
export default LoginPage