import { marked } from 'marked';
import { sign } from '../../lib/sign';
import { signMaker } from '../../lib/signmaker';
import tools from './tools.md?raw';

export function load() {
  const text = tools
    .replace('{{editor}}', signMaker.editor)
    .replace('{{demo}}', signMaker.demo)
    .replace('{{package}}', signMaker.package)
    .replace('{{sign}}', sign);
  return { html: marked.parse(text, { async: false }) };
}
