"""Keep Pixelify's metrics and variable weights, with a traditional pixel five.

Requires fonttools. Original font and OFL remain in assets/fonts/.
"""
from pathlib import Path

from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables.TupleVariation import TupleVariation

root = Path(__file__).resolve().parent.parent
font = TTFont(root / 'assets/fonts/pixelify.ttf')
name = font.getBestCmap()[ord('5')]
# Flat top, straight upper-left stem, stepped lower bowl: same pixel grid,
# baseline, cap height, and advance as the original numeral.
regular = [
    (60, 631), (525, 631), (525, 530), (161, 530),
    (161, 370), (433, 370), (433, 279), (525, 279),
    (525, 78), (433, 78), (433, -12), (151, -12),
    (151, 78), (60, 78), (60, 179), (161, 179),
    (161, 88), (423, 88), (423, 269), (60, 269),
]
bold_x = {161: 200, 423: 384}
bold_y = {530: 491, 370: 390, 269: 250, 88: 127, 179: 218}
bold = [(bold_x.get(x, x), bold_y.get(y, y)) for x, y in regular]
pen = TTGlyphPen(None)
pen.moveTo(regular[0])
for point in regular[1:]:
    pen.lineTo(point)
pen.closePath()
phantoms = font['gvar'].variations[name][0].coordinates[-4:]
font['glyf'][name] = pen.glyph()
font['gvar'].variations[name] = [TupleVariation(
    {'wght': (0, 1, 1)},
    [(bx-x, by-y) for (x, y), (bx, by) in zip(regular, bold)] + phantoms,
)]
# Give the derivative its own family name; retain authorship and OFL metadata.
for record in font['name'].names:
    if record.nameID in {1, 3, 4, 6, 16, 17, 25}:
        value = record.toUnicode().replace('Pixelify Sans', 'Portfolio Pixel')
        value = value.replace('PixelifySans', 'PortfolioPixel')
        record.string = value.encode(record.getEncoding())
font.save(root / 'assets/fonts/portfolio-pixel.ttf')
print('Built portfolio-pixel.ttf with traditional variable-weight five.')
