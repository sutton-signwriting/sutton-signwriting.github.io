import { expect, test } from '@playwright/test';
import { fsw } from './sign';

test('find writing and inspection tools without scripts', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Tools' }).press('Enter');
  await expect(page).toHaveURL('/tools/');
  for (const [name, href] of Object.entries({
    SignMaker: 'https://www.sutton-signwriting.io/signmaker/',
    'integration demo': 'https://www.sutton-signwriting.io/signmaker/demo.html',
    SignPuddle: 'https://signbank.org/sp20/',
    'Formal SignWriting Analyzer': 'https://steveslevinski.me/analyzer/#fsw/' + fsw,
    'Alphabet Viewer': 'https://steveslevinski.me/alphabet/#key/hands/S100/S10019',
    'Browse All Base Symbols': 'https://steveslevinski.me/alphabet/reference/'
  })) {
    await expect(page.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  }
  await page.getByRole('link', { name: 'Embed SignMaker' }).click();
  await expect(page).toHaveURL('/packages/#signmaker');
});
