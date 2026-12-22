import { expect, type Locator, type Page } from '@playwright/test';

export async function copyPackageExample(entry: Locator, id: string, command: string) {
  const blocks = entry.locator('pre code');
  await expect(blocks.first()).toHaveText(command);
  const example = await blocks.last().innerText();
  for (const [label, expected] of [['command', command], ['example', example]]) {
    await entry.getByRole('button', { name: 'Copy ' + id + ' ' + label }).press('Enter');
    await expect.poll(() => entry.page().evaluate(() => navigator.clipboard.readText())).toBe(expected);
  }
  return example;
}

export async function openPackageEntry(page: Page, id: string, distribution: string, version: string) {
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/packages/');
  await page.getByRole('table').getByRole('link', { name: id }).click();
  await expect(page).toHaveURL('/packages/#' + id);
  const entry = page.locator(':target');
  await expect(entry).toContainText(`Tested with ${distribution} ${version}`);
  await expect(entry.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href',
    'https://github.com/sutton-signwriting/' + id);
  return entry;
}
