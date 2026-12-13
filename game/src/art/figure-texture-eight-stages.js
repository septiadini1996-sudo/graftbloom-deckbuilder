// Figure texture, eight additive stages over every actor:
// 1 cross-hatched grain across the beast shard plates, bark not plastic,
// 2 leaf veins and dew beads sitting on those plates,
// 3 cracked earth and kicked stones under the clawed feet,
// 4 saliva strands and tooth shine inside the snarling jaw,
// 5 petal veins on the crown flowers and shadow inside the ear,
// 6 bark rings and leaf veins along the root tail curl,
// 7 keeper apron tools, hat-band stitching and a seed-pouch knot,
// 8 foe scar stitching, nose shine and toe lines on the paws.
// Figures only: no score, RNG, HUD layout, palette or scene is touched.
function plateGrain(body) {
  const rows = [
    'M138 132 l34 -10 M146 146 l36 -12 M190 124 l38 -10 M198 140 l40 -12',
    'M246 122 l38 -10 M254 138 l40 -12 M294 132 l32 -8 M300 148 l30 -10',
    'M158 186 l34 -10 M166 200 l34 -12 M216 178 l38 -10 M224 194 l38 -12',
    'M268 182 l34 -10 M274 196 l32 -12',
  ];
  const dark = rows.map(d => `<path d="${d}" fill="none" stroke="${body.dark}"`
    + ` stroke-width="2.4" stroke-linecap="round" opacity=".38"/>`).join('');
  const cross = `<path d="M150 120 l18 26 M206 112 l18 28 M262 112 l18 28`
    + ` M306 120 l14 24 M186 172 l16 26 M244 168 l16 26 M292 174 l14 22"`
    + ` fill="none" stroke="${body.light}" stroke-width="2.2"`
    + ` stroke-linecap="round" opacity=".45"/>`;
  return dark + cross;
}
function plateVeins(body) {
  const veins = [[168, 128], [222, 120], [276, 124], [196, 182], [252, 180]]
    .map(([x, y]) => `<path d="M${x - 16} ${y + 8} Q ${x} ${y - 6} ${x + 18} ${y + 4}"`
      + ` fill="none" stroke="${body.light}" stroke-width="2.6"`
      + ` stroke-linecap="round" opacity=".65"/>`
      + `<path d="M${x} ${y} l-6 -9 M${x + 4} ${y + 1} l4 -10"`
      + ` stroke="${body.light}" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>`)
    .join('');
  const dew = [[182, 140], [238, 132], [292, 140], [212, 194], [266, 192]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#bfe6ff" opacity=".9"/>`
      + `<circle cx="${x - 1}" cy="${y - 1.2}" r="1.2" fill="#ffffff"/>`).join('');
  return veins + dew;
}
function crackedEarth() {
  const cracks = `<path d="M104 288 l22 -5 l14 7 M140 290 l18 -8 l16 5`
    + ` M262 288 l22 -6 l15 7 M300 290 l18 -8 l17 5"`
    + ` fill="none" stroke="#274b3a" stroke-width="2.6"`
    + ` stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>`;
  const stones = [[118, 284, 5], [168, 292, 4], [282, 284, 5], [330, 292, 4]]
    .map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r + 2}" ry="${r * .62}"`
      + ` fill="#8a9a8e" opacity=".8"/>`
      + `<ellipse cx="${x - 1.5}" cy="${y - 1.4}" rx="${r * .55}" ry="${r * .3}"`
      + ` fill="#c9d6c4" opacity=".85"/>`).join('');
  const dust = [[96, 276], [344, 276]].map(([x, y]) =>
    `<circle cx="${x}" cy="${y}" r="5" fill="#e8dcc0" opacity=".5"/>`
    + `<circle cx="${x + 9}" cy="${y - 5}" r="3.6" fill="#e8dcc0" opacity=".42"/>`).join('');
  return cracks + stones + dust;
}
function jawDetail(crown) {
  const saliva = `<path d="M392 168 q2 12 -3 20 M410 166 q3 10 -1 17"`
    + ` fill="none" stroke="#cfeeff" stroke-width="2.6"`
    + ` stroke-linecap="round" opacity=".85"/>`
    + `<circle cx="388" cy="191" r="2.6" fill="#cfeeff" opacity=".9"/>`
    + `<circle cx="408" cy="186" r="2.2" fill="#cfeeff" opacity=".9"/>`;
  const teeth = `<path d="M380 158 l4 10 M398 157 l4 10 M416 158 l3 8"`
    + ` stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>`;
  const lip = `<path d="M366 152 q26 -8 52 2" fill="none" stroke="${crown.dark}"`
    + ` stroke-width="4" stroke-linecap="round" opacity=".6"/>`;
  return saliva + teeth + lip;
}
function crownDetail(crown) {
  const petals = [[356, 52], [384, 42], [410, 54]].map(([x, y]) =>
    `<path d="M${x} ${y} l-8 -9 M${x} ${y} l0 -12 M${x} ${y} l8 -9"`
    + ` stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity=".65"/>`)
    .join('');
  const earShade = `<path d="M344 78 L338 34 L362 58 L360 86Z"`
    + ` fill="${crown.dark}" opacity=".38"/>`
    + `<path d="M342 70 L340 42" stroke="${crown.light}" stroke-width="3"`
    + ` stroke-linecap="round" opacity=".8"/>`;
  const cheekFur = `<path d="M336 132 l-18 8 l16 6 l-14 10 l20 2"`
    + ` fill="none" stroke="${crown.dark}" stroke-width="3.4"`
    + ` stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>`;
  return petals + earShade + cheekFur;
}
function rootBark(root) {
  const bark = `<path d="M52 178 q16 8 30 2 M38 138 q14 10 30 6`
    + ` M46 96 q16 4 28 -6 M78 62 q14 -2 24 -14"`
    + ` fill="none" stroke="${root.dark}" stroke-width="3.2"`
    + ` stroke-linecap="round" opacity=".55"/>`;
  const veins = [[66, 196], [44, 118], [96, 52]].map(([x, y]) =>
    `<path d="M${x} ${y} q10 -8 22 -6 M${x + 6} ${y - 3} l3 -8"`
    + ` fill="none" stroke="${root.light}" stroke-width="2.2"`
    + ` stroke-linecap="round" opacity=".75"/>`).join('');
  const thornShade = `<path d="M30 148 l-8 -2 M40 92 l-8 -6 M80 44 l-4 -9"`
    + ` stroke="#223d1c" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;
  return bark + veins + thornShade;
}
export function beastTexture(crown, body, root) {
  return `<g pointer-events="none">${crackedEarth()}${plateGrain(body)}`
    + `${plateVeins(body)}${rootBark(root)}${crownDetail(crown)}`
    + `${jawDetail(crown)}</g>`;
}
export function keeperTexture() {
  const tools = `<path d="M50 112 l-3 12 M58 112 l0 13 M66 112 l3 12"`
    + ` stroke="#7a4a21" stroke-width="2.6" stroke-linecap="round"/>`
    + `<circle cx="47" cy="110" r="2.6" fill="#ffd166"/>`
    + `<circle cx="58" cy="110" r="2.6" fill="#ff8fb3"/>`
    + `<circle cx="69" cy="110" r="2.6" fill="#8fce6e"/>`;
  const hatBand = `<path d="M28 36 q28 -9 56 0" fill="none" stroke="#ffd166"`
    + ` stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>`
    + `<circle cx="56" cy="30" r="3" fill="#ffd166"/>`;
  const knot = `<path d="M58 104 q-8 -8 -14 -4 q8 8 14 4 M58 104 q8 -8 14 -4`
    + ` q-8 8 -14 4" fill="#d96a7e" opacity=".9"/>`;
  const apronGrain = `<path d="M44 92 h24 M44 118 h24" stroke="#d9a45c"`
    + ` stroke-width="1.8" stroke-dasharray="3 4" opacity=".8"/>`;
  return `<g pointer-events="none">${apronGrain}${tools}${knot}${hatBand}</g>`;
}
export function foeTexture(foe, torn) {
  const scar = torn
    ? `<path d="M30 58 l14 10 M34 56 l2 10 M41 60 l2 10" fill="none"`
      + ` stroke="#fff3d6" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>`
    : `<path d="M30 58 l12 8" fill="none" stroke="${foe.light}"`
      + ` stroke-width="2.4" stroke-linecap="round" opacity=".7"/>`;
  const nose = `<ellipse cx="53" cy="69" rx="3" ry="1.8" fill="#ffffff"`
    + ` opacity=".8" transform="rotate(20 53 69)"/>`;
  const toes = `<path d="M30 96 l0 5 M38 97 l0 5 M72 97 l0 5 M80 96 l0 5"`
    + ` stroke="#173626" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>`;
  const furGrain = `<path d="M30 40 q-4 14 0 28 M82 40 q4 14 0 28`
    + ` M40 30 q-2 10 0 20 M72 30 q2 10 0 20" fill="none"`
    + ` stroke="${foe.dark}" stroke-width="2.2" stroke-linecap="round" opacity=".42"/>`;
  return `<g pointer-events="none">${furGrain}${scar}${nose}${toes}</g>`;
}
