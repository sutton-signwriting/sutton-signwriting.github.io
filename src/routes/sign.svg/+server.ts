import { convert, fsw } from '@sutton-signwriting/core';
import opentype from 'opentype.js';
import { sign } from '../../lib/sign';

export const prerender = true;

export function GET() {
  const { spatials } = fsw.parse.sign(sign);
  if (!spatials?.length) throw new Error('SIGN needs positioned symbols');

  // font-ttf maps the same symbol ID into two planes at 30px per em.
  const layers = [
    { name: 'Fill', offset: 0x100000, color: 'white' },
    { name: 'Line', offset: 0xf0000, color: '#122e32' }
  ].map(layer => ({
    ...layer,
    font: opentype.loadSync(
      `node_modules/@sutton-signwriting/font-ttf/font/SuttonSignWriting${layer.name}.ttf`
    )
  }));

  const bounds = new opentype.BoundingBox();
  const paths = spatials.flatMap(({ symbol, coord }) =>
    layers.map(({ font, offset, color }) => {
      const glyph = font.charToGlyph(String.fromCodePoint(offset + convert.key2id(symbol)));
      if (!glyph.index) throw new Error(`Missing glyph for ${symbol}`);
      const path = glyph.getPath(coord[0], coord[1], 30);
      path.fill = color;
      if (path.commands.length) {
        const { x1, y1, x2, y2 } = path.getBoundingBox();
        bounds.addPoint(x1, y1);
        bounds.addPoint(x2, y2);
      }
      return path.toSVG(2);
    })
  );

  const { x1, y1, x2, y2 } = bounds;
  const viewBox = [x1 - 1, y1 - 1, x2 - x1 + 2, y2 - y1 + 2].join(' ');
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${paths.join('')}</svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } }
  );
}
