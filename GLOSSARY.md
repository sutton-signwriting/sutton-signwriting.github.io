# Sutton SignWriting technology

These terms distinguish the writing system, the text people store, and the software and publications they use.

## Writing and encoding

**Sutton SignWriting** is the writing system Valerie Sutton created for writing signed languages. Its script code is Sgnw.

**Formal SignWriting** is Steve Slevinski’s model for representing **Sutton SignWriting** as text. A written sign has a required **signbox** and may begin with a **temporal prefix**.

A **signbox** records the writer’s two-dimensional arrangement of symbols and their coordinates within a sign.

A **temporal prefix** is an optional sequence of symbols before the **signbox**, used primarily for sorting. The author supplies the sequence independently of the spatial arrangement.

**Formal SignWriting in ASCII (FSW)** is the ASCII encoding of **Formal SignWriting**.

**SignWriting in Unicode (SWU)** is a Unicode-based encoding of **Formal SignWriting** that corresponds losslessly to **FSW**.

**Unicode SignWriting block** refers to the separate encoding in the Unicode Standard. Calling **SWU** “standard Unicode SignWriting” conflates the two.

**SIGN** and **WRITING** are English glosses for the American Sign Language (ASL) examples Steve supplied on 19 December 2026. A gloss labels a sign, while its spelling records the written form.

## Alphabet and display

**ISWA 2010** is the International SignWriting Alphabet 2010, an inventory of 652 base symbols and their forms.

A **base symbol** identifies a family of forms in **ISWA 2010**. A **symbol key** identifies a particular form by base, fill, and rotation.

**ISWA 2027** is the remaster of **ISWA 2010** in development. It preserves the symbols, their order, and existing **FSW** and **SWU** text while improving glyphs and reducing font sizes.

**Rendering** draws a sign from its encoded symbols and coordinates. **Styling** adds optional presentation choices such as color, and **layout** arranges signs in a passage.

**Line** and **Fill** are paired TrueType fonts for drawing positioned symbols in layers. **OneD** is the TrueType font for one-dimensional display in text editors.

## Publications and software

**Sutton SignWriting Platform** is the coordinated record of eight publication series, including the **Formal SignWriting series**. Reserve this name for the publication record.

The **Formal SignWriting series** is the technical reference collection within the **Sutton SignWriting Platform** covering the text model, encodings, grammar, search, layout, rendering, styling, and practice.

**Packages** are installable libraries, components, and editor software that developers integrate into applications. **Tools** are applications people can use directly and selected community projects for working with signed text.

**SignMaker** is a visual editor for composing and editing signs. It is both a **tool** for writers and a **package** for developers embedding the editor.

**SignPuddle** is a dictionary service where signers create, search, and share entries in their own languages.

The **Formal SignWriting Analyzer** is Steve’s tool for inspecting written signs, their symbols and coordinates, and their **FSW** and **SWU** spellings.

The **Alphabet Viewer** shows individual **ISWA 2010** symbol forms. **Browse All Base Symbols** is the searchable reference for finding a **base symbol** and opening its variants in the viewer.

A **project site** is an independently published documentation site or application sharing the technology website’s domain. Its project owns its content and releases.
