import opentype from 'opentype.js';
import { swu } from '../../lib/sign';
import license from './OFL.txt?raw';

export const prerender = true;

export function GET() {
  const source = opentype.loadSync('node_modules/@sutton-signwriting/font-ttf/font/SuttonSignWritingOneD.ttf');
  const glyphs = Array.from(new Set(swu), character => {
    const glyph = source.charToGlyph(character);
    if (!glyph.index) throw new Error(`Missing SWU glyph for ${character}`);
    return glyph;
  });
  const subset = new opentype.Font({
    familyName: 'ASL Sign Example',
    styleName: 'Regular',
    unitsPerEm: source.unitsPerEm,
    ascender: source.ascender,
    descender: source.descender,
    copyright: source.names.copyright.en,
    license,
    glyphs: [source.glyphs.get(0), ...glyphs]
  });
  return new Response(subset.toArrayBuffer(), { headers: { 'Content-Type': 'font/otf' } });
}
