import { expect, test } from '@playwright/test';

test('compare packages by task and follow each recommendation without scripts', async ({ page }) => {
  await page.goto('/packages/');
  const table = page.getByRole('table', { name: /choose a package/i });
  await expect(table.getByRole('columnheader')).toHaveText(['Task', 'Browser', 'Node.js', 'Python', 'PHP']);
  const rows = [
    ['Process and convert', 'core', 'core', 'core-py', 'core-php'],
    ['Render images', 'font-ttf', 'font-db', 'font-py', '—'],
    ['Display web components', 'sgnw-components', '—', '—', '—'],
    ['Embed an editor', 'SignMaker', '—', '—', '—']
  ];
  for (const [task, ...packages] of rows) {
    const header = page.getByRole('rowheader', { name: task });
    await expect(header).toHaveAttribute('scope', 'row');
    await expect(table.getByRole('row').filter({ has: header }).getByRole('cell')).toHaveText(packages);
  }
  await expect(table.getByRole('link')).toHaveCount(9);
  const lastColumn = table.getByRole('link', { name: 'core-php' });
  await lastColumn.focus();
  await expect(lastColumn).toBeInViewport({ ratio: 1 });
  await expect(table.getByRole('rowheader').first()).toBeInViewport({ ratio: 1 });
  for (const link of await table.getByRole('link').all()) {
    const name = await link.innerText();
    const id = name.toLowerCase();
    await expect(link).toHaveAttribute('href', '#' + id);
    await page.goto('/packages/#' + id);
    await expect(page.locator(':target').getByRole('heading', { name, exact: true })).toBeInViewport();
    await expect(page.locator(':target').getByRole('link', { name: /documentation/i }))
      .toHaveAttribute('href', id === 'signmaker'
        ? 'https://github.com/sutton-signwriting/signmaker/blob/v1.2.1/README.md'
        : 'https://www.sutton-signwriting.io/' + id + '/');
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('pre')].every(block => block.scrollWidth <= block.clientWidth))).toBe(true);
});
