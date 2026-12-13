// Figure weight, eight additive stages over every actor:
// 1 ink edge under the beast silhouette, so the outline carries weight,
// 2 chest mane tufts where crown meets body, the graft made shaggy,
// 3 amber fissures glowing along both graft seams, alive not sewn flat,
// 4 hatch striations over shoulder and hindquarter muscle,
// 5 ember eye, brow shadow and gum shadow deepening the snarl,
// 6 root-tail growth rings and sap beads along the curl,
// 7 keeper coat folds, hair rim, boot shine and a harder scissor glint,
// 8 foe bandage flap, claw shadows, ear rim and belly-stitch shade.
// Figures only: no score, RNG, HUD layout, palette or scene is touched.
function inkEdge(body) {
  return `<path d="M104 196 L124 128 L188 102 L286 96 L348 124 L354 176"`
    + ` fill="none" stroke="${body.dark}" stroke-width="7" stroke-linecap="round"`
    + ` stroke-linejoin="round" opacity=".35"/>`
    + `<path d="M126 222 L206 238 L304 224 L336 196" fill="none"`
    + ` stroke="#173626" stroke-width="6" stroke-linecap="round" opacity=".3"/>`;
}
function chestMane(crown, body) {
  const tufts = [[318, 120], [308, 148], [312, 178], [326, 202]].map(([x, y], i) =>
    `<path d="M${x} ${y} l-30 ${10 + i * 3} l24 8 l-18 14 l30 -4Z"`
    + ` fill="${i % 2 ? crown.dark : body.dark}" opacity=".8"/>`).join('');
  const tips = [[292, 134], [284, 164], [296, 194]].map(([x, y]) =>
    `<path d="M${x} ${y} l-14 8" stroke="${crown.light}" stroke-width="3"`
    + ` stroke-linecap="round" opacity=".8"/>`).join('');
  return tufts + tips;
}
function seamFissures() {
  const crownSeam = `<path d="M322 92 l-8 26 l10 18 l-9 26 l8 20 l-4 24"`
    + ` fill="none" stroke="#ffb02e" stroke-width="3.4" stroke-linecap="round"`
    + ` stroke-linejoin="round" opacity=".9"/>`;
  const rootSeam = `<path d="M128 104 l-9 28 l9 20 l-8 28 l7 22"`
    + ` fill="none" stroke="#ffb02e" stroke-width="3.2" stroke-linecap="round"`
    + ` stroke-linejoin="round" opacity=".85"/>`;
  const sparks = [[314, 118], [324, 162], [318, 204], [120, 132], [128, 180]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff3b0"/>`).join('');
  return crownSeam + rootSeam + sparks;
}
function muscleHatch(body) {
  const shoulder = [0, 1, 2, 3].map(i =>
    `<path d="M${292 + i * 9} ${132 + i * 4} q10 22 4 46" fill="none"`
    + ` stroke="${body.dark}" stroke-width="3" stroke-linecap="round" opacity=".45"/>`).join('');
  const hind = [0, 1, 2, 3].map(i =>
    `<path d="M${136 + i * 9} ${140 + i * 4} q-8 24 0 46" fill="none"`
    + ` stroke="${body.dark}" stroke-width="3" stroke-linecap="round" opacity=".4"/>`).join('');
  const lights = `<path d="M282 126 q16 24 10 52 M164 132 q-8 24 -2 50" fill="none"`
    + ` stroke="${body.light}" stroke-width="4" stroke-linecap="round" opacity=".55"/>`;
  return shoulder + hind + lights;
}
function snarlDepth(crown) {
  return `<ellipse cx="368" cy="120" rx="17" ry="9" fill="#ffb02e" opacity=".55"/>`
    + `<circle cx="370" cy="118" r="4.6" fill="#ffdf8a"/>`
    + `<path d="M342 84 L398 106 L394 118 L346 98Z" fill="${crown.dark}" opacity=".55"/>`
    + `<path d="M372 162 L420 158 L414 170 L378 172Z" fill="#3a1420" opacity=".65"/>`
    + `<path d="M384 184 q14 4 26 -4" fill="none" stroke="#8e2f35"`
    + ` stroke-width="4" stroke-linecap="round" opacity=".8"/>`;
}
function tailRings(root) {
  const rings = [[58, 176, 24], [42, 132, 30], [58, 92, 28], [96, 66, 22]]
    .map(([x, y, r]) => `<path d="M${x - r * .4} ${y - r * .5} q${r * .5} ${r * .4} ${r * .3} ${r}"`
      + ` fill="none" stroke="${root.dark}" stroke-width="3.4" stroke-linecap="round" opacity=".55"/>`).join('');
  const sap = [[66, 188], [48, 146], [70, 102], [108, 78]].map(([x, y]) =>
    `<circle cx="${x}" cy="${y}" r="3.8" fill="#ffd166" opacity=".9"/>`
    + `<circle cx="${x - 1.2}" cy="${y - 1.4}" r="1.4" fill="#fffbe8"/>`).join('');
  return rings + sap;
}
export function beastWeight(crown, body, root) {
  return `<g pointer-events="none">${inkEdge(body)}${muscleHatch(body)}`
    + `${tailRings(root)}${chestMane(crown, body)}${seamFissures()}`
    + `${snarlDepth(crown)}</g>`;
}
export function keeperWeight() {
  const folds = `<path d="M38 84 q-4 28 2 52 M72 84 q5 28 0 52 M50 140 q-2 10 0 18"`
    + ` fill="none" stroke="#b84e1e" stroke-width="3" stroke-linecap="round" opacity=".55"/>`
    + `<path d="M44 80 q-3 26 1 50" fill="none" stroke="#ffd9a0" stroke-width="3"`
    + ` stroke-linecap="round" opacity=".7"/>`;
  const hairRim = `<path d="M36 42 q-4 30 2 56 M76 42 q5 28 0 52" fill="none"`
    + ` stroke="#8a6a9e" stroke-width="3" stroke-linecap="round" opacity=".8"/>`
    + `<circle cx="48" cy="12" r="3" fill="#fff3b0" opacity=".9"/>`;
  const boots = `<path d="M34 158 h18 M68 158 h18" stroke="#c98a5e" stroke-width="3"`
    + ` stroke-linecap="round" opacity=".8"/>`;
  const glint = `<path d="M98 18 l2.4 7 7 2.4 -7 2.4 -2.4 7 -2.4 -7 -7 -2.4 7 -2.4Z"`
    + ` fill="#ffffff"/>`
    + `<circle cx="90" cy="42" r="11" fill="none" stroke="#fff3b0" stroke-width="2.4" opacity=".8"/>`;
  return `<g pointer-events="none">${folds}${hairRim}${boots}${glint}</g>`;
}
export function foeWeight(foe, torn) {
  const flap = torn
    ? `<path d="M70 30 l16 4 l-6 14 l-12 -6Z" fill="#e8dcc0" stroke="#d9c49a" stroke-width="1.8"/>`
      + `<path d="M74 34 l6 8" stroke="#d9a45c" stroke-width="2" stroke-dasharray="3 3"/>`
    : `<circle cx="56" cy="16" r="12" fill="#ffd166" opacity=".35"/>`;
  const clawShade = `<path d="M14 90 l14 4 M98 90 l-14 4" stroke="#173626"`
    + ` stroke-width="3.4" stroke-linecap="round" opacity=".45"/>`;
  const earRim = `<path d="M26 36 L22 14 M86 36 L90 14" stroke="#ffe9a8"`
    + ` stroke-width="3" stroke-linecap="round" opacity=".85"/>`;
  const bellyShade = `<path d="M40 88 q16 7 32 0 l-4 7 q-12 4 -24 0Z"`
    + ` fill="${foe.dark}" opacity=".35"/>`
    + `<path d="M44 76 q12 6 24 0" fill="none" stroke="#d9c49a" stroke-width="2.4"`
    + ` stroke-dasharray="4 4" opacity=".9"/>`;
  return `<g pointer-events="none">${bellyShade}${clawShade}${earRim}${flap}</g>`;
}
