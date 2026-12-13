// Figure presence, eight more additive stages over every actor:
// 1 cast shadows thrown down-right, so the sun has one direction,
// 2 grass blades and dust where feet actually meet the ground,
// 3 warm sun rim on crown head, keeper hat and foe ears,
// 4 cheek-ruff shading that pushes the snarling head forward,
// 5 thorn shadows falling across the moss shard plates,
// 6 tendon lines and claw glints on the bent powerful legs,
// 7 breath curls from the nostril, the snarl made visible,
// 8 seed motes and flower glow rings drifting off the grafts.
// Nothing here moves a number, a panel or a banner; figures only.
function grassTuft(x, y, s, tone) {
  const blades = [-14, -7, 0, 7, 14].map((lean, i) =>
    `<path d="M${x} ${y} q${lean * .4} ${-s} ${lean} ${-s * 1.5}" fill="none"`
    + ` stroke="${i % 2 ? tone : '#2e6b33'}" stroke-width="2.6" stroke-linecap="round"/>`).join('');
  return `<g opacity=".9">${blades}</g>`;
}
function dustPuff(x, y, r) {
  return `<g fill="#e8dcc0" opacity=".5">`
    + `<circle cx="${x}" cy="${y}" r="${r}"/>`
    + `<circle cx="${x + r * 1.5}" cy="${y + 2}" r="${r * .7}"/>`
    + `<circle cx="${x - r * 1.4}" cy="${y + 3}" r="${r * .55}"/></g>`;
}
function moteRing(x, y, r, tone) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${tone}"`
    + ` stroke-width="1.8" opacity=".55"/>`
    + `<circle cx="${x}" cy="${y}" r="2.2" fill="${tone}" opacity=".9"/>`;
}
export function beastPresence(crown, body, root) {
  const cast = `<path d="M118 286 L336 286 L392 300 L164 300Z" fill="#173626" opacity=".22"/>`
    + `<path d="M150 282 L320 282 L362 296 L186 296Z" fill="#173626" opacity=".18"/>`;
  const ground = grassTuft(126, 290, 9, body.light) + grassTuft(168, 292, 7, root.light)
    + grassTuft(282, 292, 8, body.light) + grassTuft(326, 290, 9, root.light)
    + dustPuff(112, 284, 6) + dustPuff(344, 284, 5);
  const sunRim = `<path d="M336 70 L376 50 L408 66" fill="none" stroke="#ffe9a8"`
    + ` stroke-width="5" stroke-linecap="round" opacity=".9"/>`
    + `<path d="M322 108 L332 76" stroke="#ffe9a8" stroke-width="4"`
    + ` stroke-linecap="round" opacity=".7"/>`;
  const ruff = `<path d="M330 128 l-22 10 20 8 M334 154 l-20 16 22 2 M342 178 l-14 18 20 -4"`
    + ` fill="none" stroke="${crown.dark}" stroke-width="5" stroke-linecap="round"`
    + ` stroke-linejoin="round" opacity=".65"/>`
    + `<path d="M336 122 l-16 8 M340 148 l-14 12" stroke="${crown.light}"`
    + ` stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
  const thornShade = [[150, 138], [196, 128], [244, 124], [290, 130]].map(([x, y]) =>
    `<path d="M${x} ${y} l26 18 l-30 4Z" fill="${body.dark}" opacity=".28"/>`).join('');
  const tendons = `<path d="M138 224 q10 24 4 48 M296 222 q8 24 2 48"`
    + ` fill="none" stroke="${body.dark}" stroke-width="3.4" stroke-linecap="round" opacity=".5"/>`
    + `<path d="M118 282 l-8 6 M288 282 l-8 6" stroke="#ffffff" stroke-width="2.4"`
    + ` stroke-linecap="round" opacity=".9"/>`;
  const breath = `<path d="M430 138 q14 -4 18 6 q3 9 -6 12 M428 156 q12 2 12 10"`
    + ` fill="none" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity=".55"/>`
    + `<path d="M376 186 q22 8 40 -2" fill="none" stroke="#3a1420" stroke-width="4"`
    + ` stroke-linecap="round" opacity=".5"/>`;
  const motes = moteRing(352, 40, 9, '#ffd166') + moteRing(404, 44, 7, '#ff8fb3')
    + moteRing(178, 84, 8, '#fff3b0') + moteRing(286, 96, 6, '#ffd166')
    + moteRing(84, 66, 7, root.light);
  return `<g pointer-events="none">${cast}${thornShade}${ground}${tendons}`
    + `${ruff}${sunRim}${breath}${motes}</g>`;
}
export function keeperPresence() {
  const cast = `<path d="M26 164 L88 164 L104 170 L40 170Z" fill="#173626" opacity=".24"/>`;
  const ground = grassTuft(30, 168, 6, '#8fce6e') + grassTuft(84, 168, 6, '#5da653')
    + dustPuff(24, 162, 4);
  const sunRim = `<path d="M28 32 q28 -16 56 0" fill="none" stroke="#ffe9a8"`
    + ` stroke-width="4" stroke-linecap="round" opacity=".9"/>`
    + `<path d="M32 66 q-6 34 0 68" fill="none" stroke="#ffd9a0" stroke-width="3.4"`
    + ` stroke-linecap="round" opacity=".7"/>`;
  const sparkle = `<path d="M96 22 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3Z" fill="#fff3b0"/>`
    + moteRing(14, 44, 6, '#ffd166') + moteRing(100, 84, 5, '#ff8fb3');
  return `<g pointer-events="none">${cast}${ground}${sunRim}${sparkle}</g>`;
}
export function foePresence(foe, torn) {
  const cast = `<path d="M18 100 L94 100 L108 104 L32 104Z" fill="#173626" opacity=".24"/>`;
  const ground = grassTuft(24, 103, 5, foe.light) + grassTuft(90, 103, 5, foe.light)
    + `<path d="M14 96 l14 4 M98 96 l-14 4" stroke="#274b3a" stroke-width="2.4"`
    + ` stroke-linecap="round" opacity=".6"/>`;
  const sunRim = `<path d="M28 40 q28 -18 56 0" fill="none" stroke="#ffe9a8"`
    + ` stroke-width="3.6" stroke-linecap="round" opacity=".85"/>`;
  const eyes = `<circle cx="43" cy="59" r="2.2" fill="#fffbe8"/>`
    + `<circle cx="69" cy="59" r="2.2" fill="#fffbe8"/>`
    + (torn ? moteRing(56, 12, 6, '#fff3d6') : moteRing(56, 8, 6, '#ffd166'));
  return `<g pointer-events="none">${cast}${ground}${sunRim}${eyes}</g>`;
}
