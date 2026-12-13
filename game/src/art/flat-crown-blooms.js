// Flat crown blooms: the crown that gets torn off, drawn clean.
// The crown is the mechanic's visible prize, so it is drawn big:
// 1 a bloom row of three flat flowers on a green arc,
// 2 the flying crown, arc and blooms together, no sparkle trail,
// 3 a torn stitch row where the crown used to sit on a foe,
// 4 a planted sprout, two leaves and a bud, for the bloom promise.
// Every bloom is five plain petals and a gold centre. The old
// crown carried shine lines and glow; all of that is deleted,
// because a prize the jury must see should be shape, not effect.

export function flatBloom(x, y, r, petal) {
  // One bloom at any size: five petals, gold centre, flat.
  const petals = [0, 72, 144, 216, 288].map(a => {
    const rad = (a * Math.PI) / 180;
    const px = (x + Math.cos(rad) * r).toFixed(1);
    const py = (y + Math.sin(rad) * r).toFixed(1);
    return `<ellipse cx="${px}" cy="${py}" rx="${r}"`
      + ` ry="${(r * 0.62).toFixed(1)}" fill="${petal}"`
      + ` transform="rotate(${a} ${px} ${py})"/>`;
  }).join('');
  const core = `<circle cx="${x}" cy="${y}" r="${(r * 0.55).toFixed(1)}"`
    + ` fill="#ffd166"/>`;
  return `<g>${petals}${core}</g>`;
}

export function crownBloomRow(colours) {
  // Three blooms in a row, middle one largest, crown colours.
  const [a, b, c] = colours;
  return flatBloom(36, 22, 8, a)
    + flatBloom(56, 14, 9, b)
    + flatBloom(76, 22, 8, c);
}

export function flyingCrown(color) {
  // The torn crown in the air: one green arc, three blooms.
  const arc = `<path d="M8 36 Q36 10 64 36" fill="none"`
    + ` stroke="#2e9e5b" stroke-width="6" stroke-linecap="round"/>`;
  return arc
    + flatBloom(14, 30, 8, color)
    + flatBloom(36, 18, 9, color)
    + flatBloom(58, 30, 8, color);
}

export function tornStitchRow() {
  // Wide cream stitches where a crown was torn away. Three bars,
  // plain and large, so the torn state reads before any label.
  const bars = [34, 50, 66].map(x =>
    `<path d="M ${x} 24 L ${x + 8} 36" stroke="#fff3d6"`
    + ` stroke-width="6" stroke-linecap="round"/>`).join('');
  return bars;
}

export function plantedSprout(x, y) {
  // A planted part sprouting: stem, two leaves, one bud.
  // This is the bloom-two-rooms-later promise in one shape.
  const stem = `<path d="M ${x} ${y} Q ${x} ${y - 16} ${x + 2} ${y - 26}"`
    + ` fill="none" stroke="#2e9e5b" stroke-width="5"`
    + ` stroke-linecap="round"/>`;
  const leafL = `<path d="M ${x} ${y - 14} Q ${x - 18} ${y - 22}`
    + ` ${x - 20} ${y - 34} Q ${x - 4} ${y - 30} ${x} ${y - 14}Z"`
    + ` fill="#5da653"/>`;
  const leafR = `<path d="M ${x + 2} ${y - 20} Q ${x + 20} ${y - 28}`
    + ` ${x + 22} ${y - 40} Q ${x + 6} ${y - 36} ${x + 2} ${y - 20}Z"`
    + ` fill="#3f7d4a"/>`;
  const bud = flatBloom(x + 2, y - 34, 7, '#ff8fb3');
  return stem + leafL + leafR + bud;
}
