<!-- Ticket 01. Draft for Steve’s review. The visual comparison will pair the ASL drawing with the FSW text below. -->

# Sutton SignWriting

Technology and Software

This is SIGN in American Sign Language (ASL). The text beside the sign records which symbols the writer used and where each one goes. You can store it, search it and draw the sign again.

**Formal SignWriting in ASCII (FSW)**

```text
AS10011S10019S2ea04S2ea48M523x535S10019478x475S10011502x466S2ea04507x502S2ea48485x510
```

[Inspect this sign](https://steveslevinski.me/analyzer/#fsw/AS10011S10019S2ea04S2ea48M523x535S10019478x475S10011502x466S2ea04507x502S2ea48485x510)

- **Understand the encoding** — Follow SIGN from text to drawing.
- **Build with SignWriting** — Choose a package for your application.
- [**Write a sign**](https://www.sutton-signwriting.io/signmaker/) — Open SignMaker in your browser.

---

# Formal SignWriting

## How to read SIGN

Sutton SignWriting is the writing system. [Formal SignWriting](https://steveslevinski.me/publications/formal-signwriting/formal-signwriting/) is a model for representing that writing as text. You can encode the same sign in ASCII (FSW) or in SignWriting in Unicode (SWU). Here we’ll use FSW so you can see where the two parts meet.

### The optional temporal prefix

```text
AS10011S10019S2ea04S2ea48
```

The `A` introduces a sequence of symbols the writer supplies, mainly for sorting. Look at the first two symbol keys. `S10011` comes before `S10019` here. In the signbox they appear in the opposite order. The writer chooses the sequence independently of where the symbols sit.

### The required signbox

```text
M523x535S10019478x475S10011502x466S2ea04507x502S2ea48485x510
```

The `M` places SIGN in the middle lane of a column. The next pair of numbers, `523x535`, marks the right and bottom edges of the signbox. Each of the four symbol keys has its own coordinates. For example, `S10019` identifies the hand shape and `478x475` tells the software where to draw it.

Remove the prefix and SIGN still looks the same. The [signbox](https://steveslevinski.me/publications/formal-signwriting/the-shape-of-a-sign/) alone preserves the written arrangement.

<!-- Checked against the Formal SignWriting series, source revision 3f9d5154de7e9ac06ca8461d71a2bd9088a94bb6.
https://steveslevinski.me/publications/formal-signwriting/fsw-and-swu/
https://steveslevinski.me/publications/formal-signwriting/grammar-of-formal-signwriting/
https://steveslevinski.me/publications/formal-signwriting/sign-text-layout/
-->
