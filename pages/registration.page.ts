import { Locator, Page } from '@playwright/test';

export class RegistrationPage {
  private readonly modal: Locator;
  readonly nameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly repeatPasswordInput: Locator;
  private readonly submitButton: Locator;

  constructor(private readonly page: Page) {
    this.modal = page.locator('.modal-content');
    this.nameInput = this.modal.locator('input[formcontrolname="name"]');
    this.lastNameInput = this.modal.locator('input[formcontrolname="lastName"]');
    this.emailInput = this.modal.locator('input[formcontrolname="email"]');
    this.passwordInput = this.modal.locator('input[formcontrolname="password"]');
    this.repeatPasswordInput = this.modal.locator('input[formcontrolname="repeatPassword"]');
    this.submitButton = this.modal.locator('.btn-primary');
  }

  async fillForm({
    name,
    lastName,
    email,
    password,
    repeatPassword,
  }: {
    name: string;
    lastName: string;
    email: string;
    password: string;
    repeatPassword: string;
  }): Promise<void> {
    await this.nameInput.fill(name);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.repeatPasswordInput.fill(repeatPassword);
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }
}
