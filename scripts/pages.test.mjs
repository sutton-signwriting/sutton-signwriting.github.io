import { strict as assert } from 'node:assert';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { test } from 'node:test';

for (const project of [
  'core', 'font-db', 'font-ttf', 'sgnw-components', 'signmaker', 'core-php', 'core-py', 'font-py'
]) {
  test(`reject copied output under /${project}/`, t => {
    mkdirSync('.scratch', { recursive: true });
    const root = mkdtempSync('.scratch/pages-');
    t.after(() => rmSync(root, { recursive: true, force: true }));
    mkdirSync(`${root}/${project}/assets`, { recursive: true });
    writeFileSync(`${root}/${project}/assets/logo.svg`, '<svg/>');
    const result = spawnSync(process.execPath, ['scripts/check-pages.mjs', root], { encoding: 'utf8' });
    assert.equal(result.status, 1);
    assert.ok(result.stderr.includes(`/${project}/`), result.stderr);
  });
}
