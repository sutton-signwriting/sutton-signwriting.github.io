`sutton-signwriting-font` draws ASL SIGN from its FSW spelling. It reads symbol outlines from its bundled SQLite database. It requires Python 3.11 or later in the 3.x series. CairoSVG requires the Cairo shared library even for SVG output. On Debian or Ubuntu, install `libcairo2`.

Run the install command in a virtual environment. pip installs core automatically. The command includes `typing-extensions`, which core requires. Save the example as `draw_sign.py` and run `python draw_sign.py`. In a browser, `sign.svg` shows two hands and two movement arrows.
