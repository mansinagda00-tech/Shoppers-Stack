import {expect, test} from "@playwright/test"
import loginloc from "../POM/Loginpage.ts" //pom
import homeloc from "../POM/HomePage.ts"
import removecartloc from "../POM/RemoveCartPage.ts"
import logindata from "../DDT/login.json"  //json file
import Homedata from "../DDT/shirt.json"

test("remove the product from cart", async ({page}) => {
    let url = logindata.url
    let eml = logindata.email
    let pwd = logindata.password
    let product = Homedata.product

    let loginobj = new loginloc(page)
    await page.goto(url)
    //////// page 1(login page)--------------------------------------------------------------
    
    //wlc page
    await expect(loginobj.wlcpg).toHaveText('Welcome to ShoppersStack. Enjoy shopping with us.') //exact text

    //clicking on login button for login page
    await loginobj.clickloginbtn.click()

    //login page
    await expect(loginobj.loginpg).toContainText('Shopper') //partial text    

    //emailtf
    await expect(loginobj.emailtf).toBeEnabled()
    await loginobj.emailtf.fill(eml)

   //passwordtf
    await expect(loginobj.passwordtf).toBeEnabled()
    await loginobj.passwordtf.fill(pwd)

    //login btn
    await expect(loginobj.loginbtn).toBeEnabled()
    await loginobj.loginbtn.click()



    ///////page 2(home page)--------------------------------------------------------
    let Homeobj = new homeloc(page)
    
    //homepg
    await expect(Homeobj.homepg).toHaveText('Home')

    //searchbar
    await expect(Homeobj.searchbar).toBeEnabled()
    await Homeobj.searchbar.fill(product)

    //search btn
    //await expect(Homeobj.searchBtn).toBeEnabled()
    await Homeobj.searchBtn.click()

    //add to card
    await expect(Homeobj.shirt).toBeEnabled()
    await Homeobj.shirt.click()

    //add to card btn
    await expect(Homeobj.addToCardBtn).toBeEnabled()
    await Homeobj.addToCardBtn.click()

    //remove cart page
     let removecartobj =new removecartloc(page)

     await removecartobj.removebtn.click()
     await removecartobj.yesbtn.click()
    await page.screenshot({path : "screenshot/Removetocart.png"})
})
