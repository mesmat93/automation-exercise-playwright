import 'dotenv/config';

import { test, expect } from '@playwright/test';

import { HomePage } from '../pages/home.page.js';
import { SignupPage } from '../pages/signup.page.js';

test('Test Case 2: Login User with correct email and password', async ({ page }) => {

  // 1. Initialize Page Objects
  const homePage = new HomePage(page);
  const signupPage = new SignupPage(page);

  // 2. Get login credentials from environment variables
  const testEmail = process.env.TEST_EMAIL;
  const testPassword = process.env.TEST_PASSWORD;

  // 3. Check that login credentials are available
  expect(testEmail, 'TEST_EMAIL environment variable is missing').toBeTruthy();
  expect(testPassword, 'TEST_PASSWORD environment variable is missing').toBeTruthy();

  // 4. Navigate to the Automation Exercise website
  await page.goto('https://automationexercise.com/');

  // 5. Verify that the homepage is visible successfully
  await expect(page).toHaveTitle(/Automation Exercise/);

  // 6. Accept cookie consent
  await homePage.consentButton.click();

  // 7. Click on Signup / Login
  await homePage.signupLoginLink.click();

  // 8. Verify that Login to your account is visible
  await expect(page.getByText('Login to your account')).toBeVisible();

  // 9. Enter email address
  await signupPage.loginEmailInput.fill(testEmail);

  // 10. Enter password
  await signupPage.loginPasswordInput.fill(testPassword);

  // 11. Click Login button
  await signupPage.loginButton.click();

  // 12. Verify that user is logged in
  await expect(page.getByText('Logged in as')).toBeVisible();

  // 13. Click Delete Account
  await page.getByRole('link', { name: 'Delete Account' }).click();

  // 14. Verify that account is deleted
  await expect(page.getByText('Account Deleted!')).toBeVisible();

  
});