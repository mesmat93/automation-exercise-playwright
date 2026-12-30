import { expect } from '@playwright/test';

export class HomePage {
  constructor(page) {
    this.page = page;

    this.signupLoginLink = page.getByRole('link', {
      name: 'Signup / Login',
    });

    this.consentButton = page.getByRole('button', {
      name: 'Consent',
    });
  }

  async navigate() {
    await this.page.goto('https://automationexercise.com/');
    await expect(this.page).toHaveTitle(/Automation Exercise/);
  }

  async acceptCookies() {
    await this.consentButton.click();
  }

  async openSignupLogin() {
    await this.signupLoginLink.click();
  }
}