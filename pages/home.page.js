export class HomePage {
  constructor(page) {
    this.page = page;

    // Homepage locators
    this.signupLoginLink = page.getByRole('link', {
      name: 'Signup / Login',
    });

    // Cookie consent locator
    this.consentButton = page.getByRole('button', {
      name: 'Consent',
    });
  }
}