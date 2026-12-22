import run from './run.md?raw';
import { sign } from '../../lib/sign';
import core from './core.md?raw';
import { marked } from 'marked';
import intro from './packages.md?raw';
import compatibility from './compatibility.md?raw';

export function load() {
  return {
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
