import { test, expect } from '@playwright/test';


test.beforeEach( async({ page }) =>{
    await page.goto(`/`)
    await page.getByRole(`button`, { name: `Sign Up` }).click();
})



test.describe(`Positive registration`, () => {
    test(`Registration`, async({ page }) =>{
        await page.locator(`.modal-content`).locator(`input[formcontrolname="name"]`).fill(`Yaroslav`)
        await page.locator(`.modal-content`).locator(`input[formcontrolname="lastName"]`).fill(`Manko`)
        await page.locator(`.modal-content`).locator(`input[formcontrolname="email"]`).fill(`aqa-registration+8@test.com`)
        await page.locator(`.modal-content`).locator(`input[formcontrolname="password"]`).fill(`Test1234`)
        await page.locator(`.modal-content`).locator(`input[formcontrolname="repeatPassword"]`).fill(`Test1234`)
        await page.locator(`.modal-content`).locator(`.btn-primary`).click();
        await expect(page.locator(`h1`, { hasText: `Garage` })).toBeVisible();
    })

})

test.describe(`Negative registration`, () => {
    test(`Registration with empty input Name`, async({ page }) =>{
        const nameInput = page.locator(`.modal-content`).locator(`input[formcontrolname="name"]`);
        await nameInput.fill(``)
        await nameInput.blur();
        await expect(page.getByText('Name required')).toBeVisible();
        await expect(nameInput).toHaveCSS('border-color', 'rgb(220, 53, 69)');
    })

    test(`Registration with invalid name`, async({ page }) =>{
        const nameInput = page.locator(`.modal-content`).locator(`input[formcontrolname="name"]`);
        await nameInput.fill(`123646`)
        await page.locator(`.modal-content`).locator(`input[formcontrolname="lastName"]`).fill(`Manko`)
        await page.locator(`.modal-content`).locator(`input[formcontrolname="email"]`).fill(`aqa-registration+4@test.com`)
        await page.locator(`.modal-content`).locator(`input[formcontrolname="password"]`).fill(`Test1234`)
        await page.locator(`.modal-content`).locator(`input[formcontrolname="repeatPassword"]`).fill(`Test1234`)
        await nameInput.blur();
        await expect(nameInput).toHaveCSS('border-color', 'rgb(220, 53, 69)');
        
    })

    test(`Registration with invalid email`, async({ page }) =>{
        const emailInput = page.getByLabel('Email');
        await emailInput.fill('q45rwertqerwtqwet');
        await emailInput.blur();
        await expect(page.getByText('Email is incorrect')).toBeVisible();
        await expect(emailInput).toHaveCSS('border-color', 'rgb(220, 53, 69)');
    })


    test(`Registration with existing user`, async({ page }) =>{
        await page.locator(`.modal-content`).locator(`input[formcontrolname="name"]`).fill(`Yaroslav`)
        await page.locator(`.modal-content`).locator(`input[formcontrolname="lastName"]`).fill(`Manko`)
        await page.locator(`.modal-content`).locator(`input[formcontrolname="email"]`).fill(`aqa-registration+4@test.com`)
        await page.locator(`.modal-content`).locator(`input[formcontrolname="password"]`).fill(`Test1234`)
        await page.locator(`.modal-content`).locator(`input[formcontrolname="repeatPassword"]`).fill(`Test1234`)
        await page.locator(`.modal-content`).locator(`.btn-primary`).click();
        const errorMessage = page.getByText('User already exists');
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toHaveCSS('background-color', 'rgb(248, 215, 218)');
    })

    test(`Registration with invalid password`, async({ page }) =>{
        const passwordInput = page.locator(`.modal-content`).locator(`input[formcontrolname="password"]`);
        await passwordInput.fill(`Test1234`);
        const repeatPasswordInput = page.locator(`.modal-content`).locator(`input[formcontrolname="repeatPassword"]`);
        await repeatPasswordInput.fill(`Test1234666`);
        await repeatPasswordInput.blur();
        await expect(page.getByText('Passwords do not match')).toBeVisible();
        await expect(repeatPasswordInput).toHaveCSS('border-color', 'rgb(220, 53, 69)');
    })
})
