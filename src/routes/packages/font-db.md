Choose font-db to generate SVG or PNG images on a server. It reads symbol outlines from the SQLite database (`db/iswa2010.db`) included in the package. Keep that file with the package. You can render signs without a browser, installed fonts or a separate database server.

Use Node.js 22 and npm for this example. Install the package in your project directory, then save the JavaScript as `sign.mjs`. Run `node sign.mjs` to write `sign.svg` in the same directory. The image shows the two hands and two movement arrows of ASL SIGN.
