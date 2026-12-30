import { test, expect } from '@playwright/test';

test('homepage should load successfully', async ({ page }) => {
  await page.goto('https://automationexercise.com/');

  await expect(page).toHaveTitle(/Automation Exercise/);
});

test('homepage should display the main heading', async ({ page }) => {
  await page.goto('https://automationexercise.com/');

  await expect(
    page.getByRole('heading', {
      name: 'Full-Fledged practice website for Automation Engineers'
    }).first()
  ).toBeVisible();
});