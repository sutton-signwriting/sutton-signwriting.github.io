import { ttf, components, type Package } from './catalog';
import database from './font-db.md?raw';
import graphics from './font-ttf.md?raw';
import elements from './sgnw-components.md?raw';
import run from './run.md?raw';
import { sign } from '../../lib/sign';
import core from './core.md?raw';
import { marked } from 'marked';
import intro from './packages.md?raw';
import compatibility from './compatibility.md?raw';

export function load() {
  return {
    examples,
    core: marked.parse(core, { async: false }),
    run: marked.parse(run, { async: false }),
    example: `import { fsw, convert } from '@sutton-signwriting/core';

const sign = '${sign}';
const symbols = fsw.parse.sign(sign).spatials;
const swu = convert.fsw2swu(sign);
const recovered = convert.swu2fsw(swu);

console.log(JSON.stringify({ symbols, swu, recovered }, null, 2));`,
    intro: marked.parse(intro, { async: false }),
    compatibility: marked.parse(compatibility, { async: false })
  };
}

type PackageExample = { advice: string; version: string; example: string };
const examples: Partial<Record<Package, PackageExample>> = {
  'font-ttf': {
    advice: marked.parse(graphics, { async: false }),
    version: '1.6.0',
    example: `<!doctype html>
<meta charset="utf-8">
<title>ASL SIGN</title>
<div id="sign" role="img" aria-label="ASL SIGN"></div>
<script type="module">
  import { font, fsw } from '${ttf}index.mjs';

  const sign = '${sign}';
  font.cssAppend('${ttf}font/');
  font.cssLoaded(() => {
    document.getElementById('sign').innerHTML = fsw.signSvg(sign);
  });
</script>`
  },
  'font-db': {
    advice: marked.parse(database, { async: false }),
    version: '2.2.0',
    example: `import { writeFile } from 'node:fs/promises';
import fontDb from '@sutton-signwriting/font-db';

const sign = '${sign}';
const svg = await fontDb.fsw.signSvg(sign);
await writeFile('sign.svg', svg);`
  },
  'sgnw-components': {
    advice: marked.parse(elements, { async: false }),
    version: '1.2.0',
    example: `<!doctype html>
<meta charset="utf-8">
<title>ASL SIGN</title>
<script type="module"
  src="${components}"></script>
<fsw-sign role="img" aria-label="ASL SIGN"
  sign="${sign}"></fsw-sign>`
  }
};
