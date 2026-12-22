import { marked } from 'marked';
import { sign, swu } from '../lib/sign';
import intro from './intro.md?raw';
import actions from './actions.md?raw';

export function load() {
  return { sign, swu, intro: marked.parse(intro, { async: false }), actions: marked.parse(actions, { async: false }) };
}
