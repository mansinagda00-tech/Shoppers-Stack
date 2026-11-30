import {Page, Locator} from "@playwright/test"
class UserPage
{
    page : Page
    firstname : Locator
    lastname : Locator
    gender : Locator
    phoneno : Locator
    email : Locator
    password :Locator
    confirmpwd : Locator
    loginpg : Locator
    createaccBTN :Locator
    signuppg : Locator
    agree : Locator
    regBtn : Locator

constructor(page : Page)
{
 this.page = page   
 this.firstname = page.locator('input[id="First Name"]')
 this.lastname = page.locator('input[id="Last Name"]')
 this.gender = page.locator('input[id="Female"]')
 this.phoneno = page.locator('input[id="Phone Number"]')
 this.email = page.locator('input[id="Email Address"]')
 this.password = page.locator('input[id="Password"]')
 this.confirmpwd = page.locator('input[id="Confirm Password"]')
this.loginpg = page.locator('//*[@id="vertical-tabpanel-0"]/div/div/section/article/form/h5/strong')
this.createaccBTN = page.locator('//*[@id="Create Account"]/span[1]')
this.signuppg = page.locator('//*[@id="root"]/section[2]/div/h1')
this.agree = page.locator('input[id="Terms and Conditions"]')
this.regBtn = page.locator('button[id="btnDisabled"]')
}
}
export default UserPage