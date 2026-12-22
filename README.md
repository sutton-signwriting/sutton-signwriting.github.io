# Sutton SignWriting

Use Node.js 22.17 or newer and npm. Install dependencies with `npm ci` and Chromium with `npx playwright install chromium`. Run `npm run dev` for local editing.

Edit the Markdown under `src/routes`. The Home example and the prerendered SVG share the ASL spelling in `src/lib/sign.ts`. The SVG endpoint extracts just the positioned glyph outlines from the installed Sutton SignWriting Line and Fill fonts. Home loads a subset of OneD generated from the same sign only when SWU is displayed.

Run the checks from the repository root.

```sh
npm run check
npm run build
npm test
```

On Linux with user namespaces, use `unshare -Urn npm run build` for the build step to verify it with networking disabled. Playwright starts its own preview of the built pages with JavaScript disabled for baseline reading and enabled for interactive checks. Use `npm run preview` for manual review.

The browser package tests run the displayed HTML against installed releases. After changing those examples or versions, also run `LIVE_CDN=1 npm test -- browser-packages` to check the actual module and font downloads.
