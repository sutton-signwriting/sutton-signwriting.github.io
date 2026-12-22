import { expect, type Page } from '@playwright/test';
import { fsw } from './sign';

export async function expectSignSvg(page: Page) {
  await expect(page.locator('svg text')).toHaveText(fsw);
  await expect(page.locator('body > svg')).toHaveAttribute('viewBox', '478 466 45 69');
  await expect(page.locator('svg svg')).toHaveCount(4);
  for (const [x, y] of [[478, 475], [502, 466], [507, 502], [485, 510]]) {
    await expect(page.locator(`svg[x="${x}"][y="${y}"] path`).last()).toBeVisible();
  }
}
