# 2. Protect independent GitHub Pages project sites

The canonical address is https://www.sutton-signwriting.io/ and the apex sutton-signwriting.io redirects there. The existing organization repository `sutton-signwriting/sutton-signwriting.github.io` publishes the root. Eight other repositories publish under the same domain.

The root build must never emit directories at these paths, including through copied assets or redirects.

- `/core/`
- `/font-db/`
- `/font-ttf/`
- `/sgnw-components/`
- `/signmaker/`
- `/core-php/`
- `/core-py/`
- `/font-py/`

Fail the build on any collision, regardless of catalog membership. Link to the project sites directly and check each root and a representative deep link after launch.
