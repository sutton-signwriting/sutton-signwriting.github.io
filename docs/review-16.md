# Steve’s full-site review · 22 December 2026

The local candidate is **a1953bca60bef5743157a430da541e60f283bc62**. The review record is outside the site. No publication or settings change has been made. The deployment gate stays closed.

## Review the exact files

Open [Home](http://127.0.0.1:4187/) in the workspace. The preserved copy is in `.scratch/16/candidate/`. To restart the preview from the repository root, use the following commands. The archive SHA-256 must match `41e0bc4b7393c551ee0e549edbfe7430cb8d93e99ef792cd00449f774da58f0d`.

```sh
sha256sum .scratch/16/candidate.tar.gz
tar -dzf .scratch/16/candidate.tar.gz -C .scratch/16/candidate
python3 -m http.server 4187 --bind 127.0.0.1 --directory .scratch/16/candidate
```

The archive, screenshots and logs stay local. A fresh checkout can rebuild the source using the README. A new build can have a different version stamp.

- On Home, compare SIGN with your spelling, switch FSW and SWU, copy each and inspect the sign. Check all three starting choices.
- Read [Formal SignWriting](http://127.0.0.1:4187/formal-signwriting/) through the character tables and conversion. Check the terminology and reading order.
- Check the installation wording, layers and OneD on [Fonts](http://127.0.0.1:4187/fonts/).
- Follow your task and environment on [Packages](http://127.0.0.1:4187/packages/). Check that requirements and examples answer the next question.
- Review independent project descriptions on [Tools](http://127.0.0.1:4187/tools/) and names, notices and support routes on [Credits and Support](http://127.0.0.1:4187/credits/). External links leave the preview.

Please review the complete wording and layout on desktop and phone. Send corrections by page or confirm acceptance of this candidate. **Separately, do you explicitly approve the first public replacement with this exact candidate?** Review alone leaves publication on hold. Recheck changes before seeking approval for a revised candidate.

## Results

- Node 22.22.1, zero Svelte errors or warnings. All eight isolated collision tests passed. The fresh build in a network namespace (`unshare -Urn npm run build`) passed the independent output guard. All six pages had the expected canonical address and one main heading. No preview text, superseded draft or retired donation links found.
- 66 Playwright tests passed with the Python and PHP execution options enabled. Additional Chromium traversal at 1280 and 360 CSS pixels with scripts on and off found 26 distinct local destinations including fragments, all resolving. Exercised header, footer, all nine comparison links, direct entries and Home paths. External project links were checked separately.
- Compared SIGN, hand positions and arrows with the supplied spelling, checked the unchanged drawing across representations, exact clipboard text, fallback selection and Analyzer destination. Reviewed image names, status semantics, table headers, wrapping code and visible keyboard focus. Added a first-tab skip link and verified focus reaches main and then the package comparison in all four configurations. The wide comparison scrolls within its named keyboard region.
- axe 4.10.3 WCAG A/AA rules through 2.2 reported no violations across 36 scans at 320, 360 and 1280 pixels with application scripts loaded or blocked. No document or code overflow. Orca speech logs in headed Chromium confirmed page summaries, the skip link, main, package comparison, links, the full SIGN image description, FSW and SWU button states and the Copy SWU button. Orca received the “Copied SWU” status event but its speech log did not show that message being spoken. Adding explicit polite live-region markup in a temporary browser probe did not change that result. This sample and accessibility tree inspection do not establish full AA conformance. Physical phones, other browser/reader pairings and pronunciation of SWU text and spoken clipboard feedback still need human review.

## Released examples and sources

| Example | Release | Observed result |
| --- | --- | --- |
| core | 2.0.1 | Node parsed and converted SIGN |
| font-ttf | 1.6.0 | Browser drew positioned symbols |
| sgnw-components | 1.2.0 | Web component rendered SIGN |
| SignMaker | 1.2.1 | Save returned the original spelling |
| font-db | 2.2.0 | Node rendered SVG |
| core-py | 1.1.3 | Python 3.12.3 processed SIGN |
| font-py | 1.0.1 | Python rendered SVG |
| core-php | 1.0.1 | PHP 8.3.6 with mbstring processed SIGN |

The separate live CDN run passed all eight browser checks. The displayed CSS loaded Line, Fill and OneD byte-for-byte against the installed 1.6.0 files. SignMaker used the installed release and local fonts.

Of 72 distinct outbound URLs, 67 returned HTTP 200 after redirects. Five npm package pages challenged curl and Chromium with HTTP 403. All five exact registry versions and integrity values matched the lockfile. Verify those pages interactively before release. HTTP success alone cannot verify every external interaction.

Compared Tools with the linked project READMEs for annotation, utilities, tokenization, evaluation, font development and experimental ssw-ext. Checked the [font history and attribution](https://github.com/Slevinski/signwriting_2010_fonts), [evaluation citation](https://github.com/sign-language-processing/signwriting-evaluation) and notices linked in Credits. The papers use CC BY 4.0, SignWriting.org links BY-SA 3.0, core lists MIT, the fonts carry OFL 1.1 and SignBank+ has its own BY-NC 4.0 notice and file sources. This checks published notices only.

## Recovery reference

The [successful Pages run](https://github.com/sutton-signwriting/sutton-signwriting.github.io/actions/runs/34378597600) for deployment [6354789714](https://api.github.com/repos/sutton-signwriting/sutton-signwriting.github.io/deployments/6354789714/statuses) identifies [ac94eda350bd531b1046b0121e72686c193dabb7](https://github.com/sutton-signwriting/sutton-signwriting.github.io/tree/ac94eda350bd531b1046b0121e72686c193dabb7). The downloaded source archive in `.scratch/16/previous.tar.gz` has SHA-256 `0d42d1eb7bd2aa8c96b2290f3a038e13e5fc83fbb2f09617c214bbc76c0289d5`. Its index matched the public homepage byte-for-byte, CNAME matched www.sutton-signwriting.io and the extracted tree passed the path guard.

Before any authorized switch, reconfirm the serving revision, Pages source, domain and HTTPS settings and access to restore them. Preserve that revision and output if they changed. Do not proceed without a confirmed recovery path. If root content or routing regresses, suspend further releases and restore the last verified root deployment through Pages. If the artifact has expired, restore the saved static tree through the prior publishing source and settings. Leave the eight project repositories untouched. Verify HTTPS, apex redirect, previous homepage and all pairs below. No live rollback was attempted.

These independent roots returned the expected project pages. Deep checks used linked pages or existing documentation anchors relative to each root on https://www.sutton-signwriting.io/.

| Root | Deep check |
| --- | --- |
| /core/ | #fswparsesign |
| /font-db/ | #fswsymbolsvg |
| /font-ttf/ | #fontcssappend |
| /sgnw-components/ | usage.html |
| /signmaker/ | demo.html |
| /core-php/ | module-convert.html |
| /core-py/ | api.html |
| /font-py/ | api.html |
