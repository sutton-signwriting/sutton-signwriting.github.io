import { expect, test } from '@playwright/test';
import { convert } from '@sutton-signwriting/core';
import { fsw as approved, swu } from './sign';

test('decode the drawing and recover the approved SIGN without scripts', async ({ page }) => {
  await page.goto('/formal-signwriting/');
  await expect(page.getByRole('img', { name: /SIGN in American Sign Language/ })).toBeVisible();
  const input = await page.getByLabel('FSW input').innerText();
  const encoded = await page.getByLabel('SWU text').innerText();
  expect(input).toBe(approved);
  expect(encoded).toBe(swu);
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
  const references = {
    'Technical Reference': series,
    'Formal SignWriting': series + 'formal-signwriting/',
    'signbox': series + 'the-shape-of-a-sign/',
    'S10019 in the Alphabet Viewer': 'https://steveslevinski.me/alphabet/#key/hands/S100/S10019',
    'FSW and SWU technical notes': series + 'fsw-and-swu/technical-notes/',
    'unicode8': 'https://github.com/sutton-signwriting/unicode8',
    'grammar of Formal SignWriting': series + 'grammar-of-formal-signwriting/',
    'search signed text': series + 'searching-signed-text/',
    'rendering paper': series + 'rendering-formal-signwriting/',
    'sign text layout': series + 'sign-text-layout/',
    'styling signs': series + 'styling-signs/',
    'Read the Formal SignWriting series': series,
    'Contribute on GitHub': 'https://github.com/sutton-signwriting/formal-signwriting',
    'cite the archived series on Zenodo': 'https://doi.org/10.5281/zenodo.20074767'
  };
  for (const [name, href] of Object.entries(references)) {
    await expect(page.getByRole('article').getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  }
});
