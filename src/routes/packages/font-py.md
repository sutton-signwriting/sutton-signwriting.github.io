Use `sutton-signwriting-font` to draw ASL SIGN from the same FSW spelling. It reads symbol outlines from its bundled SQLite database. You need Python 3.11 or later in the 3.x series and the Cairo shared library for CairoSVG, even for SVG output. On Debian or Ubuntu, install `libcairo2`.

Run the install command in a virtual environment. pip installs core automatically, and the command includes the `typing-extensions` package core needs. Save the example as `draw_sign.py` and run `python draw_sign.py`. Open `sign.svg` in a browser to see the two hands and two movement arrows.
