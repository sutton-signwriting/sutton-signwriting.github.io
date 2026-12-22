## Load fonts on the web

For SWU text, copy only the OneD rule into the stylesheet and set `font-family: "SuttonSignWritingOneD"` on the text. For spatial signs, copy both Line and Fill rules.

Browsers load font faces on demand. Before drawing to a canvas, wait for both `document.fonts.load('30px SuttonSignWritingLine')` and `document.fonts.load('30px SuttonSignWritingFill')` to resolve. For a fixed illustration, serve an SVG to avoid font downloads.
