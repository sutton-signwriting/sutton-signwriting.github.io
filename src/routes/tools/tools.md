# Tools

## Writing and dictionaries

[**SignMaker**]({{editor}}) lets you arrange symbols in a signbox and save the sign as text. Open the editor in your browser or [embed SignMaker](/packages/#{{package}}) in your application. Try the [integration demo]({{demo}}) to send a sign to the editor and receive changes.

[**SignPuddle**](https://signbank.org/sp20/) lets you search a dictionary by word or handshape. Choose your language to find a sign or add an entry.

## Inspect text and symbols

[**Formal SignWriting Analyzer**](https://steveslevinski.me/analyzer/#fsw/{{sign}}) opens SIGN in American Sign Language (ASL). Compare its FSW and SWU spellings and check the coordinates of each symbol.

[**Alphabet Viewer**](https://steveslevinski.me/alphabet/#key/hands/S100/S10019) opens the left hand in SIGN (`S10019`). Change its fill or rotation to compare forms of the Index hand.

[**Browse All Base Symbols**](https://steveslevinski.me/alphabet/reference/) lets you search the 652 ISWA 2010 base symbols by name and open their forms in the viewer.

## Community Software and Research

These projects have independent maintainers. Follow a project’s name to its repository to read the documentation, report a problem or contribute.

### Prepare research data

[**SignWriting Annotator**](https://github.com/sign-language-processing/signwriting-annotator) is a browser tool from sign-language-processing for transcribing videos of individual signs.

The [**SignWriting utilities**](https://github.com/sign-language-processing/signwriting) from sign-language-processing let you parse FSW in Python, draw a sign or split its spelling into tokens for a language model.

### Train and evaluate models

[**Tokenization for Complex Scripts**](https://github.com/sign-language-processing/complex-tokenization) is a Python research project from sign-language-processing. Explore how to train a tokenizer when parts of a word can occupy different positions in space, as in SignWriting.

Use [**SignWriting Evaluation**](https://github.com/sign-language-processing/signwriting-evaluation) from sign-language-processing to compare a model’s output with reference spellings in Python. You can score FSW as tokens with BLEU or as characters with chrF.

### Experiment with fonts and symbols

[**SignWriting Fonts**](https://github.com/sign-language-processing/signwriting-fonts) from sign-language-processing uses Python and FontForge to rebuild Steve Slevinski’s OneD font. The project also develops a two-dimensional font for uses such as video captions.

Michael Cooper’s [**ssw-ext**](https://github.com/michael-n-cooper/ssw-ext) prototypes extensions to the FSW functions in `font-ttf`. Try the [ssw-ext demo](https://michael-n-cooper.github.io/ssw-ext/) in your browser to check hand orientation or mirror a symbol. These proposals are separate from the released package.
