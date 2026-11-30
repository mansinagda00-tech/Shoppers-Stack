import {expect, test} from "@playwright/test"
import loginloc from "../POM/Loginpage.ts" //pom
import homeloc from "../POM/HomePage.ts"
import cartloc from "../POM/CartPage.ts"
import addressloc from "../POM/AddressPage.ts"
import onlinePayloc from "../POM/OnlinePayment.ts"
import logindata from "../DDT/login.json"  //json file
import Homedata from "../DDT/shirt.json"
import bankdetailsdata from "../DDT/bankDetails.json"

test("successful order", async ({page}) => {
    let url = logindata.url
    let eml = logindata.email
    let pwd = logindata.password
    let product = Homedata.product
    let userid = bankdetailsdata.Username
    let pwd2 = bankdetailsdata.Password
    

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

    ////page 3(cart page)------------------------------------------------------
         let Cartobj = new cartloc(page)

    //cartpg
    await expect(Cartobj.cartpg).toHaveText('cart')

    //buy now
    await expect(Cartobj.buyBtn).toBeEnabled()
    await Cartobj.buyBtn.click()

    /////page 4(address page)----------------------------------------
      let Addressobj = new addressloc(page)

      //addressPG
      await expect(Addressobj.addresspg).toHaveText('Address')

      //radio btn
      await expect(Addressobj.radioBtn1).toBeEnabled()
      await Addressobj.radioBtn1.check()

      //Proceed
      await expect(Addressobj.proceed).toBeEnabled()
      await Addressobj.proceed.click()
      

     ////////page 5(Payment (online) page)-----------------------------------------------------
     let OnlinePayPgobj = new onlinePayloc(page)
     
     //paymentPG
     await expect(OnlinePayPgobj.paymentpg).toHaveText('Payment Method')

     //radio btn
     await expect(OnlinePayPgobj.netbanking).toBeEnabled()
     await OnlinePayPgobj.netbanking.click()

     //Proceed
     await OnlinePayPgobj.proceed.click()

     //selecting bank
     await expect(OnlinePayPgobj.selectbankradio).toBeVisible()
     await OnlinePayPgobj.selectbankradio.click()
    
     //submit btn
     await OnlinePayPgobj.submitbtn.click()

     //net banking login
     //await expect(OnlinePayPgobj.netBankingLogin).toHaveText('Net Banking Login') 

     await expect(OnlinePayPgobj.userid).toBeEnabled()
     await OnlinePayPgobj.userid.fill(userid)

     await expect(OnlinePayPgobj.password).toBeEnabled()
     await OnlinePayPgobj.password.fill(pwd2)
     await OnlinePayPgobj.submitbtn2.click()

     //await expect(OnlinePayPgobj.payAmtIframe).toBeEnabled()
     await page.waitForTimeout(2000)

for (let frame of page.frames()) {                             //Gets all frames one by one.
    let payNow = frame.getByRole('button', { name: 'Pay Now' }) //Searches for the Pay Now button in that frame.

    if (await payNow.count() > 0) {                             //Checks whether the Pay Now button is found.
        await payNow.click()                                  // If found, clicks the button.
        break                                           //Stops the loop after clicking.
    }
}

     await page.screenshot({path : "screenshot/orderusingnetbanking.png"})
})



