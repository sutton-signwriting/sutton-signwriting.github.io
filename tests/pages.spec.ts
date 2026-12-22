import { expect, test } from '@playwright/test';

test('each public page identifies its canonical address without scripts', async ({ page }) => {
  for (const path of ['/', '/formal-signwriting/', '/fonts/', '/packages/', '/tools/', '/credits/']) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
      'href', 'https://www.sutton-signwriting.io' + path
    );
  }
});
