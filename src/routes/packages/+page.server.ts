import { signMaker } from '../../lib/signmaker';
import editor from './signmaker.md?raw';
import phpCore from './core-php.md?raw';
import pythonFont from './font-py.md?raw';
import pythonCore from './core-py.md?raw';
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
  SignMaker: {
    advice: marked.parse(editor, { async: false }),
    version: signMaker.version,
    example: `<!doctype html>
<meta charset="utf-8">
<title>Edit ASL SIGN</title>
<iframe id="editor" title="SignMaker" style="width:100%;height:600px;border:0"
  src="./signmaker/index.html#?fsw=${sign}"></iframe>
<p>Saved FSW: <output id="saved"></output></p>
<script>
  const editor = document.getElementById('editor');
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== editor.contentWindow) return;
    if (event.data?.signmaker === 'save') {
      document.getElementById('saved').textContent = event.data.fsw;
    }
  });
</script>`
  },
  'core-php': {
    advice: marked.parse(phpCore, { async: false }),
    version: '1.0.1',
    example: String.raw`<?php
require __DIR__ . '/vendor/autoload.php';

use function Sgnw\Core\Fsw\fsw_parse_sign;
use function Sgnw\Core\Convert\fsw_to_swu;
use function Sgnw\Core\Convert\swu_to_fsw;

$sign = '${sign}';
echo json_encode(fsw_parse_sign($sign)), PHP_EOL;
$swu = fsw_to_swu($sign);
echo $swu, PHP_EOL;
echo swu_to_fsw($swu), PHP_EOL;`
  },
  'core-py': {
    advice: marked.parse(pythonCore, { async: false }),
    version: '1.1.3',
    example: `import json
from sutton_signwriting_core import fsw_parse_sign, fsw_to_swu, swu_to_fsw

sign = "${sign}"
print(json.dumps(fsw_parse_sign(sign)))
swu = fsw_to_swu(sign)
print(swu)
recovered = swu_to_fsw(swu)
print(recovered)
assert recovered == sign`
  },
  'font-py': {
    advice: marked.parse(pythonFont, { async: false }),
    version: '1.0.1',
    example: `from pathlib import Path
from sutton_signwriting_font import fsw_sign_svg

sign = "${sign}"
svg = fsw_sign_svg(sign)
Path("sign.svg").write_text(svg, encoding="utf-8")`
  },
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
