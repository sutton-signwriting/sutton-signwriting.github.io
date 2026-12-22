import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [sveltekit({ adapter: adapter() })],
  // SvelteKit generates the example font during prerendering, after Vite bundles CSS.
  build: { rolldownOptions: { external: ['/sign.otf'] } }
});
