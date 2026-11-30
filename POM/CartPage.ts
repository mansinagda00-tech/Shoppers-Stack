import {Page, Locator} from "@playwright/test"
class CartPage
{
    page : Page
    cartpg : Locator
    buyBtn : Locator

constructor(page : Page)
{
 this.page = page   
 this.cartpg = page.locator('//*[@id="root"]/div[3]/nav/ol/li[3]/a')
 this.buyBtn = page.locator('button[id="buynow_fl"]')
}
}
export default CartPage