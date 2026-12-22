On the server, `sutton-signwriting/core` reads symbols and coordinates and converts between FSW and SWU. It requires PHP 7.3, 7.4 or 8.x with the `mbstring` extension enabled.

Run the Composer command in the project directory. Save the example as `sign.php` beside the `vendor` directory and run `php sign.php`. It prints the parsed ASL SIGN, its SWU spelling and the recovered FSW. The final line should match the original spelling, including the temporal prefix.
