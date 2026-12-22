# Formal SignWriting

<nav aria-label="Contents">
  <a href="#sign">How to read SIGN</a>
  <a href="#symbols">Symbol keys and coordinates</a>
  <a href="#characters">Character tables</a>
  <a href="#conversion">Round trip</a>
  <a href="#implementation">Working with signs</a>
  <a href="#reading">Further reading</a>
</nav>

<h2 id="sign">How to read SIGN in American Sign Language (ASL)</h2>

<figure>
  <img src="/sign.svg" alt="SIGN in American Sign Language, two hands above circular movement arrows">
  <figcaption>ASL · SIGN</figcaption>
</figure>

SIGN is the English label for the sign above. Valerie Sutton created the Sutton SignWriting script to write signed languages. [Formal SignWriting](https://steveslevinski.me/publications/formal-signwriting/formal-signwriting/) is Steve Slevinski’s model for representing that writing as text. You can encode the same sign in Formal SignWriting in ASCII (FSW) or in SignWriting in Unicode (SWU). Here we’ll use FSW so you can see where the two parts meet.

<pre aria-label="FSW input"><code>{{sign}}</code></pre>

### The optional temporal prefix

```text
{{prefix}}
```

The `A` introduces a sequence of symbols the writer supplies, mainly for sorting. Look at the first two symbol keys. `S10011` comes before `S10019` here. In the signbox they appear in the opposite order. The writer chooses the sequence independently of where the symbols sit.

### The required signbox

```text
{{box}}
```

The `M` places SIGN in the middle lane of a column. The next pair of numbers, `523x535`, marks the right and bottom edges of the signbox. Each of the four symbol keys has its own coordinates. For example, `S10019` identifies the hand shape and `478x475` tells the software where to draw it.

Remove the prefix and SIGN still looks the same. The [signbox](https://steveslevinski.me/publications/formal-signwriting/the-shape-of-a-sign/) alone preserves the written arrangement.

<h2 id="symbols">Symbol keys and coordinates</h2>

Open [S10019 in the Alphabet Viewer](https://steveslevinski.me/alphabet/#key/hands/S100/S10019) to see the hand on the left of SIGN. Read its key from left to right.

- **Base** `S100` selects the Index hand from the International SignWriting Alphabet (ISWA 2010).
- **Fill** `1` selects how the hand is shaded to show palm facing. Fill values run from `0` to `5`.
- **Rotation** `9` selects the orientation. The final digit ranges from `0` to `f` in hexadecimal. Compare the other hand, `S10011`. Only the rotation changes.

The coordinate pair anchors the top left of the symbol image. Measure from `500x500`, with x increasing to the right and y increasing downwards. At `478x475` the first hand starts 22 units left and 25 units up. The other hand starts at `502x466`, a little higher. The last two keys, `S2ea04` and `S2ea48`, place the movement arrows below the hands.

<h2 id="characters">Character tables</h2>

Read each row across the two tables to match an ASCII token with its SWU code point. The signbox marker can indicate a standalone box or a lane in a column.

<table>
  <caption>FSW characters</caption>
  <thead><tr><th>Role</th><th>ASCII text</th></tr></thead>
  <tbody>
    <tr><th scope="row">Sequence</th><td><code>A</code></td></tr>
    <tr><th scope="row">Box, left, middle, right</th><td><code>B</code>, <code>L</code>, <code>M</code>, <code>R</code></td></tr>
    <tr><th scope="row">Number</th><td><code>250</code> to <code>749</code></td></tr>
    <tr><th scope="row">Coordinate pair</th><td>Two numbers joined by <code>x</code></td></tr>
    <tr><th scope="row">Null symbol</th><td><code>S00000</code></td></tr>
    <tr><th scope="row">Symbol keys</th><td><code>S10000</code> to <code>S38b07</code></td></tr>
  </tbody>
</table>

<table>
  <caption>SWU characters</caption>
  <thead><tr><th>Role</th><th>Code points</th></tr></thead>
  <tbody>
    <tr><th scope="row">Sequence</th><td><code>U+1D800</code></td></tr>
    <tr><th scope="row">Box, left, middle, right</th><td><code>U+1D801</code>, <code>U+1D802</code>, <code>U+1D803</code>, <code>U+1D804</code></td></tr>
    <tr><th scope="row">Number</th><td><code>U+1D80C</code> to <code>U+1D9FF</code></td></tr>
    <tr><th scope="row">Coordinate pair</th><td>Two consecutive number characters</td></tr>
    <tr><th scope="row">Null symbol</th><td><code>U+40000</code></td></tr>
    <tr><th scope="row">Symbols</th><td><code>U+40001</code> to <code>U+4F428</code></td></tr>
  </tbody>
</table>

<h2 id="conversion">Round trip from FSW to SWU and back</h2>

Choose SWU when your editor or search tools work with Unicode code points. Each symbol key becomes one character. The first two characters below represent the sequence marker `A` (U+1D800) and the first hand `S10011` (U+40012).

<pre aria-label="SWU text"><code class="unicode">{{swu}}</code></pre>

After the four symbols in the prefix, U+1D803 starts the middle lane. The next two characters, U+1D91D and U+1D929, carry the numbers 523 and 535. Converting back restores the `x` between them and every key in its original order. Compare the result with the first line of FSW.

<pre aria-label="Recovered FSW"><code>{{recovered}}</code></pre>

Run the [JavaScript core example](/packages/#core) to parse SIGN and convert it to SWU and back.

For the formulas behind each mapping, see the [FSW and SWU technical notes](https://steveslevinski.me/publications/formal-signwriting/fsw-and-swu/technical-notes/).

### Compatibility with the Unicode SignWriting block

SWU uses its own assignments for structure, numbers and symbols. Some code points overlap the official Sutton SignWriting block in the Unicode Standard and have different meanings there. Check which encoding your data uses before rendering or searching it. For work with the official block, see [unicode8](https://github.com/sutton-signwriting/unicode8).

<h2 id="implementation">Working with signs</h2>

- Use the [grammar of Formal SignWriting](https://steveslevinski.me/publications/formal-signwriting/grammar-of-formal-signwriting/) to recognize a complete sign and separate the optional sequence from its signbox.
- To find both hands in SIGN, [search signed text](https://steveslevinski.me/publications/formal-signwriting/searching-signed-text/) by base symbol and allow different rotations.
- To draw SIGN, follow the [rendering paper](https://steveslevinski.me/publications/formal-signwriting/rendering-formal-signwriting/) to place each glyph at its coordinates.
- When SIGN appears in a passage, [sign text layout](https://steveslevinski.me/publications/formal-signwriting/sign-text-layout/) explains how the middle lane relates to neighboring signs.
- To highlight the arrows in color while preserving the spelling, see [styling signs](https://steveslevinski.me/publications/formal-signwriting/styling-signs/).

<h2 id="reading">Further reading</h2>

[Read the Formal SignWriting series](https://steveslevinski.me/publications/formal-signwriting/) for the papers and companion notes. [Contribute on GitHub](https://github.com/sutton-signwriting/formal-signwriting) to propose corrections or [cite the archived series on Zenodo](https://doi.org/10.5281/zenodo.20074767) in your research.
