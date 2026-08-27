import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../pages/registration.page';
    

let registrationPage: RegistrationPage;

test.beforeEach( async({ page }) =>{
    await page.goto(`/`)
    await page.getByRole(`button`, { name: `Sign Up` }).click();
    registrationPage = new RegistrationPage(page);
})



test.describe(`Positive registration`, () => {
    test(`Registration`, async({ page }) =>{
        await registrationPage.fillForm({
            name: process.env.TEST_USER_NAME!,
            lastName: process.env.TEST_USER_LAST_NAME!,
            email: process.env.TEST_USER_EMAIL!,
            password: process.env.TEST_USER_PASSWORD!,
            repeatPassword: process.env.TEST_USER_REPEAT_PASSWORD!,
        });
        await registrationPage.submit();
        await expect(page.locator(`h1`, { hasText: `Garage` })).toBeVisible();
    })

})

test.describe(`Negative registration`, () => {
    test(`Registration with empty input Name`, async({ page }) =>{
        const nameInput = registrationPage.nameInput;
        await nameInput.fill(``)
        await nameInput.blur();
        await expect(page.getByText('Name required')).toBeVisible();
        await expect(nameInput).toHaveCSS('border-color', 'rgb(220, 53, 69)');
    })

    test(`Registration with invalid name`, async({ page }) =>{
        const nameInput = registrationPage.nameInput;
        await nameInput.fill(process.env.TEST_USER_INVALID_NAME!)
        await registrationPage.lastNameInput.fill(process.env.TEST_USER_LAST_NAME!)
        await registrationPage.emailInput.fill(process.env.TEST_USER_INVALID_EMAIL!)
        await registrationPage.passwordInput.fill(process.env.TEST_USER_PASSWORD!)
        await registrationPage.repeatPasswordInput.fill(process.env.TEST_USER_REPEAT_PASSWORD!)
        await nameInput.blur();
        await expect(nameInput).toHaveCSS('border-color', 'rgb(220, 53, 69)');
        
    })

    test(`Registration with invalid email`, async({ page }) =>{
        const emailInput = registrationPage.emailInput;
        await emailInput.fill(process.env.TEST_USER_INVALID_EMAIL!);
        await emailInput.blur();
        await expect(page.getByText('Email is incorrect')).toBeVisible();
        await expect(emailInput).toHaveCSS('border-color', 'rgb(220, 53, 69)');
    })


    test(`Registration with existing user`, async({ page }) =>{
        await registrationPage.fillForm({
            name: process.env.TEST_USER_NAME!,
            lastName: process.env.TEST_USER_LAST_NAME!,
            email: process.env.TEST_USER_INVALID_EMAIL!,
            password: process.env.TEST_USER_PASSWORD!,
            repeatPassword: process.env.TEST_USER_INVALID_REPEAT_PASSWORD!,
        });
        await registrationPage.submit();
        const errorMessage = page.getByText('User already exists');
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toHaveCSS('background-color', 'rgb(248, 215, 218)');
    })

    test(`Registration with invalid password`, async({ page }) =>{
        const passwordInput = registrationPage.passwordInput;
        await passwordInput.fill(process.env.TEST_USER_PASSWORD!);
        const repeatPasswordInput = registrationPage.repeatPasswordInput;
        await repeatPasswordInput.fill(process.env.TEST_USER_INVALID_REPEAT_PASSWORD!);
        await repeatPasswordInput.blur();
        await expect(page.getByText('Passwords do not match')).toBeVisible();
        await expect(repeatPasswordInput).toHaveCSS('border-color', 'rgb(220, 53, 69)');
    })
})
