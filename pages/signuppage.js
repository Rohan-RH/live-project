
import { expect } from '@playwright/test'

export class SignUpPage {
    constructor(page) {
        this.page = page
        this.signUpLink = page.locator('#signin2')
        this.username = page.locator('#sign-username')
        this.password = page.locator('#sign-password')
        this.submitButton = page.locator('#signInModal .btn-primary')
        this.closeButton = page.locator('#signInModal .btn-secondary')
        this.signUpModal = page.locator('#signInModal')
    }

    async navigateToApplication() {
        await this.page.goto('https://www.demoblaze.com')
    }

    async openSignUpDialog() {
        await this.signUpLink.click()
        await expect(this.signUpModal).toBeVisible()
    }

    async enterSignUpData(usernameValue, passwordValue) {
        await this.username.fill(usernameValue)
        await this.password.fill(passwordValue)
    }

    async submitSignUp() {
        const dialogPromise = this.page.waitForEvent('dialog')
        await this.submitButton.click()
        const dialog = await dialogPromise
        expect(dialog.message()).toContain('Sign up successful.')
        await dialog.accept()
    }

    async verifySuccessfulSignUp() {
        await expect(this.signUpModal).not.toBeVisible()
    }

    async closeSignUp() {
        await this.closeButton.click()
    }

    async verifySignUpClosed() {
        await expect(this.signUpModal).not.toBeVisible()
    }
}