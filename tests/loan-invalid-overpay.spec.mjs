import {test, expect} from '@playwright/test';

test('loan calculator rejects non-numeric monthly overpayment', async ({page}) => {
  await page.goto('/loan-repayment-calculator.html');
  await page.locator('#lx').fill('abc');
  await expect(page.locator('#lo')).toContainText('valid monthly overpayment');
});
