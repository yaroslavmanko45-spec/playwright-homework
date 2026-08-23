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
            name: `Yaroslav`,
            lastName: `Manko`,
            email: `aqa-registration+100@test.com`,
            password: `Test1234`,
            repeatPassword: `Test1234`,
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
        await nameInput.fill(`123646`)
        await registrationPage.lastNameInput.fill(`Manko`)
        await registrationPage.emailInput.fill(`aqa-registration+4@test.com`)
        await registrationPage.passwordInput.fill(`Test1234`)
        await registrationPage.repeatPasswordInput.fill(`Test1234`)
        await nameInput.blur();
        await expect(nameInput).toHaveCSS('border-color', 'rgb(220, 53, 69)');
        
    })

    test(`Registration with invalid email`, async({ page }) =>{
        const emailInput = registrationPage.emailInput;
        await emailInput.fill('q45rwertqerwtqwet');
        await emailInput.blur();
        await expect(page.getByText('Email is incorrect')).toBeVisible();
        await expect(emailInput).toHaveCSS('border-color', 'rgb(220, 53, 69)');
    })


    test(`Registration with existing user`, async({ page }) =>{
        await registrationPage.fillForm({
            name: `Yaroslav`,
            lastName: `Manko`,
            email: `aqa-registration+4@test.com`,
            password: `Test1234`,
            repeatPassword: `Test1234`,
        });
        await registrationPage.submit();
        const errorMessage = page.getByText('User already exists');
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toHaveCSS('background-color', 'rgb(248, 215, 218)');
    })

    test(`Registration with invalid password`, async({ page }) =>{
        const passwordInput = registrationPage.passwordInput;
        await passwordInput.fill(`Test1234`);
        const repeatPasswordInput = registrationPage.repeatPasswordInput;
        await repeatPasswordInput.fill(`Test1234666`);
        await repeatPasswordInput.blur();
        await expect(page.getByText('Passwords do not match')).toBeVisible();
        await expect(repeatPasswordInput).toHaveCSS('border-color', 'rgb(220, 53, 69)');
    })
})
