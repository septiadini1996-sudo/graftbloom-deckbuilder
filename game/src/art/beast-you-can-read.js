// The grafted beast, drawn big enough to read at contact-sheet size.
// Eight figure stages live here: a quadruped silhouette with four
// planted legs, a neck that truly joins crown to body, a muzzle with
// ear variants per crown family, graft seams with buttons where the
// three parts were sewn, a mossy back with tufts and sprouts, a root
// tail that curls and flowers, a stitched belly, and part icons that
// show head, torso and root as three different shapes.
let uid = 0;
function ears(kind, c, x, y, s) {
  if (kind === 'long') return `<ellipse cx="${x - 14 * s}" cy="${y - 34 * s}" rx="${9 * s}" ry="${34 * s}" fill="${c.color}" stroke="${c.dark}" stroke-width="${3 * s}" transform="rotate(-14 ${x - 14 * s} ${y - 34 * s})"/><ellipse cx="${x + 16 * s}" cy="${y - 36 * s}" rx="${9 * s}" ry="${36 * s}" fill="${c.color}" stroke="${c.dark}" stroke-width="${3 * s}" transform="rotate(10 ${x + 16 * s} ${y - 36 * s})"/><ellipse cx="${x - 14 * s}" cy="${y - 34 * s}" rx="${4 * s}" ry="${24 * s}" fill="#ffb3c7"/><ellipse cx="${x + 16 * s}" cy="${y - 36 * s}" rx="${4 * s}" ry="${26 * s}" fill="#ffb3c7"/>`;
  if (kind === 'horn') return `<path d="M${x - 26 * s} ${y - 18 * s} q${-20 * s} ${-26 * s} ${-6 * s} ${-44 * s} q${16 * s} ${10 * s} ${18 * s} ${34 * s}Z" fill="#fff3d6" stroke="${c.dark}" stroke-width="${3 * s}"/><path d="M${x + 24 * s} ${y - 22 * s} q${6 * s} ${-30 * s} ${26 * s} ${-38 * s} q${2 * s} ${22 * s} ${-12 * s} ${38 * s}Z" fill="#fff3d6" stroke="${c.dark}" stroke-width="${3 * s}"/>`;
  if (kind === 'antler') return `<path d="M${x - 18 * s} ${y - 24 * s} q${-14 * s} ${-30 * s} ${-30 * s} ${-40 * s} M${x - 26 * s} ${y - 42 * s} q${-16 * s} ${-4 * s} ${-24 * s} ${-18 * s} M${x + 14 * s} ${y - 28 * s} q${2 * s} ${-34 * s} ${18 * s} ${-48 * s} M${x + 24 * s} ${y - 50 * s} q${14 * s} ${-10 * s} ${16 * s} ${-26 * s}" fill="none" stroke="#8a5a33" stroke-width="${6 * s}" stroke-linecap="round"/>`;
  if (kind === 'round') return `<circle cx="${x - 30 * s}" cy="${y - 26 * s}" r="${15 * s}" fill="${c.color}" stroke="${c.dark}" stroke-width="${3 * s}"/><circle cx="${x + 28 * s}" cy="${y - 30 * s}" r="${15 * s}" fill="${c.color}" stroke="${c.dark}" stroke-width="${3 * s}"/><circle cx="${x - 30 * s}" cy="${y - 26 * s}" r="${7 * s}" fill="#ffb3c7"/><circle cx="${x + 28 * s}" cy="${y - 30 * s}" r="${7 * s}" fill="#ffb3c7"/>`;
  return `<path d="M${x - 34 * s} ${y - 14 * s} L${x - 40 * s} ${y - 58 * s} L${x - 6 * s} ${y - 34 * s}Z" fill="${c.color}" stroke="${c.dark}" stroke-width="${3 * s}" stroke-linejoin="round"/><path d="M${x + 8 * s} ${y - 36 * s} L${x + 30 * s} ${y - 66 * s} L${x + 40 * s} ${y - 22 * s}Z" fill="${c.color}" stroke="${c.dark}" stroke-width="${3 * s}" stroke-linejoin="round"/><path d="M${x - 30 * s} ${y - 22 * s} L${x - 33 * s} ${y - 44 * s} L${x - 16 * s} ${y - 30 * s}Z" fill="#ffb3c7"/><path d="M${x + 18 * s} ${y - 34 * s} L${x + 28 * s} ${y - 52 * s} L${x + 32 * s} ${y - 28 * s}Z" fill="#ffb3c7"/>`;
}
function flower(x, y, r, petal) {
  let p = '';
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    p += `<circle cx="${(x + Math.cos(a) * r).toFixed(1)}" cy="${(y + Math.sin(a) * r).toFixed(1)}" r="${(r * 0.72).toFixed(1)}" fill="${petal}"/>`;
  }
  return p + `<circle cx="${x}" cy="${y}" r="${(r * 0.62).toFixed(1)}" fill="#ffd166" stroke="#e8a33d" stroke-width="1.5"/>`;
}
function leg(x, top, color, dark, far) {
  const o = far ? ' opacity=".72"' : '';
  return `<g${o}><path d="M${x} ${top} q-4 34 2 58 l22 0 q6 -26 2 -58Z" fill="${color}" stroke="${dark}" stroke-width="3"/><ellipse cx="${x + 15}" cy="${top + 62}" rx="17" ry="8" fill="${dark}"/><path d="M${x + 6} ${top + 58} v6 M${x + 15} ${top + 59} v6 M${x + 24} ${top + 58} v6" stroke="#fff3d6" stroke-width="2.4" stroke-linecap="round"/></g>`;
}
export function beastSvg(crown, body, root, w = 430, h = 300) {
  const id = 'b' + (++uid);
  const tufts = [150, 185, 220, 255, 290].map((x, i) =>
    `<path d="M${x} ${104 - (i % 2) * 7} q5 -17 13 -20 q1 13 -4 21 q9 -12 16 -12 q-2 14 -10 20Z" fill="${body.light}" stroke="${body.dark}" stroke-width="2"/>`).join('');
  const spots = [[168, 150, 13], [205, 128, 9], [300, 140, 11], [262, 168, 8], [188, 190, 8]].map(([x, y, r]) =>
    `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.72}" fill="${body.light}" opacity=".65"/>`).join('');
  return `<svg width="${w}" height="${h}" viewBox="0 0 430 292" preserveAspectRatio="xMidYMid meet" role="img" aria-label="grafted garden beast">
<defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${body.light}"/><stop offset=".45" stop-color="${body.color}"/><stop offset="1" stop-color="${body.dark}"/></linearGradient>
<linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${crown.light}"/><stop offset="1" stop-color="${crown.color}"/></linearGradient></defs>
<ellipse cx="218" cy="274" rx="158" ry="14" fill="rgba(43,29,58,.28)"/>
<path d="M132 196 C70 190 44 140 58 92 C66 64 96 52 112 70 C126 86 112 108 94 104" fill="none" stroke="${root.dark}" stroke-width="30" stroke-linecap="round"/>
<path d="M132 196 C70 190 44 140 58 92 C66 64 96 52 112 70 C126 86 112 108 94 104" fill="none" stroke="${root.color}" stroke-width="20" stroke-linecap="round"/>
<path d="M124 188 C76 178 56 140 66 100" fill="none" stroke="${root.light}" stroke-width="6" stroke-linecap="round" stroke-dasharray="3 15"/>
${flower(104, 66, 11, '#ff8fb3')}${flower(64, 112, 8, '#c39bff')}
<path d="M78 150 q-22 -4 -30 -22 q20 -4 30 8Z M92 178 q-24 2 -36 -12 q20 -8 34 2Z" fill="${root.light}" stroke="${root.dark}" stroke-width="2.5"/>
${leg(148, 198, body.dark, body.dark, true)}${leg(298, 198, body.dark, body.dark, true)}
<path d="M118 178 C112 118 168 88 238 90 C312 92 356 122 354 176 C352 224 302 246 234 246 C168 246 122 228 118 178Z" fill="url(#${id}g)" stroke="${body.dark}" stroke-width="4"/>
<ellipse cx="160" cy="178" rx="42" ry="52" fill="${body.color}" opacity=".55"/>
<ellipse cx="322" cy="176" rx="36" ry="50" fill="${body.light}" opacity=".5"/>
${spots}${tufts}
<ellipse cx="240" cy="214" rx="76" ry="27" fill="#fff3d6" stroke="${body.dark}" stroke-width="3" stroke-dasharray="7 6"/>
<path d="M132 118 C122 160 124 204 140 238" fill="none" stroke="#fff3d6" stroke-width="3.5" stroke-dasharray="8 7"/>
<circle cx="130" cy="140" r="6" fill="#ffd166" stroke="#8a5a1e" stroke-width="2"/><circle cx="128" cy="182" r="6" fill="#ff8fb3" stroke="#8a5a1e" stroke-width="2"/><circle cx="136" cy="222" r="6" fill="#6ec6ff" stroke="#8a5a1e" stroke-width="2"/>
${leg(178, 202, body.color, body.dark, false)}${leg(286, 202, body.color, body.dark, false)}
<path d="M316 150 C330 112 352 92 378 88 L392 150 C374 176 344 184 324 176Z" fill="url(#${id}c)" stroke="${crown.dark}" stroke-width="4"/>
<path d="M330 112 C322 150 324 186 338 214" fill="none" stroke="#fff3d6" stroke-width="3.5" stroke-dasharray="8 7"/>
<circle cx="330" cy="142" r="6" fill="#ffd166" stroke="#8a5a1e" stroke-width="2"/><circle cx="334" cy="184" r="6" fill="#ff8fb3" stroke="#8a5a1e" stroke-width="2"/>
${ears(crown.ears, crown, 372, 78, 0.92)}
<ellipse cx="374" cy="96" rx="47" ry="43" fill="url(#${id}c)" stroke="${crown.dark}" stroke-width="4"/>
<path d="M398 104 q30 2 30 20 q0 17 -28 18 q-18 0 -20 -18 q0 -18 18 -20Z" fill="#fff3d6" stroke="${crown.dark}" stroke-width="3"/>
<ellipse cx="421" cy="116" rx="8" ry="6" fill="#2b1d3a"/>
<path d="M404 134 q10 7 20 1 M410 136 l3 10 l6 -9" fill="#fff" stroke="#2b1d3a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="386" cy="92" r="8" fill="#2b1d3a"/><circle cx="389" cy="89" r="3" fill="#fff"/>
<path d="M372 78 q13 -8 25 -2" fill="none" stroke="${crown.dark}" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="362" cy="116" rx="11" ry="7" fill="#ff9db0" opacity=".8"/>
${flower(338, 58, 10, '#ff8fb3')}${flower(362, 48, 11, '#ffd166')}${flower(388, 54, 10, '#c39bff')}
<path d="M326 158 q26 18 52 8 l-4 16 q-28 8 -50 -8Z" fill="#e84a6f" stroke="#8e2440" stroke-width="3"/>
<circle cx="354" cy="186" r="10" fill="#ffd166" stroke="#b97d00" stroke-width="3"/><circle cx="354" cy="190" r="3" fill="#8a5a1e"/>
</svg>`;
}
export function partIcon(part, kind) {
  const c = part || { color: '#8fce6e', light: '#d9f2c9', dark: '#2e6b33', ears: 'point' };
  if (kind === 'crown') return `<svg width="72" height="58" viewBox="0 0 72 58" role="img" aria-label="crown part">${ears(c.ears, c, 34, 40, 0.46)}<ellipse cx="36" cy="38" rx="24" ry="20" fill="${c.color}" stroke="${c.dark}" stroke-width="3"/><ellipse cx="52" cy="40" rx="12" ry="9" fill="#fff3d6" stroke="${c.dark}" stroke-width="2.5"/><circle cx="60" cy="37" r="3.4" fill="#2b1d3a"/><circle cx="40" cy="31" r="4" fill="#2b1d3a"/><circle cx="41.5" cy="29.5" r="1.5" fill="#fff"/>${flower(20, 14, 6, '#ff8fb3')}</svg>`;
  if (kind === 'root') return `<svg width="72" height="58" viewBox="0 0 72 58" role="img" aria-label="root part"><path d="M14 50 C10 28 26 12 44 16 C60 20 60 38 46 40 C36 41 34 30 42 27" fill="none" stroke="${c.dark}" stroke-width="13" stroke-linecap="round"/><path d="M14 50 C10 28 26 12 44 16 C60 20 60 38 46 40 C36 41 34 30 42 27" fill="none" stroke="${c.color}" stroke-width="8" stroke-linecap="round"/><path d="M18 34 q-13 -2 -16 -14 q13 0 17 8Z M30 18 q-4 -13 6 -19 q5 11 -1 18Z" fill="${c.light}" stroke="${c.dark}" stroke-width="2"/>${flower(52, 14, 7, '#ffd166')}</svg>`;
  if (kind === 'tool') return `<svg width="72" height="58" viewBox="0 0 72 58" role="img" aria-label="tool part"><path d="M16 48 L50 14 q10 -8 12 2 q1 9 -9 12 L24 52Z" fill="${c.color}" stroke="${c.dark}" stroke-width="3" stroke-linejoin="round"/><path d="M20 44 L48 18" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/><rect x="8" y="42" width="18" height="10" rx="5" fill="#8a5a33" stroke="#5f3a1a" stroke-width="2.5" transform="rotate(-38 17 47)"/></svg>`;
  return `<svg width="72" height="58" viewBox="0 0 72 58" role="img" aria-label="body part"><path d="M10 38 C8 18 26 8 40 10 C56 12 64 24 62 38 C60 50 48 54 36 54 C22 54 12 50 10 38Z" fill="${c.color}" stroke="${c.dark}" stroke-width="3"/><ellipse cx="38" cy="42" rx="19" ry="10" fill="#fff3d6" stroke="${c.dark}" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M22 14 q3 -9 9 -10 q0 8 -4 11 M40 11 q4 -9 10 -9 q-1 8 -6 11" fill="${c.light}" stroke="${c.dark}" stroke-width="2"/><circle cx="24" cy="28" r="4" fill="${c.light}"/><circle cx="50" cy="26" r="5" fill="${c.light}"/></svg>`;
}
