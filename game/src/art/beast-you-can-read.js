// Painterly grafted beast, drawn in eight visible stages:
// 1 ground shadow and pollen, 2 curling root tail, 3 far legs,
// 4 moss body mass, 5 moss clumps and hanging vines, 6 near legs,
// 7 dimensional crown head, 8 graft seams, buttons and flowers.
// Every stage is layered light over dark, never one flat silhouette.
let paintCount = 0;
function uid(tag) {
  paintCount += 1;
  return `${tag}${paintCount}`;
}
function flower(x, y, r, petal, core = '#ffd166') {
  const petals = [0, 60, 120, 180, 240, 300].map(a => {
    const rad = (a * Math.PI) / 180;
    return `<ellipse cx="${(x + Math.cos(rad) * r).toFixed(1)}" cy="${(y + Math.sin(rad) * r).toFixed(1)}" rx="${r}" ry="${(r * 0.62).toFixed(1)}" fill="${petal}" opacity=".92" transform="rotate(${a} ${(x + Math.cos(rad) * r).toFixed(1)} ${(y + Math.sin(rad) * r).toFixed(1)})"/>`;
  }).join('');
  return `<g>${petals}<circle cx="${x}" cy="${y}" r="${(r * 0.55).toFixed(1)}" fill="${core}"/><circle cx="${x - r * 0.18}" cy="${y - r * 0.2}" r="${(r * 0.16).toFixed(1)}" fill="#fff7d6"/></g>`;
}
function leaf(x, y, s, rot, fill) {
  return `<path d="M0 0 Q ${s} ${-s * 0.9} ${s * 2} 0 Q ${s} ${s * 0.55} 0 0Z" fill="${fill}" transform="translate(${x} ${y}) rotate(${rot})"/><path d="M2 0 L ${s * 1.8} 0" stroke="rgba(20,70,35,.45)" stroke-width="1.4" transform="translate(${x} ${y}) rotate(${rot})"/>`;
}
function mossClumps(body) {
  const spots = [
    [140, 122, 20], [172, 100, 24], [212, 90, 27], [254, 92, 25], [294, 106, 21],
    [322, 122, 23], [146, 152, 27], [196, 128, 36], [252, 126, 34], [304, 152, 27],
    [172, 190, 29], [228, 178, 35], [282, 194, 28], [128, 196, 21], [326, 190, 20],
  ];
  return spots.map(([x, y, r], i) => `
    <circle cx="${x}" cy="${y}" r="${r}" fill="${i % 3 ? body.color : body.light}" opacity="${i % 3 ? .34 : .42}"/>
    <circle cx="${x - r * .28}" cy="${y - r * .34}" r="${r * .52}" fill="${body.light}" opacity=".5"/>
    <path d="M ${x - r * .7} ${y + r * .45} Q ${x} ${y - r * .75} ${x + r * .72} ${y + r * .4}" fill="none" stroke="${body.dark}" stroke-width="2.4" stroke-linecap="round" opacity=".38"/>`).join('');
}
function furStrokes(crown) {
  const rows = [
    'M338 118 q18 8 12 28', 'M330 142 q20 4 18 24', 'M348 96 q16 12 8 30',
    'M318 164 q18 10 10 26', 'M356 132 q14 10 6 24',
  ];
  return rows.map((d, i) => `<path d="${d}" fill="none" stroke="${i % 2 ? crown.dark : crown.light}" stroke-width="3" stroke-linecap="round" opacity=".55"/>`).join('');
}
function earShape(kind, crown, flip) {
  const s = flip ? -1 : 1;
  if (kind === 'round') return `<circle cx="0" cy="0" r="17" fill="${crown.color}"/><circle cx="0" cy="2" r="9" fill="#f4a7b9"/>`;
  if (kind === 'long') return `<path d="M-8 8 Q ${-14 * s} -42 ${4 * s} -58 Q ${18 * s} -30 10 10Z" fill="${crown.color}"/><path d="M-2 2 Q ${-5 * s} -30 ${4 * s} -44 Q ${11 * s} -22 6 4Z" fill="#f4a7b9"/>`;
  if (kind === 'horn') return `<path d="M-12 8 Q -30 -24 -6 -44 Q 2 -18 10 6Z" fill="#f3e2bd"/><path d="M-10 -8 Q -18 -24 -8 -36" fill="none" stroke="#c9a86a" stroke-width="3"/>`;
  if (kind === 'antler') return `<path d="M0 8 Q -6 -34 -26 -52 M-8 -28 Q -28 -34 -38 -48 M-4 -40 Q 4 -58 -4 -72" fill="none" stroke="#8a5a33" stroke-width="6" stroke-linecap="round"/>`;
  return `<path d="M-15 10 Q ${-18 * s} -34 ${8 * s} -52 Q ${24 * s} -18 14 12Z" fill="${crown.color}"/><path d="M-6 4 Q ${-7 * s} -24 ${7 * s} -38 Q ${15 * s} -14 8 6Z" fill="#f7b1a1"/><path d="M-13 8 Q ${-14 * s} -28 ${7 * s} -48" fill="none" stroke="${crown.light}" stroke-width="3" opacity=".7"/>`;
}
export function beastSvg(crown, body, root, w = 430, h = 300) {
  const g = uid('beast');
  return `<svg viewBox="0 0 430 300" width="${w}" height="${h}" role="img" aria-label="${crown.name} ${body.name} ${root.name} grafted beast">
  <defs>
    <radialGradient id="${g}body" cx="38%" cy="24%" r="82%">
      <stop offset="0%" stop-color="${body.light}"/><stop offset="48%" stop-color="${body.color}"/><stop offset="100%" stop-color="${body.dark}"/>
    </radialGradient>
    <radialGradient id="${g}head" cx="34%" cy="22%" r="85%">
      <stop offset="0%" stop-color="${crown.light}"/><stop offset="52%" stop-color="${crown.color}"/><stop offset="100%" stop-color="${crown.dark}"/>
    </radialGradient>
    <linearGradient id="${g}root" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${root.light}"/><stop offset="55%" stop-color="${root.color}"/><stop offset="100%" stop-color="${root.dark}"/>
    </linearGradient>
    <radialGradient id="${g}glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff3b0" stop-opacity=".55"/><stop offset="100%" stop-color="#fff3b0" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="226" cy="142" rx="205" ry="132" fill="url(#${g}glow)"/>
  <ellipse cx="222" cy="278" rx="168" ry="17" fill="#274b3a" opacity=".34"/>
  <ellipse cx="222" cy="274" rx="132" ry="11" fill="#173626" opacity=".3"/>
  ${[[58,62],[96,38],[382,54],[404,112],[42,188],[366,238]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2?3:4.5}" fill="#fff0a8" opacity=".8"/>`).join('')}
  <path d="M126 196 C58 206 34 148 58 104 C78 68 126 66 140 96 C151 120 132 142 112 136 C96 131 96 112 110 106" fill="none" stroke="url(#${g}root)" stroke-width="27" stroke-linecap="round"/>
  <path d="M126 190 C70 198 48 150 66 112 C82 82 118 78 130 98" fill="none" stroke="${root.light}" stroke-width="7" stroke-linecap="round" opacity=".65"/>
  <path d="M82 170 q18 8 34 2 M62 128 q18 12 36 8 M92 88 q18 2 30 14" fill="none" stroke="${root.dark}" stroke-width="3" stroke-linecap="round" opacity=".55"/>
  ${leaf(62, 92, 13, -38, root.color)}${leaf(96, 66, 11, -12, root.light)}${flower(116, 108, 9, '#ff8fb3')}
  <path d="M158 218 q-8 34 -4 56 l26 0 q2-30 10-50Z" fill="${body.dark}"/>
  <path d="M292 218 q-4 34 2 56 l27 0 q-2-32 4-54Z" fill="${body.dark}"/>
  <ellipse cx="170" cy="278" rx="21" ry="8" fill="${body.dark}"/><ellipse cx="312" cy="278" rx="22" ry="8" fill="${body.dark}"/>
  <path d="M104 158 C102 94 158 54 238 56 C316 58 362 98 358 158 C354 220 300 248 226 248 C154 248 106 222 104 158Z" fill="url(#${g}body)"/>
  <path d="M118 132 C138 82 196 62 258 68 C316 74 348 104 350 146 C322 104 268 82 206 88 C158 93 128 108 118 132Z" fill="${body.light}" opacity=".5"/>
  ${mossClumps(body)}
  <path d="M142 224 C188 244 282 244 326 218 C306 252 164 256 142 224Z" fill="#f6ead0" opacity=".92"/>
  <path d="M164 232 q58 14 118 0" fill="none" stroke="#d9c49a" stroke-width="3" stroke-dasharray="7 6" opacity=".8"/>
  <path d="M138 104 q-8 42 4 76 M196 72 q-4 44 8 82 M262 74 q8 42 -2 80 M318 104 q12 38 2 72" fill="none" stroke="${root.dark}" stroke-width="3" stroke-linecap="round" opacity=".42"/>
  ${leaf(142, 178, 10, 54, root.color)}${leaf(206, 152, 10, 38, root.light)}${leaf(264, 154, 10, 66, root.color)}
  ${flower(178, 92, 10, '#ffb3c8')}${flower(286, 104, 8, '#ffd6e8')}${flower(232, 196, 7, '#fff0a8')}
  <path d="M128 212 q-14 38 -8 64 l46 0 q-2-36 10-58Z" fill="url(#${g}body)"/>
  <path d="M268 214 q-10 36 -4 62 l47 0 q-6-36 6-60Z" fill="url(#${g}body)"/>
  <path d="M140 228 q-6 24 -4 44 M284 230 q-4 22 -2 42" stroke="${body.light}" stroke-width="5" stroke-linecap="round" opacity=".65"/>
  <ellipse cx="146" cy="280" rx="25" ry="9" fill="${body.dark}"/><ellipse cx="290" cy="280" rx="26" ry="9" fill="${body.dark}"/>
  <path d="M132 276 q6 5 12 0 M148 276 q6 5 12 0 M276 276 q6 5 12 0 M294 276 q6 5 12 0" stroke="#f6ead0" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M330 96 l20 12 -14 7 18 12 -19 5 13 16 -21 -2 7 20 -19 -11 -1 21 -14 -18 -15 12 2 -22 -19 3 11 -18 -17 -8 19 -9 -11 -17 20 4 -3 -20 16 13 6 -19Z" fill="url(#${g}head)" opacity=".95"/>
  <g transform="translate(338 66)">${earShape(crown.ears, crown, false)}</g>
  <g transform="translate(382 62) scale(.92)">${earShape(crown.ears, crown, true)}</g>
  <path d="M326 104 C326 66 362 44 392 58 C420 71 428 104 416 134 C428 142 426 162 408 170 C392 196 352 202 332 178 C314 156 314 128 326 104Z" fill="url(#${g}head)"/>
  <path d="M338 82 C356 58 392 56 408 78 C388 66 358 68 338 82Z" fill="${crown.light}" opacity=".8"/>
  <path d="M386 126 C406 120 426 132 424 150 C422 168 402 178 384 172 C368 166 366 134 386 126Z" fill="#fff1dc"/>
  <ellipse cx="416" cy="143" rx="10" ry="8" fill="#3a2430"/>
  <circle cx="412" cy="140" r="3" fill="#fff"/>
  <path d="M388 166 q16 10 30 2 M402 170 l4 14 8 -12" fill="#fff" stroke="#8a4b3a" stroke-width="2.4" stroke-linecap="round"/>
  <ellipse cx="372" cy="112" rx="11" ry="14" fill="#2b1d2e"/>
  <circle cx="368" cy="106" r="4" fill="#fff"/><circle cx="376" cy="118" r="2.2" fill="#ffd6a8"/>
  <path d="M354 92 q18 -10 34 -2" fill="none" stroke="${crown.dark}" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="352" cy="142" rx="15" ry="10" fill="#ff9d8a" opacity=".55"/>
  ${furStrokes(crown)}
  ${flower(350, 58, 9, '#ff8fb3')}${flower(376, 50, 8, '#ffd166')}${flower(400, 60, 7, '#c39bff')}
  <path d="M322 78 C306 124 306 182 326 226" fill="none" stroke="#fff3d6" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round"/>
  <path d="M124 92 C108 142 110 198 132 238" fill="none" stroke="#fff3d6" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round" opacity=".9"/>
  ${[[322,104],[318,152],[326,202],[124,126],[120,176],[132,222]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="6" fill="${i%2?'#ffd166':'#ff8fb3'}" stroke="#7a4a21" stroke-width="2"/><circle cx="${x-2}" cy="${y-2}" r="1.8" fill="#fff"/>`).join('')}
  </svg>`;
}
export function partIcon(part, kind) {
  const c = part.color || '#5da653';
  const light = part.light || '#a8dd8a';
  const dark = part.dark || '#2e6b33';
  if (kind === 'crown') return `<svg viewBox="0 0 90 70" aria-hidden="true"><defs><radialGradient id="pc${paintCount++}" cx="35%" cy="25%"><stop offset="0%" stop-color="${light}"/><stop offset="100%" stop-color="${dark}"/></radialGradient></defs><path d="M24 22 L16 4 L38 14 L52 2 L58 20 C74 28 78 48 62 58 C44 68 20 60 16 42 C13 32 17 26 24 22Z" fill="${c}"/><path d="M56 38 C70 34 82 42 80 52 C78 62 62 64 54 56Z" fill="#fff1dc"/><circle cx="46" cy="36" r="5" fill="#2b1d2e"/><circle cx="44" cy="34" r="1.8" fill="#fff"/><ellipse cx="76" cy="49" rx="5" ry="4" fill="#3a2430"/>${flower(34, 16, 5, '#ff8fb3')}</svg>`;
  if (kind === 'body') return `<svg viewBox="0 0 90 70" aria-hidden="true"><ellipse cx="45" cy="62" rx="34" ry="6" fill="#274b3a" opacity=".3"/><path d="M10 52 C12 24 34 10 52 14 C74 18 84 34 80 52 C64 64 26 64 10 52Z" fill="${c}"/><circle cx="30" cy="32" r="13" fill="${light}" opacity=".65"/><circle cx="56" cy="28" r="15" fill="${light}" opacity=".5"/><circle cx="46" cy="44" r="12" fill="${dark}" opacity=".35"/>${flower(58, 24, 5, '#ffb3c8')}</svg>`;
  if (kind === 'root') return `<svg viewBox="0 0 90 70" aria-hidden="true"><path d="M18 60 C14 34 34 18 54 24 C72 29 74 50 58 54 C46 57 40 44 50 38" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/><path d="M20 54 C20 34 36 24 52 28" fill="none" stroke="${light}" stroke-width="4" stroke-linecap="round"/>${leaf(52, 18, 9, -24, c)}${flower(66, 42, 6, '#ffd166')}</svg>`;
  return `<svg viewBox="0 0 90 70" aria-hidden="true"><path d="M22 12 L62 52 M62 12 L22 52" stroke="#d9e6ee" stroke-width="7" stroke-linecap="round"/><circle cx="42" cy="32" r="5" fill="#ffd166" stroke="#7a4a21" stroke-width="2"/><circle cx="18" cy="56" r="9" fill="none" stroke="#ffd166" stroke-width="5"/><circle cx="66" cy="56" r="9" fill="none" stroke="#ffd166" stroke-width="5"/></svg>`;
}
