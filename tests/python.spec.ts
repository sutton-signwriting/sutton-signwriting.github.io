import { copyPackageExample, openPackageEntry } from './copy-package';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { expectSignSvg } from './sign-svg';
import { expect, test } from '@playwright/test';
import { expectProcessedSign, fsw } from './sign';

test.use({ javaScriptEnabled: true });

for (const [name, version] of [['core', '1.1.3'], ['font', '1.0.1']]) {
  const id = name + '-py';
  const distribution = 'sutton-signwriting-' + name;
  test(`copy and verify the ${id} example for ASL SIGN`, async ({ page }) => {
    const entry = await openPackageEntry(page, id, distribution, version);
    await expect(entry.getByRole('link', { name: /PyPI/ })).toHaveAttribute('href',
      'https://pypi.org/project/' + distribution + '/');
    const command = 'python -m pip install ' + distribution + ' typing-extensions';
    const example = await copyPackageExample(entry, id, command);
    expect(example).toContain(fsw);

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
    expectProcessedSign(output);
  });
}
