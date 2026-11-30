import {Page, Locator , FrameLocator } from "@playwright/test"

class OnlinePaymentPage
{
    page : Page
    paymentpg : Locator
    netbanking : Locator
    proceed : Locator
    selectbankradio : Locator
    submitbtn : Locator
    userid : Locator
    password : Locator
    submitbtn2 : Locator
    selectbankpg : Locator
    netBankingLogin : Locator
    netbankingiframe : FrameLocator
    netbankingloginiframe : FrameLocator
    mainpaynowiframe : FrameLocator
    payAmtIframe : FrameLocator
    finalpaybtn : Locator
    
    //finalpaybtn2 : Locator

    constructor(page : Page)
    {
        this.page = page
        this.paymentpg = page.locator('//*[@id="root"]/div[3]/nav/ol/li[3]/a')
        this.netbanking = page.locator('//*[@id="root"]/section[2]/article/div/form/div[1]/div/label[1]/span[1]/input')
        this.proceed = page.locator('//*[@id="root"]/section[2]/article/div/form/div[3]/button')

        // First iframe
        this.netbankingiframe = page.frameLocator('//*[@id="root"]/section[2]/div[3]/iframe')
        this.selectbankpg = this.netbankingiframe.locator('//*[@id="root"]/div[2]/div[1]/b')
        this.selectbankradio = this.netbankingiframe.locator('//*[@id="root"]/div[2]/form/div[1]/div/label[1]/span[1]/input')
        this.submitbtn = this.netbankingiframe.locator('//*[@id="root"]/div[2]/form/div[2]/button')

        // Second iframe
        this.netbankingloginiframe = this.netbankingiframe.frameLocator('//*[@id="root"]/div[2]/div/iframe')
        this.netBankingLogin = this.netbankingloginiframe.locator('//*[@id="root"]/div[2]/div/div[1]/b')
        this.userid = this.netbankingloginiframe.locator('//*[@id="User ID"]')
        this.password = this.netbankingloginiframe.locator('//*[@id="Password"]')
        this.submitbtn2 = this.netbankingloginiframe.locator('button[id="Submit"]')

        //third iframe
        this.mainpaynowiframe = this.netbankingloginiframe.frameLocator('//*[@id="root"]/section/div[1]/iframe')
        this.payAmtIframe = this.mainpaynowiframe.frameLocator('//*[@id="root"]/section/article/iframe[1]')
        this.finalpaybtn = this.payAmtIframe.locator('//*[@id="root"]/div[2]/div[2]/div/button')

    }
}

export default OnlinePaymentPage






