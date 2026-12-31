
import { expect } from "@playwright/test"

export class loginpage{
    constructor(page){
        this.page=page
        this.loginid=page.getByPlaceholder('username')
        this.password=page.getByPlaceholder('password')
        this.submitb=page.locator('//input[@type="submit"]')

    }
    async navigatetoapplication(){
        await this.page.goto('https://www.demoblaze.com')
    }

    async logindata(usernamevalue,passwordvalue){
        await this.loginid.fill(usernamevalue)
        await this.password.fill(passwordvalue)
        await this.submitb.click()
    }
    async verifyinventarypageassertion(){
        await expect(this.page).toHaveURL('https://www.demoblaze.com')
    }
    async invalidassertion(){
        await expect(this.page.locator('//h3[@role="alert"]')).toContainText('Username and password do not match')
    
    }
}
