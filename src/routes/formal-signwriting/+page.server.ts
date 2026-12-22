import { convert } from '@sutton-signwriting/core';
import { marked } from 'marked';
import { sign, swu } from '../../lib/sign';
import guide from './guide.md?raw';

export function load() {
  const [prefix, box] = sign.split(/(?=M)/);
  const text = guide
    .replace('{{sign}}', sign)
    .replace('{{prefix}}', prefix)
    .replace('{{box}}', box)
    .replace('{{swu}}', swu)
    .replace('{{recovered}}', convert.swu2fsw(swu));
  return { html: marked.parse(text, { async: false }) };
}
