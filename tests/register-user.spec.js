
import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';

import { HomePage } from '../pages/home.page.js';
import { SignupPage } from '../pages/signup.page.js';

test('Test Case 1: Register User', async ({ page }) => {

  // Generate a unique email address for every test run
  const testEmail = `mate.qa.test.${randomUUID()}@example.com`;

  // Initialize Page Objects
  const homePage = new HomePage(page);
  const signupPage = new SignupPage(page);

  // 1. Navigate to the Automation Exercise website
  await page.goto('https://automationexercise.com/');

  // 2. Verify that the homepage is visible successfully
  await expect(page).toHaveTitle(/Automation Exercise/);

  // 3. Handle the cookie consent window
  await homePage.consentButton.click();

  // 4. Click on Signup / Login
  await homePage.signupLoginLink.click();

  // 5. Verify that New User Signup is visible
  await expect(page.getByText('New User Signup!')).toBeVisible();

  // 6. Enter name
  await signupPage.signupNameInput.fill('Mate Test');

  // 7. Enter email address
  await signupPage.signupEmailInput.fill(testEmail);

  // 8. Click Signup button
  await signupPage.signupButton.click();

  // 9. Verify that ENTER ACCOUNT INFORMATION is visible
  await expect(page.getByText('ENTER ACCOUNT INFORMATION')).toBeVisible();

  // 10. Select title
  await signupPage.genderRadio.check();

  // 11. Enter password
  await signupPage.passwordInput.fill('TestPassword123!');

  // 12. Select date of birth
  await signupPage.daySelect.selectOption('10');
  await signupPage.monthSelect.selectOption('5');
  await signupPage.yearSelect.selectOption('1995');

  // 13. Select newsletter checkbox
  await signupPage.newsletterCheckbox.check();

  // 14. Select special offers checkbox
  await signupPage.specialOffersCheckbox.check();

  // 15. Enter first name
  await signupPage.firstNameInput.fill('Mate');

  // 16. Enter last name
  await signupPage.lastNameInput.fill('Test');

  // 17. Enter company
  await signupPage.companyInput.fill('QA Test Company');

  // 18. Enter address
  await signupPage.addressInput.fill('123 Test Street');

  // 19. Select country
  await signupPage.countrySelect.selectOption('United States');

  // 20. Enter state
  await signupPage.stateInput.fill('California');

  // 21. Enter city
  await signupPage.cityInput.fill('Los Angeles');

  // 22. Enter zipcode
  await signupPage.zipcodeInput.fill('90001');

  // 23. Enter mobile number
  await signupPage.mobileNumberInput.fill('1234567890');

  // 24. Click Create Account button
  await signupPage.createAccountButton.click();

  // 25. Verify that account was created successfully
  await expect(page.getByText('ACCOUNT CREATED!')).toBeVisible();

  // 26. Click Continue button
  await signupPage.continueButton.click();

  // 27. Verify that user is logged in
  await expect(page.getByText('Logged in as Mate Test')).toBeVisible();

  // 28. Click Delete Account button
  await signupPage.deleteAccountLink.click();

  // 29. Verify that account was deleted successfully
  await expect(page.getByText('ACCOUNT DELETED!')).toBeVisible();
});
