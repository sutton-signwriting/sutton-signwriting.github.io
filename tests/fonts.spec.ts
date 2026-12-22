import { createRequire } from 'node:module';
import { expect, test } from '@playwright/test';
import { swu } from './sign';

test('compare SIGN without scripts or full font downloads', async ({ page }) => {
  const fonts: string[] = [];
  page.on('request', request => {
    if (request.resourceType() === 'font') fonts.push(new URL(request.url()).pathname);
  });
  await page.goto('/fonts/');
  for (const label of ['Line', 'Fill', 'Combined', 'OneD']) {
    await expect(page.getByRole('img', { name: new RegExp('^' + label) })).toBeVisible();
  }
  await expect(page.getByRole('img', { name: /^OneD/ })).toHaveText(swu);
  await page.evaluate(() => document.fonts.ready);
  expect(fonts).toEqual(['/sign.otf']);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('pre')].every(block => block.scrollWidth <= block.clientWidth)
  )).toBe(true);
  await page.getByRole('link', { name: 'font-ttf', exact: true }).click();
  await expect(page).toHaveURL('/packages/#font-ttf');
});

test.describe('web fonts', () => {
  test.use({ javaScriptEnabled: true });

  test('copy the CSS for the same three released downloads', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const requests: string[] = [];
    page.on('request', request => {
      if (request.url().includes('.ttf')) requests.push(request.url());
    });
    await page.goto('/fonts/');
    await page.getByRole('button', { name: 'Copy CSS' }).press('Enter');
    const css = await page.locator('pre code').innerText();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(css);
    const { version } = createRequire(import.meta.url)('@sutton-signwriting/font-ttf/package.json');
    await expect(page.getByRole('main')).toContainText('@sutton-signwriting/font-ttf ' + version);
    for (const name of ['OneD', 'Line', 'Fill']) {
      const url = `https://cdn.jsdelivr.net/npm/@sutton-signwriting/font-ttf@${version}/font/SuttonSignWriting${name}.ttf`;
      await expect(page.getByRole('link', { name: 'Download ' + name })).toHaveAttribute('href', url);
      expect(css).toContain(url);
    }
    expect(requests).toEqual([]);
  });
});
