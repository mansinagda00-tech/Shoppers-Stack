import {expect, test} from "@playwright/test"
import loginloc from "../POM/Loginpage.ts" //pom
import userloc from "../POM/userRegister.ts"
import userdata from "../DDT/userRegister.json"

test("new user register", async ({page}) => {
    let url = userdata.url
    let firstname = userdata.firstname
    let lastname = userdata.lastname
    let phno = userdata.phoneno
    let email = userdata.email
    let pwd = userdata.password
    let cfmpwd = userdata.confrimpwd

    let userobj = new userloc(page)
    let loginobj = new loginloc(page)

    await page.goto(url)
    //////// page 1(login page)--------------------------------------------------------------
    
    //wlc page
    await expect(loginobj.wlcpg).toHaveText('Welcome to ShoppersStack. Enjoy shopping with us.') //exact text

    //clicking on login button for login page
    await loginobj.clickloginbtn.click()

    //login page
    await expect(loginobj.loginpg).toContainText('Shopper') //partial text 

    //cratea acc btn
    await userobj.createaccBTN.click()

    //sign up pg
    await expect(userobj.signuppg).toContainText('Create Your Profile')

    //firstname
    await userobj.firstname.fill(firstname)
    await userobj.lastname.fill(lastname)
    await userobj.gender.check()
    await userobj.phoneno.fill(phno)
    await userobj.email.fill(email)
    await userobj.password.fill(pwd)
    await userobj.confirmpwd.fill(cfmpwd)
    await userobj.agree.check()
    await userobj.regBtn.click()

        await page.screenshot({path : "screenshot/createACC.png"})


})

