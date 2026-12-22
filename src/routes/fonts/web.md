## Load fonts on the web

Copy the rules you need into your stylesheet. For SWU text, keep just the OneD rule and set `font-family: "SuttonSignWritingOneD"` on the text. For spatial signs, keep Line and Fill.

The browser fetches a face when it needs it. Before drawing to a canvas, wait for both `document.fonts.load('30px SuttonSignWritingLine')` and `document.fonts.load('30px SuttonSignWritingFill')` to resolve. For a fixed illustration, serve an SVG so readers can skip the font downloads.
