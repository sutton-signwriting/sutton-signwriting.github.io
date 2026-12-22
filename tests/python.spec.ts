import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { expectSignSvg } from './sign-svg';
import { expect, test } from '@playwright/test';
import { fsw, swu } from './sign';

test.use({ javaScriptEnabled: true });

for (const [name, version] of [['core', '1.1.3'], ['font', '1.0.1']]) {
  const id = name + '-py';
  const distribution = 'sutton-signwriting-' + name;
  test(`copy and verify the ${id} example for ASL SIGN`, async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/packages/');
    await page.getByRole('table').getByRole('link', { name: id }).click();
    await expect(page).toHaveURL('/packages/#' + id);
    const entry = page.locator(':target');
    await expect(entry).toContainText(`Tested with ${distribution} ${version}`, { timeout: 2000 });
    await expect(entry.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href',
      'https://github.com/sutton-signwriting/' + id);
    await expect(entry.getByRole('link', { name: /PyPI/ })).toHaveAttribute('href',
      'https://pypi.org/project/' + distribution + '/');
    const command = 'python -m pip install ' + distribution + ' typing-extensions';
    const blocks = entry.locator('pre code');
    await expect(blocks.first()).toHaveText(command);
    const example = await blocks.last().innerText();
    expect(example).toContain(fsw);
    for (const [label, expected] of [['command', command], ['example', example]]) {
      await entry.getByRole('button', { name: 'Copy ' + id + ' ' + label }).press('Enter');
      await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(expected);
    }

    const python = process.env.PYTHON_EXAMPLES;
    if (!python) return;
    const installed = execFileSync(python, ['-c',
      `from importlib.metadata import version; print(version('${distribution}'))`], { encoding: 'utf8' });
    expect(installed.trim()).toBe(version);
    if (name === 'font') {
      mkdirSync('.scratch', { recursive: true });
      const cwd = mkdtempSync('.scratch/font-py-');
      try {
        execFileSync(python, ['-c', example], { cwd, timeout: 10000 });
        await page.setContent(readFileSync(cwd + '/sign.svg', 'utf8'));
        await expectSignSvg(page);
      } finally {
        rmSync(cwd, { recursive: true });
      }
      return;
    }

    const output = execFileSync(python, ['-c', example], { encoding: 'utf8' });
    const [parsed, unicode, recovered] = output.trim().split('\n');
    expect(JSON.parse(parsed)).toEqual({
      sequence: ['S10011', 'S10019', 'S2ea04', 'S2ea48'],
      box: 'M', max: [523, 535],
      spatials: [
        { symbol: 'S10019', coord: [478, 475] },
        { symbol: 'S10011', coord: [502, 466] },
        { symbol: 'S2ea04', coord: [507, 502] },
        { symbol: 'S2ea48', coord: [485, 510] }
      ]
    });
    expect(unicode).toBe(swu);
    expect(recovered).toBe(fsw);
  });
}
