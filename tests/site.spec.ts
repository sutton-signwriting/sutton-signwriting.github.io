import { expect, test } from '@playwright/test';
import { fsw } from './sign';

test('read SIGN and follow its encoding without JavaScript', async ({ page }) => {
  const fonts: string[] = [];
  page.on('request', request => {
    if (request.resourceType() === 'font') fonts.push(request.url());
  });
  const fontDownloads = () => page.evaluate(() =>
    performance.getEntriesByType('resource').filter(entry =>
      entry.name.endsWith('/sign.otf') && (entry as PerformanceResourceTiming).transferSize > 0
    ).length
  );
  const fits = () => page.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('pre')].every(block => block.scrollWidth <= block.clientWidth)
  );

  await page.goto('/');
  await expect(page.getByText('Technology and Software')).toBeVisible();
  const sign = page.getByRole('img', { name: /SIGN in American Sign Language/ });
  await expect(sign).toBeVisible();
  expect(await sign.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  const prefix = 'AS10011S10019S2ea04S2ea48';
  const box = 'M523x535S10019478x475S10011502x466S2ea04507x502S2ea48485x510';
  await expect(page.getByText(prefix + box, { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Inspect this sign' })).toHaveAttribute('href',
    'https://steveslevinski.me/analyzer/#fsw/' + prefix + box);
  expect(await fits()).toBe(true);

  expect(fonts).toEqual([]);
  const guide = page.getByRole('link', { name: 'Understand the encoding' });
  await guide.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: /How to read SIGN in American Sign Language/ })).toBeVisible();
  await expect(page.getByText(prefix, { exact: true })).toBeVisible();
  await expect(page.getByText(box, { exact: true })).toBeVisible();
  expect(await fits()).toBe(true);
  await page.evaluate(() => document.fonts.ready);
  expect(await fontDownloads()).toBe(1);
  await page.getByRole('link', { name: 'Home', exact: true }).click();
  await expect(sign).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  // Chromium can report a request event even when it reuses the cached subset.
  expect(await fontDownloads()).toBe(0);
  expect(new Set(fonts.map(url => new URL(url).pathname))).toEqual(new Set(['/sign.otf']));
});

test('follow SIGN from Home through the guide to core without scripts', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('code').selectText();
  expect(await page.evaluate(() => getSelection()?.toString())).toBe(fsw);
  await page.getByRole('link', { name: 'Understand the encoding' }).click();
  await page.getByRole('link', { name: /core example/i }).press('Enter');
  await expect(page).toHaveURL('/packages/#core');
  const core = page.locator(':target');
  await expect(core.getByRole('heading', { name: 'core', exact: true })).toBeInViewport();
  await expect(core).toContainText(fsw);
});

test('navigate the main pages by keyboard with visible focus', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  const pages = ['Formal SignWriting', 'Fonts', 'Packages', 'Tools'];
  for (const name of [...pages, 'Home']) {
    const current = nav.locator('[aria-current=page]');
    await current.focus();
    if (name === 'Home') {
      for (const _ of pages) await page.keyboard.press('Shift+Tab');
    } else {
      await page.keyboard.press('Tab');
    }
    const link = nav.getByRole('link', { name, exact: true });
    await expect(link).toBeInViewport({ ratio: 1 });
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(link).toHaveAttribute('aria-current', 'page');
    await expect(page.getByRole('banner').getByRole('link', { name: /Sutton SignWriting/ })).toBeVisible();
    await expect(page.locator('link[rel=icon]')).toHaveAttribute('href', '/favicon.svg');
  }
});

test('open the package comparison from Home', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Build with SignWriting' }).click();
  await expect(page.getByRole('table', { name: /choose a package/i })).toBeVisible();
});

test('write a sign opens the independently hosted SignMaker', async ({ page }) => {
  const signMaker = 'https://www.sutton-signwriting.io/signmaker/';
  await page.route(signMaker, route => route.fulfill({ contentType: 'text/html', body: '' }));
  await page.goto('/');
  await page.getByRole('link', { name: 'Write a sign' }).click();
  await expect(page).toHaveURL(signMaker);
});
