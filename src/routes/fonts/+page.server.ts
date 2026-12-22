import { statSync } from 'node:fs';
import web from './web.md?raw';
import { signArtwork } from '../../lib/server/artwork';
import { swu } from '../../lib/sign';
import render from './render.md?raw';
import position from './position.md?raw';
import { marked } from 'marked';
import install from './install.md?raw';
import setup from './setup.md?raw';

export function load() {
  const fonts = ['OneD', 'Line', 'Fill'].map(name => {
    const file = `font/SuttonSignWriting${name}.ttf`;
    const bytes = statSync(`node_modules/@sutton-signwriting/font-ttf/${file}`).size;
    return {
      name,
      size: (bytes / 1_000_000).toFixed(2) + ' MB',
      url: `https://cdn.jsdelivr.net/npm/@sutton-signwriting/font-ttf@1.6.0/${file}`
    };
  });
  const css = fonts.map(({ name, url }) => `@font-face {
  font-family: "SuttonSignWriting${name}";
  src: url("${url}") format("truetype");
}`).join('\n\n');
  const { line, fill } = signArtwork();
  return {
    fonts,
    css,
    web: marked.parse(web, { async: false }),
    swu,
    line: `data:image/svg+xml,${encodeURIComponent(line)}`,
    fill: `data:image/svg+xml,${encodeURIComponent(fill)}`,
    render: marked.parse(render, { async: false }),
    position: marked.parse(position, { async: false }),
    install: marked.parse(install, { async: false }),
    setup: marked.parse(setup, { async: false })
  };
}
