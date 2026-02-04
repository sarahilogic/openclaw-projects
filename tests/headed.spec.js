const { test, expect } = require('@playwright/test');

test('headed demo (visible browser)', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example Domain/);
  // keep it open briefly so you can see it
  await page.waitForTimeout(3000);
});
