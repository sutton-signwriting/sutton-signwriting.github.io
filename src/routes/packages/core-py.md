Use `sutton-signwriting-core` to read the symbols and coordinates in a sign or convert between FSW and SWU. Use Python 3.11 or later in the 3.x series. Install `typing-extensions` alongside the package because core imports it.

In a virtual environment, run the install command, then save the example as `process_sign.py`. Run `python process_sign.py` to print the parsed ASL SIGN, its SWU spelling and the recovered FSW. The check confirms that the round trip preserves the entire spelling, including the temporal prefix.
