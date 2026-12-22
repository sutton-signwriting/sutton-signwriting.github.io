import { createRequire } from 'node:module';
import { expect, test } from '@playwright/test';
import { copyPackageExample, openPackageEntry } from './copy-package';
import { fsw } from './sign';

test.use({ javaScriptEnabled: true });

test('copy the SignMaker integration and save ASL SIGN from the released editor', async ({ page }) => {
  const { version } = createRequire(import.meta.url)('@sutton-signwriting/signmaker/package.json');
  const entry = await openPackageEntry(page, 'signmaker', '@sutton-signwriting/signmaker', version);
  for (const [name, href] of Object.entries({
    'SignMaker documentation': `https://github.com/sutton-signwriting/signmaker/blob/v${version}/README.md`,
    'Open SignMaker': 'https://www.sutton-signwriting.io/signmaker/',
    'Integration demo': 'https://www.sutton-signwriting.io/signmaker/demo.html',
    'npm registry': 'https://www.npmjs.com/package/@sutton-signwriting/signmaker',
    'npm tarball': `https://registry.npmjs.org/@sutton-signwriting/signmaker/-/signmaker-${version}.tgz`
  })) {
    await expect(entry.getByRole('link', { name })).toHaveAttribute('href', href);
  }
  const body = await copyPackageExample(entry, 'SignMaker', 'npm install @sutton-signwriting/signmaker');
  expect(body).toContain(fsw);

  await page.route('/example.html', route => route.fulfill({ contentType: 'text/html', body }));
  await page.route('/signmaker/**', route => route.fulfill({
    path: 'node_modules/@sutton-signwriting' + new URL(route.request().url()).pathname
  }));
  await page.route('https://unpkg.com/@sutton-signwriting/font-ttf@1.0.0/font/*', route =>
    route.fulfill({
      path: 'node_modules/@sutton-signwriting/font-ttf/font/' + new URL(route.request().url()).pathname.split('/').pop(),
      headers: { 'Access-Control-Allow-Origin': '*' }
    }));
  await page.goto('/example.html');
  await page.frameLocator('iframe').getByText('Save', { exact: true }).click();
  await expect(page.getByRole('status')).toHaveText(fsw);
});
