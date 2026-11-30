import {expect, test} from "@playwright/test"
import loginloc from "../POM/Loginpage.ts" //pom
import homeloc from "../POM/HomePage.ts"
import cartloc from "../POM/CartPage.ts"
import addressloc from "../POM/AddressPage.ts"
import paymentloc from "../POM/PaymentPage.ts"
import cancelloc from "../POM/cancelPage.ts"
import logindata from "../DDT/login.json"  //json file
import Homedata from "../DDT/shirt.json"

test("successful order", async ({page}) => {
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
      

     ////////page 5(Payment page)-----------------------------------------------------
     let Paymentobj = new paymentloc(page)
     
     //paymentPG
     await expect(Paymentobj.paymentpg).toHaveText('Payment Method')

     //radio btn
     await expect(Paymentobj.cod).toBeEnabled()
     await Paymentobj.cod.check()

     //Proceed
     await expect(Paymentobj.proceed).toBeEnabled()
     await Paymentobj.proceed.click()

     //acc setting -----------------------------
    //  let cancelobj = new cancelloc(page)

    //  await cancelobj.accSetting.click()
    //  await cancelobj.myorder.click()
    //  //await cancelobj.cancelbox.click()
    //  await cancelobj.cancelbtn1.click()
    //  await expect(cancelobj.yesbtn).toBeVisible()
    //  await expect(cancelobj.yesbtn).toBeEnabled()
    //  await cancelobj.yesbtn.click()

let cancelobj = new cancelloc(page)

await cancelobj.accSetting.click()
await cancelobj.myorder.click()

await expect(cancelobj.cancelbtn1).toBeVisible()
await cancelobj.cancelbtn1.click()

await expect(cancelobj.yesbtn).toBeVisible()
await cancelobj.yesbtn.click()

await page.screenshot({path : "screenshot/cancelorder.png"})
})



