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
    await expect(page.getByRole('main').getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  }
  await page.getByRole('link', { name: 'Embed SignMaker' }).click();
  await expect(page).toHaveURL('/packages/#signmaker');
});

test('identify maintainers and reach community projects by keyboard', async ({ page }) => {
  await page.goto('/tools/');
  await expect(page.getByRole('heading', { name: 'Community Software and Research' })).toBeVisible();
  await page.getByRole('link', { name: 'Browse All Base Symbols' }).focus();
  for (const [name, owner, href] of [
    ['SignWriting Annotator', 'sign-language-processing', 'https://github.com/sign-language-processing/signwriting-annotator'],
    ['SignWriting utilities', 'sign-language-processing', 'https://github.com/sign-language-processing/signwriting'],
    ['Tokenization for Complex Scripts', 'sign-language-processing', 'https://github.com/sign-language-processing/complex-tokenization'],
    ['SignWriting Evaluation', 'sign-language-processing', 'https://github.com/sign-language-processing/signwriting-evaluation'],
    ['SignWriting Fonts', 'sign-language-processing', 'https://github.com/sign-language-processing/signwriting-fonts'],
    ['ssw-ext', 'Michael Cooper', 'https://github.com/michael-n-cooper/ssw-ext'],
    ['ssw-ext demo', 'Michael Cooper', 'https://michael-n-cooper.github.io/ssw-ext/']
  ]) {
    const entry = page.getByRole('paragraph').filter({ hasText: owner });
    const link = entry.getByRole('link', { name, exact: true });
    await expect(link).toHaveAttribute('href', href);
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await expect(link).toBeInViewport();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
});
