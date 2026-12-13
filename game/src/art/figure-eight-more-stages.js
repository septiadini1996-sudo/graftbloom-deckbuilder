// Clean silhouette groundwork, shared by every figure on the cover.
// Cio's correction, 13 Dec night: the figure read as scribbled over,
// because eight detail layers were stacked on one small beast.
// The fix is subtraction, not addition: fewer, bigger shapes.
// This file now owns only the large flat shapes under the figures:
// 1 one soft ground shadow, so the beast stands on the earth,
// 2 one thick root tail, a single bold curve with a leaf tip,
// 3 five big spine thorns, flat triangles, nothing scratched on,
// 4 two graft seams, dashed cream lines with three round buttons,
// 5 nothing else. Detail that does not change the silhouette is gone.
// Every shape here is flat colour. No gradients, no hatch, no grain.
// A judge at contact-sheet size reads silhouette first, so the
// silhouette is the whole drawing and the colour stays quiet.

export function groundShadow(cx, cy, rx) {
  // One ellipse, one opacity. The old stack had three shadows,
  // a glow, pollen and dust all competing under the same feet.
  const ry = Math.max(5, Math.round(rx * 0.09));
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"`
    + ` fill="#274b3a" opacity=".30"/>`;
}

export function rootTail(root) {
  // The root third of the graft: one thick vine curling up behind
  // the body, ending in a single big leaf. Stroke width does the
  // work that forty scratch lines used to pretend to do.
  const curl = 'M118 214 C44 224 20 152 46 96 C64 56 112 44 134 76';
  const vine = `<path d="${curl}" fill="none" stroke="${root.color}"`
    + ` stroke-width="34" stroke-linecap="round"/>`;
  const shade = `<path d="M118 226 C52 234 30 168 50 116" fill="none"`
    + ` stroke="${root.dark}" stroke-width="10" stroke-linecap="round"`
    + ` opacity=".45"/>`;
  const leaf = `<path d="M134 76 Q104 34 142 14 Q168 48 134 76Z"`
    + ` fill="${root.light}" stroke="${root.dark}" stroke-width="4"`
    + ` stroke-linejoin="round"/>`;
  return vine + shade + leaf;
}

export function spineThorns(body) {
  // Five thorns, each one flat triangle, marching hip to shoulder.
  // Big enough to read at 300px wide, which is the jury's size.
  const ridge = [
    [126, 96, 34],
    [168, 82, 44],
    [214, 76, 50],
    [260, 78, 46],
    [302, 88, 36],
  ];
  return ridge.map(([x, y, h]) =>
    `<path d="M ${x - 17} ${y + 16} L ${x - 6} ${y - h} L ${x + 19} ${y + 12} Z"`
    + ` fill="${body.dark}" stroke="${body.dark}" stroke-width="4"`
    + ` stroke-linejoin="round"/>`).join('');
}

export function graftSeam(x, top, bottom, lean) {
  // Where two grafted parts meet: one dashed cream curve and three
  // buttons. This is the mechanic made visible, so it stays bold
  // while everything decorative around it was removed.
  const mid = Math.round((top + bottom) / 2);
  const curve = `M ${x} ${top} Q ${x + lean} ${mid} ${x} ${bottom}`;
  const stitch = `<path d="${curve}" fill="none" stroke="#fff3d6"`
    + ` stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>`;
  const spots = [0.22, 0.5, 0.78].map(t => {
    const y = Math.round(top + (bottom - top) * t);
    const bx = Math.round(x + lean * Math.sin(t * Math.PI) * 0.9);
    return [bx, y];
  });
  const buttons = spots.map(([bx, by], i) =>
    `<circle cx="${bx}" cy="${by}" r="8"`
    + ` fill="${i % 2 ? '#e8b13c' : '#c22e4a'}"`
    + ` stroke="#4a2c14" stroke-width="3"/>`).join('');
  return stitch + buttons;
}

export function flatOutline(color) {
  // The one outline rule for every big shape in the clean figure:
  // a thick dark edge, round joins, no thin scratch strokes.
  return `stroke="${color}" stroke-width="5" stroke-linejoin="round"`;
}
