# Sutton SignWriting

Use Node.js 22.17 or newer, npm and Python 3 for the static test server. Install dependencies with `npm ci` and Chromium with `npx playwright install chromium`. Run `npm run dev` for local editing.

Edit the Markdown under `src/routes`. The Home example and the prerendered SVG share the ASL spelling in `src/lib/sign.ts`. The SVG endpoint extracts just the positioned glyph outlines from the installed Sutton SignWriting Line and Fill fonts. Home loads a subset of OneD generated from the same sign only when SWU is displayed.

Run the checks from the repository root.

```sh
npm run check
npm run build
npm test
```

On Linux with user namespaces, use `unshare -Urn npm run build` for the build step to verify it with networking disabled. Playwright starts its own preview of the built pages with JavaScript disabled for baseline reading and enabled for interactive checks. Use `npm run preview` for manual review.

The browser package tests run the displayed HTML against installed releases. After changing those examples or versions, also run `LIVE_CDN=1 npm test -- browser-packages` to check the actual module and font downloads.

The Python tests check the displayed commands and clipboard on every run. To execute the examples after changing them or their releases, install Cairo (on Debian or Ubuntu, `libcairo2`) and use Python 3.11 or newer in the 3.x series. Pass the absolute path to the virtual environment's interpreter so the rendering test can run in a temporary directory.

```sh
python3 -m venv .scratch/python
.scratch/python/bin/python -m pip install sutton-signwriting-core==1.1.3 sutton-signwriting-font==1.0.1 typing-extensions
PYTHON_EXAMPLES="$PWD/.scratch/python/bin/python" npm test -- python
```

The PHP test checks the comparison link and clipboard on every run. To execute the displayed example against the tested release, use Composer 2 and PHP 7.3, 7.4 or 8.x with `mbstring` enabled. Set `PHP_EXAMPLES` to the project directory containing `vendor`.

```sh
mkdir -p .scratch/php
composer --working-dir=.scratch/php require sutton-signwriting/core:1.0.1
PHP_EXAMPLES="$PWD/.scratch/php" npm test -- php
```

## Pages checks and publication

`npm run check` includes isolated collision tests for all eight [independent projects](docs/adr/0002-project-sites.md). `npm run build` checks the final `build/` directory, including copied static assets, against the same reservations independently of the package catalog. A collision fails the build even if the adapter has already written files. Discard failed output. To inspect the exact files Playwright serves, run `python3 -m http.server 4173 --bind 127.0.0.1 --directory build` and open http://127.0.0.1:4173/.

The Pages workflow checks pull requests and pushes to `main`. Only a successful push to `main` can upload the tested `build/` directory as a Pages artifact. Failure at any step blocks upload and the dependent deployment. The deploy job is disabled by a literal `false` until ticket 17. Steve will review the full site and wording after ticket 16. Initial publication requires separate explicit approval.

Keep external checks separate from the offline build.

1. Before launch, check outbound links, released examples and font CSS online. Record a working landing page and deep URL for each project in ADR 0002. Those routes live outside the local preview.
2. At approved cutover, confirm the existing `sutton-signwriting/sutton-signwriting.github.io` repository, Pages source, HTTPS, custom domain and recovery deployment. Preserve the redirect from sutton-signwriting.io to https://www.sutton-signwriting.io/. Remove only the `false &&` gate for approved publication and subsequent checked pushes.
3. Verify HTTP and apex redirects with `curl -IL http://sutton-signwriting.io/` and `curl -IL https://sutton-signwriting.io/`. Check the canonical homepage and primary actions in a browser. Revisit all eight project roots and recorded deep URLs and confirm the expected project content. Restore the previous deployment if routing or root content breaks and repeat the checks.
