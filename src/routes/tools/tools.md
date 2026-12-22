# Tools

## Writing and dictionaries

[**SignMaker**]({{editor}}) is a browser editor for arranging symbols in a signbox and saving signs as text. Open it directly or [embed SignMaker](/packages/#{{package}}) in an application. The [integration demo]({{demo}}) sends a sign to the editor and receives changes.

[**SignPuddle**](https://signbank.org/sp20/) supports dictionary searches by word or handshape. Select a language to find a sign or add an entry.

## Inspect text and symbols

[**Formal SignWriting Analyzer**](https://steveslevinski.me/analyzer/#fsw/{{sign}}) opens SIGN in American Sign Language (ASL). It shows both FSW and SWU spellings and the coordinates of each symbol.

[**Alphabet Viewer**](https://steveslevinski.me/alphabet/#key/hands/S100/S10019) opens the left hand in SIGN (`S10019`). Change its fill or rotation to compare forms of the Index hand.

[**Browse All Base Symbols**](https://steveslevinski.me/alphabet/reference/) provides a name search for all 652 ISWA 2010 base symbols. Open a symbol in the viewer to compare its forms.

## Community Software and Research

These projects have independent maintainers. Each project name links to its repository for documentation, issue reports and contributions.

### Prepare research data

[**SignWriting Annotator**](https://github.com/sign-language-processing/signwriting-annotator) is a browser tool from sign-language-processing for transcribing videos of individual signs.

The [**SignWriting utilities**](https://github.com/sign-language-processing/signwriting) from sign-language-processing parse FSW in Python, draw signs and split spellings into tokens for a language model.

### Train and evaluate models

[**Tokenization for Complex Scripts**](https://github.com/sign-language-processing/complex-tokenization) is a Python research project from sign-language-processing. It studies tokenizer training when parts of a word can occupy different positions in space, as in SignWriting.

[**SignWriting Evaluation**](https://github.com/sign-language-processing/signwriting-evaluation) from sign-language-processing compares a model’s output with reference spellings in Python. It scores FSW tokens with BLEU or characters with chrF.

### Experiment with fonts and symbols

[**SignWriting Fonts**](https://github.com/sign-language-processing/signwriting-fonts) from sign-language-processing uses Python and FontForge to rebuild Steve Slevinski’s OneD font. The project also develops a two-dimensional font for uses such as video captions.

Michael Cooper’s [**ssw-ext**](https://github.com/michael-n-cooper/ssw-ext) prototypes extensions to the FSW functions in `font-ttf`. The [ssw-ext demo](https://michael-n-cooper.github.io/ssw-ext/) runs in the browser and can check hand orientation or mirror a symbol. These proposals are separate from the released package.
