// Figure depth, eight additive stages over every actor:
// 1 a darker contact crescent locks the beast to the ground,
// 2 warm backlight follows the spine, crown and root-tail silhouette,
// 3 bevel highlights separate the overlapping bark plates,
// 4 a shadowed throat mane pushes the snarling head forward,
// 5 brow, eye and jaw accents sharpen the expression at jury size,
// 6 claw grooves and paw shadows give the feet real weight,
// 7 sap beads and leaf veins make the root tail feel alive,
// 8 keeper and foes receive the same grounding and edge light.
// Figures only: score, RNG, HUD layout, palette and scene stay untouched.
function contactCrescent() {
  return `<ellipse cx="226" cy="286" rx="174" ry="12" fill="#102b20" opacity=".28"/>`
    + `<path d="M82 282 Q226 304 370 282" fill="none" stroke="#0d241b"`
    + ` stroke-width="5" stroke-linecap="round" opacity=".28"/>`
    + [[128, 284], [176, 290], [286, 290], [330, 284]].map(([x, y]) =>
      `<ellipse cx="${x}" cy="${y}" rx="30" ry="5" fill="#0d241b" opacity=".24"/>`).join('');
}
function silhouetteLight(body, root) {
  return `<path d="M104 158 L126 116 L184 96 L270 90 L338 108 L362 138"`
    + ` fill="none" stroke="#fff0a8" stroke-width="4" stroke-linecap="round" opacity=".72"/>`
    + `<path d="M326 96 L344 58 L382 44 L414 66 L426 102"`
    + ` fill="none" stroke="#ffe9a8" stroke-width="3.6" stroke-linecap="round" opacity=".78"/>`
    + `<path d="M54 190 C34 148 48 94 92 70 C116 58 140 70 142 92"`
    + ` fill="none" stroke="${root.light}" stroke-width="4" stroke-linecap="round" opacity=".58"/>`
    + `<path d="M122 210 L102 188 M338 190 L354 154" stroke="${body.light}"`
    + ` stroke-width="4" stroke-linecap="round" opacity=".5"/>`;
}
function plateBevels(body) {
  const edges = [
    'M128 128 L174 108 L216 118', 'M202 112 L254 102 L298 114',
    'M116 170 L164 148 L210 158', 'M196 152 L252 140 L302 152',
    'M142 208 L194 190 L244 198', 'M232 192 L286 184 L322 198',
  ];
  return edges.map(d => `<path d="${d}" fill="none" stroke="${body.light}"`
    + ` stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity=".62"/>`).join('')
    + `<path d="M132 140 L178 122 M214 126 L268 116 M148 184 L202 166`
    + ` M242 168 L296 160" stroke="${body.dark}" stroke-width="2.6"`
    + ` stroke-linecap="round" opacity=".42"/>`;
}
function throatMane(crown) {
  return `<path d="M318 126 L292 146 L314 150 L288 172 L316 176`
    + ` L292 202 L326 198 L330 156Z" fill="${crown.dark}" opacity=".72"/>`
    + `<path d="M322 132 L304 148 M320 158 L300 174 M322 184 L304 198"`
    + ` stroke="${crown.light}" stroke-width="3" stroke-linecap="round" opacity=".62"/>`
    + `<path d="M332 116 q18 34 8 76" fill="none" stroke="#173626"`
    + ` stroke-width="5" stroke-linecap="round" opacity=".3"/>`;
}
function expressionAccents(crown) {
  return `<path d="M342 84 L398 106" stroke="#fff0a8" stroke-width="3.4"`
    + ` stroke-linecap="round" opacity=".86"/>`
    + `<circle cx="364" cy="112" r="3" fill="#ffffff"/>`
    + `<path d="M348 126 L384 134" stroke="${crown.dark}" stroke-width="3"`
    + ` stroke-linecap="round" opacity=".58"/>`
    + `<path d="M368 164 Q396 174 422 160" fill="none" stroke="#ffb3a7"`
    + ` stroke-width="3" stroke-linecap="round" opacity=".72"/>`
    + `<path d="M404 128 q10 2 16 10" fill="none" stroke="#ffffff"`
    + ` stroke-width="2.6" stroke-linecap="round" opacity=".8"/>`;
}
function weightedFeet() {
  const feet = [[132, 280], [302, 280], [168, 282], [326, 282]];
  return feet.map(([x, y]) =>
    `<ellipse cx="${x}" cy="${y + 7}" rx="27" ry="5" fill="#0d241b" opacity=".3"/>`
    + `<path d="M${x - 18} ${y} l-8 8 M${x} ${y + 1} l-4 9 M${x + 17} ${y} l0 9"`
    + ` stroke="#173626" stroke-width="2.4" stroke-linecap="round" opacity=".48"/>`).join('');
}
function livingRoot(root) {
  const sap = [[58, 166], [42, 122], [70, 82], [112, 62], [132, 96]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.8" fill="#ffd166" opacity=".9"/>`
      + `<circle cx="${x - 1.2}" cy="${y - 1.4}" r="1.3" fill="#fff7d6"/>`).join('');
  const veins = `<path d="M48 178 q18 8 34 0 M36 132 q18 12 38 8`
    + ` M58 86 q20 0 34 14 M104 58 q16 6 24 20" fill="none"`
    + ` stroke="${root.light}" stroke-width="2.6" stroke-linecap="round" opacity=".72"/>`;
  return veins + sap;
}
export function beastDepth(crown, body, root) {
  return `<g pointer-events="none">${contactCrescent()}${silhouetteLight(body, root)}`
    + `${plateBevels(body)}${throatMane(crown)}${livingRoot(root)}`
    + `${weightedFeet()}${expressionAccents(crown)}</g>`;
}
export function keeperDepth() {
  return `<g pointer-events="none">`
    + `<ellipse cx="56" cy="165" rx="44" ry="6" fill="#102b20" opacity=".3"/>`
    + `<path d="M28 38 Q56 24 84 38" fill="none" stroke="#fff0a8"`
    + ` stroke-width="3" stroke-linecap="round" opacity=".85"/>`
    + `<path d="M32 68 C26 98 30 124 38 140 M80 68 C88 96 86 122 78 140"`
    + ` fill="none" stroke="#ffe0a3" stroke-width="3" stroke-linecap="round" opacity=".62"/>`
    + `<path d="M42 78 L74 78 M40 104 L76 104" stroke="#d9a45c"`
    + ` stroke-width="2" stroke-dasharray="4 4" opacity=".72"/>`
    + `<path d="M34 156 h48 M38 162 h40" stroke="#2b1d2e" stroke-width="2.4"`
    + ` stroke-linecap="round" opacity=".42"/></g>`;
}
export function foeDepth(foe, torn) {
  const crownLight = torn
    ? `<path d="M36 24 Q56 14 76 24" fill="none" stroke="#fff7d6"`
      + ` stroke-width="3" stroke-linecap="round" opacity=".9"/>`
    : `<path d="M34 18 Q56 6 78 18" fill="none" stroke="#fff0a8"`
      + ` stroke-width="3" stroke-linecap="round" opacity=".85"/>`;
  return `<g pointer-events="none">`
    + `<ellipse cx="56" cy="101" rx="46" ry="5" fill="#102b20" opacity=".3"/>`
    + crownLight
    + `<path d="M26 48 L36 28 L56 22 L80 30 L90 50" fill="none"`
    + ` stroke="${foe.light}" stroke-width="3" stroke-linecap="round" opacity=".72"/>`
    + `<path d="M30 72 q-4 14 2 24 M82 72 q4 14 -2 24" fill="none"`
    + ` stroke="${foe.dark}" stroke-width="3" stroke-linecap="round" opacity=".48"/>`
    + `<path d="M24 98 h28 M62 98 h28" stroke="#0d241b" stroke-width="2.4"`
    + ` stroke-linecap="round" opacity=".42"/></g>`;
}
