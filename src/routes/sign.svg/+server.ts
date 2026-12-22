import { signArtwork } from '../../lib/server/artwork';

export const prerender = true;

export function GET() {
  return new Response(signArtwork().combined, { headers: { 'Content-Type': 'image/svg+xml' } });
}
