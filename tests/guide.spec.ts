import { expect, test } from '@playwright/test';
import { convert } from '@sutton-signwriting/core';

test('decode the drawing and recover the approved SIGN without scripts', async ({ page }) => {
  await page.goto('/formal-signwriting/');
  await expect(page.getByRole('img', { name: /SIGN in American Sign Language/ })).toBeVisible();
  const approved = 'AS10011S10019S2ea04S2ea48M523x535S10019478x475S10011502x466S2ea04507x502S2ea48485x510';
  const input = await page.getByLabel('FSW input').innerText();
  const encoded = await page.getByLabel('SWU text').innerText();
  expect(input).toBe(approved);
  expect(encoded).toBe(convert.fsw2swu(input));
  expect(convert.swu2fsw(encoded)).toBe(approved);
  await expect(page.getByLabel('Recovered FSW')).toHaveText(approved);
});

test('navigate the guide and look up characters and references', async ({ page }) => {
  await page.goto('/formal-signwriting/');
  const links = page.getByRole('navigation', { name: 'Contents' }).getByRole('link');
  await expect(links).toHaveCount(6);
  for (const link of await links.all()) {
    await link.click();
    await expect(page.getByRole('heading', { name: await link.innerText() })).toBeInViewport();
  }
  for (const [name, values] of [
    ['FSW characters', ['A', 'M', '250', '749', 'S10000', 'S38b07']],
    ['SWU characters', ['U+1D800', 'U+1D803', 'U+1D80C', 'U+1D9FF', 'U+40001', 'U+4F428']]
  ] as const) {
    const table = page.getByRole('table', { name });
    for (const value of values) await expect(table.getByText(value, { exact: true })).toBeVisible();
  }
  const series = 'https://steveslevinski.me/publications/formal-signwriting/';
  const destinations = await page.getByRole('article').getByRole('link').evaluateAll(
    links => links.map(link => (link as HTMLAnchorElement).href)
  );
  expect(destinations).toEqual(expect.arrayContaining([
    'https://steveslevinski.me/alphabet/#key/hands/S100/S10019',
    'https://github.com/sutton-signwriting/formal-signwriting',
    'https://doi.org/10.5281/zenodo.20074767',
    series, ...['grammar-of-formal-signwriting', 'searching-signed-text', 'rendering-formal-signwriting',
      'sign-text-layout', 'styling-signs', 'fsw-and-swu/technical-notes'].map(path => series + path + '/')
  ]));
});
