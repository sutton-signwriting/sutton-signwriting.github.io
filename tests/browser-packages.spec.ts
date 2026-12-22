import { createRequire } from 'node:module';
import { expect, test } from '@playwright/test';
import { fsw } from './sign';

test.use({ javaScriptEnabled: true });

for (const name of ['font-ttf', 'sgnw-components']) {
  test(`follow the comparison and copy the ${name} instructions`, async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const fonts: string[] = [];
    page.on('request', request => {
      if (request.url().includes('.ttf')) fonts.push(request.url());
    });
    await page.goto('/packages/');
    await page.getByRole('table').getByRole('link', { name }).click();
    await expect(page).toHaveURL('/packages/#' + name);
    const entry = page.locator(':target');
    const blocks = entry.locator('pre code');
    await expect(blocks.first()).toHaveText('npm install @sutton-signwriting/' + name);
    expect(await blocks.last().innerText()).toContain(fsw);
    for (const [index, label] of ['command', 'example'].entries()) {
      await entry.getByRole('button', { name: 'Copy ' + name + ' ' + label }).press('Enter');
      await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
        .toBe(await blocks.nth(index).innerText());
    }
    expect(fonts).toEqual([]);
  });

  test(`draw ASL SIGN with the displayed ${name} HTML`, async ({ page }) => {
    await page.goto('/packages/#' + name);
    const entry = page.locator(':target');
    const html = await entry.locator('pre code').last().innerText();
    const pkg = '@sutton-signwriting/' + name;
    const { version } = createRequire(import.meta.url)(pkg + '/package.json');
    await expect(entry).toContainText(`Tested with ${pkg} ${version}`);
    const module = await entry.getByRole('link', { name: 'Browser module' }).getAttribute('href');
    expect(module).toContain(`/${pkg}@${version}/`);
    expect(html).toContain(module);

    // Run in a clean document. The component requests 1.0.0 fonts, byte-identical to 1.6.0.
    await page.goto('about:blank');
    if (!process.env.LIVE_CDN) {
      await page.route('https://cdn.jsdelivr.net/npm/@sutton-signwriting/**', route => {
        const asset = new URL(route.request().url()).pathname.slice('/npm/'.length);
        return route.fulfill({
          path: 'node_modules/' + asset.replace(/@\d+\.\d+\.\d+\//, '/'),
          headers: { 'Access-Control-Allow-Origin': '*' }
        });
      });
    }
    await page.setContent(html);
    const svg = page.getByRole('img', { name: 'ASL SIGN' }).locator('svg');
    await expect(svg).toBeVisible({ timeout: 15000 });
    expect(await svg.locator('g').evaluateAll(groups => groups.map(group => [
      group.getAttribute('transform'),
      ...Array.from(group.querySelectorAll('text'), text => text.textContent?.codePointAt(0))
    ]))).toEqual([
      ['translate(478,475)', 0x10001a, 0xf001a],
      ['translate(502,466)', 0x100012, 0xf0012],
      ['translate(507,502)', 0x10b7c5, 0xfb7c5],
      ['translate(485,510)', 0x10b809, 0xfb809]
    ]);
    expect(await page.evaluate(() => Array.from(document.fonts)
      .filter(face => face.status === 'loaded').map(face => face.family).sort()))
      .toEqual(['SuttonSignWritingFill', 'SuttonSignWritingLine']);
  });
}
