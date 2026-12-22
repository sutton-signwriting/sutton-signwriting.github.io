import { expect, type Locator } from '@playwright/test';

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
