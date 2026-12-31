import { test } from '@playwright/test'

import {signuppage}'..signuppage/pages'
import data from '../utils/signupcredential.json' with {type:'json'}

test('Sign Up -> Enter Data -> Click Sign Up', async ({ page }) => {
    const usernamevalue = `${data.validusername}${Date.now()}`
    const passwordvalue = data.validpassword
    const sp = new SignUpPage(page)

    await sp.navigateToApplication()
    await sp.openSignUpDialog()
    await sp.enterSignUpData(usernamevalue, passwordvalue)
    await sp.submitSignUp()
    await sp.verifySuccessfulSignUp()
})

test('Sign Up -> Enter Data -> Click Close', async ({ page }) => {
    const sp = new SignUpPage(page)

    await sp.navigateToApplication()
    await sp.openSignUpDialog()
    await sp.closeSignUp()
    await sp.verifySignUpClosed()
})
