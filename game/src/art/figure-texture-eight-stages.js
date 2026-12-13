// Clean silhouette accents: ears, ruff, flowers, one leaf.
// Texture is deleted. Cross-hatch, bark grain, dew and veins were
// the scribble Cio named, so none of them survive this rewrite.
// What remains are the few big accents a silhouette actually needs:
// 1 one big ear per family, flat, with one flat inner shape,
// 2 a cheek ruff of three large triangles where head meets body,
// 3 crown flowers, three flat blooms, petals as plain ellipses,
// 4 one leaf shape for tails and card icons, no vein line on it.
// If an accent cannot be seen at 300px wide, it does not belong.

export function earShape(kind, part, flip) {
  // Ears carry the family: point, round, long, horn or antler.
  // Each is one silhouette plus at most one inner flat shape.
  const s = flip ? -1 : 1;
  if (kind === 'round') {
    return `<circle cx="0" cy="0" r="19" fill="${part.color}"/>`
      + `<circle cx="0" cy="3" r="10" fill="#f4a7b9"/>`;
  }
  if (kind === 'long') {
    return `<path d="M-10 10 Q ${-16 * s} -46 ${6 * s} -62`
      + ` Q ${22 * s} -32 12 12Z" fill="${part.color}"/>`
      + `<path d="M-2 2 Q ${-6 * s} -32 ${6 * s} -46`
      + ` Q ${14 * s} -24 7 4Z" fill="#f4a7b9"/>`;
  }
  if (kind === 'horn') {
    return `<path d="M-14 10 Q -34 -26 -8 -48 Q 4 -20 12 8Z"`
      + ` fill="#f3e2bd"/>`;
  }
  if (kind === 'antler') {
    return `<path d="M0 10 Q -8 -38 -30 -56 M-9 -30 Q -30 -36 -42 -52`
      + ` M-4 -44 Q 6 -62 -4 -78" fill="none" stroke="#8a5a33"`
      + ` stroke-width="8" stroke-linecap="round"/>`;
  }
  return `<path d="M-19 14 L ${-26 * s} -50 L ${12 * s} -68`
    + ` L ${24 * s} -18 L 17 16Z" fill="${part.color}"/>`
    + `<path d="M-8 6 L ${-13 * s} -36 L ${9 * s} -52`
    + ` L ${14 * s} -13 L 8 8Z" fill="#8e2f35"/>`;
}

export function cheekRuff(part) {
  // Three large triangles down the back of the jaw. The ruff is
  // part of the silhouette, so it is drawn big and left flat.
  const spikes = [
    'M330 96 L292 116 L326 132Z',
    'M326 136 L288 154 L324 170Z',
    'M330 174 L296 196 L334 204Z',
  ];
  return spikes.map(d =>
    `<path d="${d}" fill="${part.dark}"/>`).join('');
}

export function flatFlower(x, y, r, petal) {
  // One bloom: five plain petal ellipses and a gold centre.
  // No vein, no highlight dot, no sparkle. Flat is the finish.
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

export function crownFlowers() {
  // The crown of blooms the beast tears off its foes, worn big
  // on its own head so the mechanic is visible before the banner.
  return flatFlower(348, 40, 10, '#c22e4a')
    + flatFlower(380, 28, 11, '#e8b13c')
    + flatFlower(410, 42, 9, '#7a3b8f');
}

export function bigLeaf(x, y, size, turn, fill) {
  // One leaf, one shape. The vein line that used to cross it
  // was exactly the kind of scratch this rewrite removes.
  const d = `M0 0 Q ${size} ${-size} ${size * 2.1} 0`
    + ` Q ${size} ${size * 0.6} 0 0Z`;
  return `<path d="${d}" fill="${fill}"`
    + ` transform="translate(${x} ${y}) rotate(${turn})"/>`;
}
