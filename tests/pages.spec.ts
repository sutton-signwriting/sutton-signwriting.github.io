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

for (const javaScriptEnabled of [false, true]) {
  test.describe(javaScriptEnabled ? 'with scripts' : 'without scripts', () => {
    test.use({ javaScriptEnabled });

    test('keyboard readers can bypass repeated navigation', async ({ page }) => {
      await page.goto('/packages/');
      await page.keyboard.press('Tab');
      const skip = page.getByRole('link', { name: 'Skip to main content' });
      await expect(skip).toBeFocused();
      await expect(skip).toBeInViewport();
      await page.keyboard.press('Enter');
      await expect(page.getByRole('main')).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(page.getByRole('region', { name: 'Package comparison' })).toBeFocused();
    });
  });
}
