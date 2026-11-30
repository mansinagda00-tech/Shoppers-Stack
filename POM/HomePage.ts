import {Page, Locator} from "@playwright/test"
class HomePage
{
    page : Page
    homepg : Locator
    searchbar : Locator
    searchBtn : Locator
    shirt : Locator
    addToCardBtn : Locator

constructor(page : Page)
{
  this.page = page
  this.homepg = page.locator('//*[@id="root"]/div[3]/nav/ol/li/a')
  this.searchbar = page.locator('input[id="search"]')
  this.searchBtn = page.locator('svg[id="searchBtn"]')
  this.shirt = page.locator('//*[@id="root"]/div[4]/div/div/div/div[1]/div[3]/div[2]/button')
  this.addToCardBtn = page.locator('//*[@id="cartIcon"]')
}                           
}
export default HomePage