The font-db package generates SVG or PNG images on a server. It reads symbol outlines from the SQLite database (`db/iswa2010.db`) included in the package. Keep that file with the package. Rendering requires no browser, installed fonts or separate database server.

This example uses Node.js 22 and npm. Install the package in the project directory, then save the JavaScript as `sign.mjs`. Run `node sign.mjs` to write `sign.svg` in the same directory. The image shows the two hands and two movement arrows of ASL SIGN.
