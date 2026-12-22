import { execFileSync } from 'node:child_process';
import { expect, test } from '@playwright/test';
import { copyPackageExample } from './copy-package';
import { expectProcessedSign, fsw } from './sign';

test.use({ javaScriptEnabled: true });

test('copy and verify the core-php example for ASL SIGN', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/packages/');
  await page.getByRole('table').getByRole('link', { name: 'core-php' }).click();
  await expect(page).toHaveURL('/packages/#core-php');
  const entry = page.locator(':target');
  await expect(entry).toContainText('Tested with sutton-signwriting/core 1.0.1');
  await expect(entry.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href',
    'https://github.com/sutton-signwriting/core-php');
  await expect(entry.getByRole('link', { name: 'Packagist' })).toHaveAttribute('href',
    'https://packagist.org/packages/sutton-signwriting/core');
  const example = await copyPackageExample(entry, 'core-php', 'composer require sutton-signwriting/core');
  expect(example).toContain(fsw);

  const cwd = process.env.PHP_EXAMPLES;
  if (!cwd) return;
  const version = execFileSync('php', ['-r', String.raw`require 'vendor/autoload.php';
    echo Composer\InstalledVersions::getPrettyVersion('sutton-signwriting/core');`], { cwd, encoding: 'utf8' });
  expect(version).toBe('v1.0.1');
  const output = execFileSync('php', [], { cwd, input: example, encoding: 'utf8' });
  expectProcessedSign(output);
});
