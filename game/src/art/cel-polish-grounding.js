// Flat grounding for the cel cartoon beast, polish pass.
// The figure law stays the same seven points: silhouette
// first, saturated flat colour, one dark contour, two cel
// shade levels, selective theme detail, a readable face,
// and an oval shadow with a nameplate. This module only
// adds the ground the oval shadow sits on: three flat
// grass tufts and two flat stones, all big shapes with
// the same contour, no scribble and no gradient. The
// tufts sit at the feet so the beast reads planted on
// the garden floor instead of pasted over the sky, and
// they stay inside the oval so small previews and the
// won parade keep the same clean footprint.

const INK = '#2b1d3a';
const GRASS = '#35b558';
const GRASS_DARK = '#2e8b47';
const STONE = '#cfc4e8';

function tuft(cx, cy, scale, fill) {
  const blades = [
    `M${cx} ${cy} Q${cx - 14 * scale} ${cy - 30 * scale}`
      + ` ${cx - 22 * scale} ${cy - 38 * scale}`
      + ` Q${cx - 4 * scale} ${cy - 34 * scale} ${cx} ${cy}Z`,
    `M${cx} ${cy} Q${cx - 2 * scale} ${cy - 40 * scale}`
      + ` ${cx + 4 * scale} ${cy - 48 * scale}`
      + ` Q${cx + 10 * scale} ${cy - 30 * scale} ${cx} ${cy}Z`,
    `M${cx} ${cy} Q${cx + 14 * scale} ${cy - 28 * scale}`
      + ` ${cx + 24 * scale} ${cy - 34 * scale}`
      + ` Q${cx + 8 * scale} ${cy - 26 * scale} ${cx} ${cy}Z`,
  ];
  return blades.map((d) => `<path d="${d}" fill="${fill}"`
    + ` stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`)
    .join('');
}

function flatStone(cx, cy, rx) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx * 0.42}"`
    + ` fill="${STONE}" stroke="${INK}" stroke-width="4"/>`
    + `<ellipse cx="${cx - rx * 0.3}" cy="${cy - rx * 0.14}"`
    + ` rx="${rx * 0.42}" ry="${rx * 0.16}" fill="#ffffff" opacity=".65"/>`;
}

export function beastGrounding() {
  return tuft(150, 322, 0.9, GRASS_DARK)
    + tuft(386, 324, 1, GRASS)
    + tuft(262, 330, 0.7, GRASS)
    + flatStone(196, 326, 20)
    + flatStone(340, 328, 15);
}
