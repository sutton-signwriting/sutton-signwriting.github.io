import { marked } from 'marked';
import credits from './credits.md?raw';

export function load() {
  return { html: marked.parse(credits, { async: false }) };
}
