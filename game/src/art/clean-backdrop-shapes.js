// Clean backdrop shapes: hills, trees and clouds, flat and quiet.
// The cover backdrop follows the figure rule: big flat shapes,
// no texture, no small marks competing with the beast.
// What lives here:
// 1 two hill layers, plain sweeps of green across the stage,
// 2 round trees at both edges, trunk and three flat canopies,
// 3 two soft clouds, plain rounded bars in the sky,
// 4 a row of flat blooms along the hill foot, echoing the crown.
// The backdrop is scenery, not a second drawing. It stays calm
// so the big clean figures carry the whole frame, and the water
// of the interface never rises into the sky behind them.

export function hillLayers() {
  // Far hill pale, near hill deeper. Two sweeps, nothing else.
  const far = 'M0 118 Q180 38 380 92 T760 76 T1024 104'
    + ' L1024 190 L0 190Z';
  const near = 'M0 152 Q240 84 520 130 T1024 140 L1024 190 L0 190Z';
  return `<div class="hills"><svg viewBox="0 0 1024 190" width="100%"`
    + ` height="100%" preserveAspectRatio="none">`
    + `<path d="${far}" fill="#9fd08a" opacity=".75"/>`
    + `<path d="${near}" fill="#6fb46a"/></svg></div>`;
}

export function roundTree(left) {
  // One tree: brown trunk, three overlapping flat canopies.
  const trunk = `<path d="M26 56 L34 56 L37 86 L23 86Z" fill="#6b4429"/>`;
  const canopyMain = `<circle cx="30" cy="32" r="28" fill="#3f7d4a"/>`;
  const canopyLeft = `<circle cx="14" cy="44" r="16" fill="#5da653"/>`;
  const canopyRight = `<circle cx="46" cy="44" r="16" fill="#2e6b33"/>`;
  return `<div class="tree" style="left:${left}px;top:384px;`
    + `width:48px;height:70px"><svg viewBox="0 0 60 86" width="100%"`
    + ` height="100%">${trunk}${canopyMain}${canopyLeft}${canopyRight}`
    + `</svg></div>`;
}

export function softCloud(left, top, width) {
  // One plain cloud bar. No outline, no shading, no sparkle.
  return `<div class="cloud" style="left:${left}px;top:${top}px;`
    + `width:${width}px;height:30px"></div>`;
}

export function hillBloomRow() {
  // Flat blooms along the hill foot, spaced wide and quiet.
  // They echo the crown flowers without crowding the figures.
  const spots = [120, 300, 520, 720, 900];
  const colours = ['#ff8fb3', '#ffd166', '#c39bff', '#ff8fb3', '#ffd166'];
  const blooms = spots.map((x, i) => {
    const petals = [0, 72, 144, 216, 288].map(a => {
      const rad = (a * Math.PI) / 180;
      const px = (x + Math.cos(rad) * 7).toFixed(1);
      const py = (168 + Math.sin(rad) * 7).toFixed(1);
      return `<ellipse cx="${px}" cy="${py}" rx="7" ry="4.5"`
        + ` fill="${colours[i]}" transform="rotate(${a} ${px} ${py})"/>`;
    }).join('');
    return `<g>${petals}<circle cx="${x}" cy="168" r="4"`
      + ` fill="#fff3d6"/></g>`;
  }).join('');
  return `<div class="hills"><svg viewBox="0 0 1024 190" width="100%"`
    + ` height="100%" preserveAspectRatio="none">${blooms}</svg></div>`;
}

export function hillGrassTufts() {
  // Big flat grass tufts along the near hill, three blades each.
  // Large triangles only: grass the jury can see, never scratch.
  const spots = [90, 250, 430, 610, 790, 940];
  const tufts = spots.map(x => {
    const blades = [-14, 0, 14].map(off =>
      `<path d="M ${x + off} 186 L ${x + off + 6} 158`
      + ` L ${x + off + 13} 186Z" fill="#3f7d4a"/>`).join('');
    return `<g>${blades}</g>`;
  }).join('');
  return `<div class="hills"><svg viewBox="0 0 1024 190" width="100%"`
    + ` height="100%" preserveAspectRatio="none">${tufts}</svg></div>`;
}

export function treeBlooms(left) {
  // Three flat blooms in each tree canopy, echoing the crown.
  const spots = [[22, 26], [40, 38], [28, 48]];
  const colours = ['#ff8fb3', '#ffd166', '#ff8fb3'];
  const blooms = spots.map(([x, y], i) => {
    const petals = [0, 72, 144, 216, 288].map(a => {
      const rad = (a * Math.PI) / 180;
      const px = (x + Math.cos(rad) * 5).toFixed(1);
      const py = (y + Math.sin(rad) * 5).toFixed(1);
      return `<ellipse cx="${px}" cy="${py}" rx="5" ry="3.2"`
        + ` fill="${colours[i]}" transform="rotate(${a} ${px} ${py})"/>`;
    }).join('');
    return `<g>${petals}<circle cx="${x}" cy="${y}" r="2.8"`
      + ` fill="#fff3d6"/></g>`;
  }).join('');
  return `<div class="tree" style="left:${left}px;top:384px;`
    + `width:48px;height:70px"><svg viewBox="0 0 60 86" width="100%"`
    + ` height="100%">${blooms}</svg></div>`;
}

export function flatSun() {
  // One big flat sun disc high in the sky, no rays, no glow.
  // A single warm shape the eye can rest on behind the figures.
  return `<div class="hills"><svg viewBox="0 0 1024 190" width="100%"`
    + ` height="100%" preserveAspectRatio="none">`
    + `<circle cx="880" cy="34" r="30" fill="#ffd166"/>`
    + `<circle cx="880" cy="34" r="21" fill="#ffe29a"/>`
    + `</svg></div>`;
}

export function distantBirds() {
  // Two distant birds as plain wing arcs in the sky. Big enough
  // to read, quiet enough to leave the figures alone.
  const birds = [[300, 44], [356, 30], [640, 52]].map(([x, y]) =>
    `<path d="M ${x - 16} ${y} Q ${x - 6} ${y - 10} ${x} ${y}"`
    + ` fill="none" stroke="#3a5a7a" stroke-width="4"`
    + ` stroke-linecap="round"/>`
    + `<path d="M ${x} ${y} Q ${x + 6} ${y - 10} ${x + 16} ${y}"`
    + ` fill="none" stroke="#3a5a7a" stroke-width="4"`
    + ` stroke-linecap="round"/>`).join('');
  return `<div class="hills"><svg viewBox="0 0 1024 190" width="100%"`
    + ` height="100%" preserveAspectRatio="none">${birds}</svg></div>`;
}

export function gardenFence() {
  // A low garden fence along the hill foot: plain posts and one
  // rail, flat brown shapes the figures stand in front of.
  const posts = [60, 180, 300, 420, 540, 660, 780, 900].map(x =>
    `<rect x="${x}" y="104" width="10" height="36" rx="3"`
    + ` fill="#8a5a33"/>`).join('');
  const rail = `<rect x="40" y="116" width="944" height="8" rx="4"`
    + ` fill="#a06a3a"/>`;
  return `<div class="hills"><svg viewBox="0 0 1024 190" width="100%"`
    + ` height="100%" preserveAspectRatio="none">${rail}${posts}`
    + `</svg></div>`;
}

export function cleanBackdrop() {
  // The whole backdrop assembled: sun, birds, clouds, hills, trees.
  return flatSun()
    + distantBirds()
    + softCloud(150, 84, 118)
    + softCloud(560, 70, 92)
    + hillLayers()
    + gardenFence()
    + hillBloomRow()
    + hillGrassTufts()
    + roundTree(4)
    + roundTree(972)
    + treeBlooms(4)
    + treeBlooms(972);
}
