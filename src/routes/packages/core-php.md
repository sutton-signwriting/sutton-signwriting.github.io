Use `sutton-signwriting/core` to read symbols and coordinates on the server or convert between FSW and SWU. You need PHP 7.3, 7.4 or 8.x with the `mbstring` extension enabled.

Run the Composer command in your project directory. Save the example as `sign.php` beside the `vendor` directory and run `php sign.php`. It prints the parsed ASL SIGN, its SWU spelling and the recovered FSW. The final line should match the original spelling, including the temporal prefix.
