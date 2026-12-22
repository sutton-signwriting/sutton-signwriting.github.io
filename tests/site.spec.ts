import { expect, test } from '@playwright/test';

test('read SIGN and follow its encoding without JavaScript', async ({ page }) => {
  const fonts: string[] = [];
  page.on('request', request => {
    if (request.resourceType() === 'font') fonts.push(request.url());
  });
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
  await expect(page.getByRole('link', { name: 'Write a sign' })).toHaveAttribute('href',
    'https://www.sutton-signwriting.io/signmaker/');
  await expect(page.getByRole('link', { name: 'Build with SignWriting' })).toHaveAttribute('href', '/packages/');
  expect(await fits()).toBe(true);

  const guide = page.getByRole('link', { name: 'Understand the encoding' });
  await guide.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: /How to read SIGN in American Sign Language/ })).toBeVisible();
  await expect(page.getByText(prefix, { exact: true })).toBeVisible();
  await expect(page.getByText(box, { exact: true })).toBeVisible();
  expect(await fits()).toBe(true);
  await page.evaluate(() => document.fonts.ready);
  await page.getByRole('link', { name: 'Home', exact: true }).click();
  await expect(sign).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  expect(fonts.map(url => new URL(url).pathname)).toEqual(['/sign.otf']);
});
