import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { expect, test } from '@playwright/test';
import { fsw } from './sign';

test.use({ javaScriptEnabled: true });

test('copy the Node.js rendering example and generate ASL SIGN', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/packages/');
  await page.getByRole('table').getByRole('link', { name: 'font-db' }).click();
  await expect(page).toHaveURL(/#font-db$/);
  const entry = page.locator(':target');
  const { version } = createRequire(import.meta.url)('@sutton-signwriting/font-db/package.json');
  await expect(entry).toContainText('Tested with @sutton-signwriting/font-db ' + version);
  await expect(entry.getByRole('link', { name: /tarball/i })).toHaveAttribute('href',
    'https://registry.npmjs.org/@sutton-signwriting/font-db/-/font-db-' + version + '.tgz');
  const blocks = entry.locator('pre code');
  const command = 'npm install @sutton-signwriting/font-db';
  await expect(blocks.first()).toHaveText(command);
  const example = await blocks.last().innerText();
  for (const [label, expected] of [['command', command], ['example', example]]) {
    await entry.getByRole('button', { name: 'Copy font-db ' + label }).press('Enter');
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toBe(expected);
  }

  mkdirSync('.scratch', { recursive: true });
  const cwd = mkdtempSync('.scratch/font-db-');
  try {
    writeFileSync(cwd + '/sign.mjs', example);
    execFileSync(process.execPath, ['sign.mjs'], { cwd, timeout: 10000 });
    await page.setContent(readFileSync(cwd + '/sign.svg', 'utf8'));
    await expect(page.locator('svg text')).toHaveText(fsw);
    await expect(page.locator('body > svg')).toHaveAttribute('viewBox', '478 466 45 69');
    await expect(page.locator('svg svg')).toHaveCount(4);
    for (const [x, y] of [[478, 475], [502, 466], [507, 502], [485, 510]]) {
      await expect(page.locator(`svg[x="${x}"][y="${y}"] path`).last()).toBeVisible();
    }
  } finally {
    rmSync(cwd, { recursive: true });
  }
});
