import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { expect, test } from '@playwright/test';
import { fsw, swu } from './sign';

test('run the displayed SIGN example against the recorded Node.js release', async ({ page }) => {
  await page.goto('/packages/#core');
  const core = page.locator('#core');
  const { version } = createRequire(import.meta.url)('@sutton-signwriting/core/package.json');
  await expect(core).toContainText('Tested with @sutton-signwriting/core ' + version);
  await expect(core.getByRole('link', { name: /browser module/i })).toHaveAttribute('href',
    'https://cdn.jsdelivr.net/npm/@sutton-signwriting/core@' + version + '/core.mjs');
  const sample = await core.locator('pre code').last().innerText();
  const output = execFileSync(process.execPath, ['--input-type=module'], { input: sample, encoding: 'utf8' });
  expect(JSON.parse(output)).toEqual({
    symbols: [
      { symbol: 'S10019', coord: [478, 475] },
      { symbol: 'S10011', coord: [502, 466] },
      { symbol: 'S2ea04', coord: [507, 502] },
      { symbol: 'S2ea48', coord: [485, 510] }
    ],
    swu, recovered: fsw
  });
});

test.describe('copy core instructions', () => {
  test.use({ javaScriptEnabled: true });
  test('copy the command and example by keyboard', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/packages/#core');
    const blocks = page.locator('#core pre code');
    await expect(blocks.first()).toHaveText('npm install @sutton-signwriting/core');
    for (const [index, name] of ['Copy command', 'Copy example'].entries()) {
      await page.getByRole('button', { name }).press('Enter');
      await expect.poll(() => page.evaluate(() => navigator.clipboard.readText()))
        .toBe(await blocks.nth(index).textContent());
    }
  });
});
