import { expect, test } from '@playwright/test';
import { fsw, swu } from './sign';

test.use({ javaScriptEnabled: true });

test('switch spellings by keyboard and inspect SIGN in the selected encoding', async ({ page }) => {
  const fontSizes = () => page.evaluate(async () => {
    await document.fonts.ready;
    return performance.getEntriesByType('resource')
      .filter(entry => /\.(otf|ttf|woff2?)$/.test(entry.name))
      .map(entry => (entry as PerformanceResourceTiming).decodedBodySize);
  });
  await page.goto('/');
  const drawing = page.getByRole('img', { name: /SIGN in American Sign Language, two hands above circular movement arrows/ });
  const ascii = page.getByRole('button', { name: 'FSW', exact: true });
  const unicode = page.getByRole('button', { name: 'SWU', exact: true });
  await expect(unicode).toBeVisible();
  const inspect = page.getByRole('link', { name: 'Inspect this sign' });
  const edit = page.getByRole('link', { name: 'Edit this sign' });
  const editor = 'https://www.sutton-signwriting.io/signmaker/index.html#?fsw=' + fsw;
  const analyzer = 'https://steveslevinski.me/analyzer/#';
  await expect(inspect).toHaveAttribute('href', analyzer + 'fsw/' + fsw);
  await expect(edit).toHaveAttribute('href', editor);
  const original = await drawing.screenshot();
  await expect(ascii).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('code')).toHaveText(fsw);
  expect(await fontSizes()).toEqual([]);
  await ascii.press('Tab');
  await expect(unicode).toBeFocused();
  await expect(unicode).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Space');
  await expect(unicode).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('code')).toHaveText(swu);
  await expect(inspect).toHaveAttribute('href', analyzer + 'swu/' + encodeURIComponent(swu));
  await expect(edit).toHaveAttribute('href', editor);
  const fonts = await fontSizes();
  expect(fonts).toHaveLength(1);
  expect(fonts[0]).toBeGreaterThan(0);
  expect(fonts[0]).toBeLessThan(50_000);
  expect(await drawing.screenshot()).toEqual(original);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await ascii.press('Enter');
  await expect(page.getByRole('code')).toHaveText(fsw);
  await expect(inspect).toHaveAttribute('href', analyzer + 'fsw/' + fsw);
});

test('copy exactly the current spelling and hear the result', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  for (const [name, text] of [['FSW', fsw], ['SWU', swu]]) {
    await page.getByRole('button', { name, exact: true }).click();
    await page.getByRole('button', { name: 'Copy' }).press('Enter');
    await expect(page.getByRole('status')).toHaveText(`Copied ${name}.`);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(text);
  }
});

test('clipboard denial leaves the displayed spelling selected for manual copying', async ({ page, context }) => {
  await context.grantPermissions([]);
  await page.goto('/');
  await page.getByRole('button', { name: 'SWU', exact: true }).click();
  await page.getByRole('button', { name: 'Copy SWU' }).click();
  await expect(page.getByRole('status')).toContainText('Copy failed');
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(swu);
  await page.getByRole('button', { name: 'FSW', exact: true }).click();
  await expect(page.getByRole('status')).toBeEmpty();
});

for (const success of [true, false]) {
  test(`announce delayed clipboard ${success ? 'success' : 'failure'} for the original spelling`, async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      navigator.clipboard.writeText = () => new Promise<void>((resolve, reject) => {
        window.addEventListener('finish-copy', event => {
          if ((event as CustomEvent).detail) resolve();
          else reject(new DOMException('Denied', 'NotAllowedError'));
        }, { once: true });
      });
    });
    await page.getByRole('button', { name: 'Copy FSW' }).click();
    await page.getByRole('button', { name: 'SWU', exact: true }).click();
    await page.evaluate(detail => window.dispatchEvent(new CustomEvent('finish-copy', { detail })), success);
    await expect(page.getByRole('status')).toContainText(success ? 'Copied FSW' : 'Copy failed for FSW');
    expect(await page.evaluate(() => window.getSelection()?.toString())).toBe('');
  });
}
