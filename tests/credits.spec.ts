import { expect, test } from '@playwright/test';

test('open Credits and Support from the footer by keyboard without scripts', async ({ page }) => {
  await page.goto('/tools/');
  const footer = page.getByRole('contentinfo');
  const credits = footer.getByRole('link', { name: 'Credits and Support' });
  await expect(credits).toHaveAttribute('href', '/credits/');
  await credits.press('Enter');
  await expect(page.getByRole('heading', { level: 1, name: 'Credits and Support' })).toBeVisible();
  const destinations = {
    'SignWriting.org': 'https://www.signwriting.org/',
    'Sutton SignWriting Office': 'https://office.signwriting.org/',
    'Steve Slevinski': 'https://steveslevinski.me/',
    SignPuddle: 'https://signbank.org/sp20/'
  };
  await footer.scrollIntoViewIfNeeded();
  for (const [name, href] of Object.entries(destinations)) {
    const link = footer.getByRole('link', { name, exact: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', href);
    await expect(link).toBeInViewport({ ratio: 1 });
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('find contributors, resource notices and ways to participate without scripts', async ({ page }) => {
  await page.goto('/credits/');
  const main = page.getByRole('main');
  for (const name of ['Valerie Sutton', 'Adam Frost', 'Steve Slevinski', 'Amit Moryossef', 'Michael Cooper']) {
    await expect(main).toContainText(name);
  }
  const destinations = {
    'Formal SignWriting papers': 'https://github.com/sutton-signwriting/formal-signwriting/blob/main/LICENSE',
    'publisher’s reuse notice': 'https://www.signwriting.org/',
    'JavaScript core license': 'https://github.com/sutton-signwriting/core/blob/master/LICENSE',
    'Sutton SignWriting font license': 'https://github.com/Slevinski/signwriting_2010_fonts/blob/master/LICENSE.txt',
    'SignBank+ dataset notice': 'https://github.com/sign-language-processing/signbank-plus/blob/main/LICENSE',
    'Packages': '/packages/',
    'Tools': '/tools/',
    'Report a website correction': 'https://github.com/sutton-signwriting/sutton-signwriting.github.io/issues',
    'SignWriting.org': 'https://www.signwriting.org/',
    'Contact Steve Slevinski': 'https://steveslevinski.me/#contact',
    'Patreon': 'https://www.patreon.com/signwriting',
    'Support': 'https://steveslevinski.me/support/'
  };
  for (const [name, href] of Object.entries(destinations)) {
    const link = main.getByRole('link', { name, exact: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', href);
  }
  await expect(main.locator('form')).toHaveCount(0);
});
