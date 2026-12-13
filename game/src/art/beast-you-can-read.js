// Fierce grafted beast, drawn in eight visible stages:
// 1 long angular torso, never a rounded shell dome,
// 2 thorn ridge marching down the spine,
// 3 shard plates instead of soft moss circles,
// 4 shoulder and hip muscle with rib lines,
// 5 bent powerful legs ending in pale claws,
// 6 snarling crown head: slanted brow, amber eye, open fanged jaw,
// 7 root tail armed with thorns and a blade tip,
// 8 graft seams and buttons still stitching the three parts.
// Layered light over dark, but the silhouette bites first.
import { beastPresence } from './figure-eight-more-stages.js';
import { beastWeight } from './figure-weight-eight-stages.js';
import { beastTexture } from './figure-texture-eight-stages.js';
import { beastDepth } from './figure-depth-eight-stages.js';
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
  // Stage 3: angular shard plates, overlapping like bark armour.
  const plates = [
    [156, 126, 36, 18], [206, 114, 42, 20], [258, 112, 42, 20], [304, 122, 34, 18],
    [146, 160, 38, 22], [198, 146, 46, 24], [256, 144, 44, 24], [306, 156, 36, 22],
    [176, 194, 38, 20], [234, 186, 42, 22], [288, 190, 34, 20],
  ];
  return plates.map(([x, y, w, h], i) => `
    <path d="M ${x - w} ${y} L ${x - w * .3} ${y - h} L ${x + w * .55} ${y - h * .55} L ${x + w} ${y + h * .3} L ${x + w * .25} ${y + h} L ${x - w * .55} ${y + h * .7} Z"
      fill="${i % 3 ? body.color : body.light}" opacity="${i % 3 ? .32 : .42}" stroke="${body.dark}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M ${x - w * .55} ${y + h * .55} L ${x} ${y - h * .7} L ${x + w * .6} ${y + h * .2}" fill="none"
      stroke="${body.dark}" stroke-width="1.8" stroke-linejoin="round" opacity=".3"/>`).join('');
}
function spineThorns(body) {
  // Stage 2: a ridge of back-swept thorns from hip to shoulder.
  const ridge = [
    [128, 120, 30], [162, 104, 38], [200, 96, 44], [238, 92, 46],
    [274, 94, 42], [306, 102, 36], [332, 114, 28],
  ];
  return ridge.map(([x, y, h], i) => `
    <path d="M ${x - 13} ${y + 12} L ${x - h * .42} ${y - h} L ${x + 15} ${y + 8} Z"
      fill="${i % 2 ? body.dark : '#3d5a2e'}" stroke="#223d1c" stroke-width="2" stroke-linejoin="round"/>
    <path d="M ${x - 4} ${y + 8} L ${x - h * .34} ${y - h * .82}" stroke="${body.light}" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>`).join('');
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
  return `<path d="M-17 12 L ${-24 * s} -46 L ${10 * s} -64 L ${22 * s} -16 L 15 14Z" fill="${crown.color}" stroke="${crown.dark}" stroke-width="2" stroke-linejoin="round"/><path d="M-7 5 L ${-11 * s} -34 L ${8 * s} -48 L ${13 * s} -12 L 7 7Z" fill="#8e2f35"/><path d="M-15 9 L ${-20 * s} -40 L ${9 * s} -58" fill="none" stroke="${crown.light}" stroke-width="3" stroke-linejoin="round" opacity=".75"/>`;
}
// v1.8 figure finish, eight additive stages over the fierce beast:
// 1 warm rim light tracing the spine so the silhouette lifts off the sky,
// 2 deep belly shadow under the torso, grounding the mass,
// 3 shoulder and hip muscle shading with curved shadow arcs,
// 4 paw pads and claw shadows where the feet meet the ground,
// 5 eye glint, brow highlight, nostril shine and a tongue in the jaw,
// 6 thorn highlights and dew drops along the root tail,
// 7 pollen sparkles drifting off the crown flowers,
// 8 button shadows on the graft seams so the stitching sits on the body.
function beastFinish(crown, body, root) {
  const rim = `<path d="M112 128 L158 102 L242 92 L322 100 L356 128" fill="none" stroke="#ffe9a8" stroke-width="5" stroke-linecap="round" opacity=".85"/>`;
  const belly = `<path d="M128 206 L184 230 L258 228 L318 208 L300 234 L204 244 L146 230Z" fill="${body.dark}" opacity=".38"/>`;
  const muscle = `<path d="M300 122 q26 34 10 76 M306 132 q18 28 8 58 M138 132 q-14 36 2 70 M150 140 q-8 28 2 54" fill="none" stroke="${body.dark}" stroke-width="5" stroke-linecap="round" opacity=".4"/>`
    + `<path d="M286 118 q20 30 8 64 M158 126 q-10 30 0 58" fill="none" stroke="${body.light}" stroke-width="4" stroke-linecap="round" opacity=".55"/>`;
  const paws = [[138, 282], [296, 282]].map(([x, y]) =>
    `<ellipse cx="${x}" cy="${y}" rx="24" ry="6" fill="#173626" opacity=".45"/>`
    + `<ellipse cx="${x - 4}" cy="${y - 8}" rx="9" ry="5" fill="#e8a7b8" opacity=".8"/>`).join('');
  const face = `<circle cx="360" cy="112" r="3.4" fill="#fffbe8"/>`
    + `<path d="M346 92 L392 110" stroke="${crown.light}" stroke-width="4" stroke-linecap="round" opacity=".8"/>`
    + `<ellipse cx="412" cy="130" rx="4" ry="2.4" fill="#fff" opacity=".75" transform="rotate(24 412 130)"/>`
    + `<path d="M388 176 q12 10 24 2 q-4 12 -14 12 q-10 0 -10 -14Z" fill="#d96a7e"/>`;
  const tail = `<path d="M44 142 l-16 -4 M52 96 l-14 -10 M88 56 l-6 -18" stroke="${root.light}" stroke-width="3" stroke-linecap="round" opacity=".8"/>`
    + [[70, 150], [58, 112], [96, 72]].map(([x, y]) =>
      `<circle cx="${x}" cy="${y}" r="3.6" fill="#bfe6ff" opacity=".9"/><circle cx="${x - 1}" cy="${y - 1}" r="1.3" fill="#fff"/>`).join('');
  const pollen = [[338, 34], [366, 24], [396, 32], [420, 44], [352, 44]].map(([x, y], i) =>
    `<path d="M${x} ${y - 5} L${x + 1.6} ${y - 1.6} L${x + 5} ${y} L${x + 1.6} ${y + 1.6} L${x} ${y + 5} L${x - 1.6} ${y + 1.6} L${x - 5} ${y} L${x - 1.6} ${y - 1.6}Z" fill="${i % 2 ? '#ffd166' : '#fff3b0'}" opacity=".95"/>`).join('');
  const seams = [[322, 108], [316, 154], [322, 200], [126, 126], [118, 176], [130, 220]].map(([x, y]) =>
    `<circle cx="${x + 2}" cy="${y + 3}" r="6" fill="#173626" opacity=".3"/>`).join('');
  return `<g pointer-events="none">${seams}${belly}${muscle}${rim}${tail}${paws}${face}${pollen}</g>`;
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
  <path d="M124 198 C52 212 26 156 44 104 C58 62 108 48 134 76 C154 98 140 128 116 126 C98 124 94 104 108 94" fill="none" stroke="url(#${g}root)" stroke-width="30" stroke-linecap="round"/>
  <path d="M124 190 C64 200 42 154 56 110 C68 76 104 64 124 84" fill="none" stroke="${root.light}" stroke-width="7" stroke-linecap="round" opacity=".6"/>
  <path d="M40 150 l-22 -6 16 18Z M48 102 l-20 -14 8 24Z M84 62 l-10 -24 22 14Z M124 66 l4 -26 14 22Z" fill="${root.dark}" stroke="#223d1c" stroke-width="2" stroke-linejoin="round"/>
  <path d="M108 94 L136 66 L132 104 L116 122Z" fill="${root.color}" stroke="${root.dark}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M82 176 q18 8 34 2 M56 132 q18 12 36 8 M84 84 q18 2 30 14" fill="none" stroke="${root.dark}" stroke-width="3" stroke-linecap="round" opacity=".55"/>
  ${leaf(62, 92, 13, -38, root.color)}${leaf(96, 60, 11, -12, root.light)}${flower(116, 108, 7, '#c22e4a')}
  <path d="M166 214 L150 252 L158 276 L186 276 L184 246 L198 222Z" fill="${body.dark}"/>
  <path d="M300 212 L312 248 L306 276 L334 276 L338 242 L326 216Z" fill="${body.dark}"/>
  <path d="M154 276 l-8 8 M170 276 l-4 9 M312 276 l-6 8 M328 276 l-2 9" stroke="#f6ead0" stroke-width="4" stroke-linecap="round"/>
  ${spineThorns(body)}
  <path d="M96 182 L110 130 L156 104 L240 94 L320 102 L354 130 L348 178 L316 214 L256 230 L184 232 L126 218 L100 202Z" fill="url(#${g}body)" stroke="${body.dark}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M114 134 L168 110 L248 102 L316 110 L338 130 L290 120 L204 116 L142 126Z" fill="${body.light}" opacity=".5"/>
  <path d="M288 106 L342 130 L344 172 L314 208 L284 194 L274 140Z" fill="${body.color}" opacity=".6" stroke="${body.dark}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M102 158 L144 120 L186 128 L176 198 L130 218 L104 196Z" fill="${body.color}" opacity=".5" stroke="${body.dark}" stroke-width="2.4" stroke-linejoin="round"/>
  ${mossClumps(body)}
  <path d="M198 132 q10 40 -2 78 M234 128 q12 42 2 84 M268 130 q10 38 0 76" fill="none" stroke="${body.dark}" stroke-width="3.4" stroke-linecap="round" opacity=".45"/>
  <path d="M152 216 L216 228 L292 220 L316 206 L298 232 L206 240 L158 230Z" fill="#e8dcc0" opacity=".88"/>
  <path d="M174 226 q58 9 110 -2" fill="none" stroke="#c9b183" stroke-width="3" stroke-dasharray="7 6" opacity=".85"/>
  <path d="M138 104 q-8 42 4 76 M196 72 q-4 44 8 82 M262 74 q8 42 -2 80 M318 104 q12 38 2 72" fill="none" stroke="${root.dark}" stroke-width="3" stroke-linecap="round" opacity=".42"/>
  ${leaf(142, 178, 10, 54, root.color)}${leaf(206, 152, 10, 38, root.light)}${leaf(264, 154, 10, 66, root.color)}
  ${flower(178, 96, 8, '#c22e4a')}${flower(286, 108, 7, '#e8b13c')}${flower(232, 198, 6, '#c22e4a')}
  <path d="M118 196 L158 186 L176 222 L158 252 L164 278 L126 278 L118 244 L104 224Z" fill="url(#${g}body)" stroke="${body.dark}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M278 200 L318 196 L330 232 L312 254 L318 278 L280 278 L272 242 L262 220Z" fill="url(#${g}body)" stroke="${body.dark}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M132 214 q16 14 12 38 M292 216 q14 14 10 36" stroke="${body.light}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>
  <path d="M122 278 l-12 9 M142 278 l-7 10 M162 278 l-2 10 M278 278 l-11 9 M298 278 l-6 10 M316 278 l-1 10" stroke="#fff6df" stroke-width="4.6" stroke-linecap="round"/>
  <path d="M330 84 l26 16 -18 6 22 16 -22 4 16 20 -24 -4 6 24 -22 -14 -4 24 -16 -22 -18 14 0 -26 -22 2 12 -22 -20 -10 22 -8 -14 -20 24 2 -6 -24 20 14 4 -24Z" fill="url(#${g}head)" stroke="${crown.dark}" stroke-width="2.4" stroke-linejoin="round"/>
  <g transform="translate(342 64)">${earShape(crown.ears, crown, false)}</g>
  <g transform="translate(386 58) scale(.94)">${earShape(crown.ears, crown, true)}</g>
  <path d="M324 108 L338 66 L378 48 L410 66 L424 104 L414 128 L428 148 L404 164 L396 192 L356 200 L330 176 L318 140Z" fill="url(#${g}head)" stroke="${crown.dark}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M340 76 L378 58 L404 74 L372 70 L346 88Z" fill="${crown.light}" opacity=".8"/>
  <path d="M376 122 L414 118 L428 140 L420 158 L384 160 L368 142Z" fill="#e9d9bd" stroke="${crown.dark}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M408 124 L428 138 L416 150 L400 140Z" fill="#2e1a24"/>
  <circle cx="414" cy="133" r="2.6" fill="#fff"/>
  <path d="M372 158 L424 154 L410 182 L378 184 L364 170Z" fill="#5e1f2a"/>
  <path d="M380 160 l5 20 9 -18 M402 158 l4 18 9 -16 M386 182 l6 -13 7 12" fill="#fff8e8" stroke="#8a4b3a" stroke-width="2" stroke-linejoin="round"/>
  <path d="M366 150 q24 -8 48 -2" fill="none" stroke="#2e1a24" stroke-width="4" stroke-linecap="round"/>
  <path d="M352 104 L388 116 L382 132 L350 122Z" fill="#ffb02e" stroke="#2e1a24" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M368 108 l4 18 M374 110 l2 16" stroke="#2e1a24" stroke-width="4" stroke-linecap="round"/>
  <path d="M344 88 L396 108" stroke="#2e1a24" stroke-width="8" stroke-linecap="round"/>
  <path d="M336 138 l-16 8 18 6 M340 158 l-14 14 20 0" fill="${crown.dark}" stroke-linejoin="round"/>
  ${furStrokes(crown)}
  ${flower(352, 54, 7, '#c22e4a')}${flower(378, 46, 6, '#e8b13c')}${flower(402, 56, 6, '#7a3b8f')}
  <path d="M326 84 L308 138 L320 204" fill="none" stroke="#fff3d6" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round"/>
  <path d="M130 96 L112 152 L128 222" fill="none" stroke="#fff3d6" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round" opacity=".9"/>
  ${[[320,106],[314,152],[320,198],[124,124],[116,174],[128,218]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="6" fill="${i%2?'#e8b13c':'#c22e4a'}" stroke="#5e3418" stroke-width="2"/><circle cx="${x-2}" cy="${y-2}" r="1.8" fill="#fff"/>`).join('')}
  ${beastFinish(crown, body, root)}
  ${beastPresence(crown, body, root)}
  ${beastWeight(crown, body, root)}
  ${beastTexture(crown, body, root)}
  ${beastDepth(crown, body, root)}
  </svg>`;
}
export function partIcon(part, kind) {
  const c = part.color || '#5da653';
  const light = part.light || '#a8dd8a';
  const dark = part.dark || '#2e6b33';
  if (kind === 'crown') return `<svg viewBox="0 0 90 70" aria-hidden="true"><path d="M22 24 L12 2 L36 14 L50 0 L58 20 L76 30 L68 44 L80 54 L58 62 L30 64 L14 48 L20 34Z" fill="${c}" stroke="${dark}" stroke-width="2.4" stroke-linejoin="round"/><path d="M54 40 L78 38 L84 50 L64 58 L50 50Z" fill="#e9d9bd"/><path d="M58 52 l4 10 6 -9" fill="#fff8e8" stroke="#8a4b3a" stroke-width="1.6"/><path d="M34 30 L54 38 L50 46 L34 40Z" fill="#ffb02e" stroke="#2e1a24" stroke-width="2"/><path d="M30 24 L56 34" stroke="#2e1a24" stroke-width="4" stroke-linecap="round"/>${flower(32, 14, 5, '#c22e4a')}</svg>`;
  if (kind === 'body') return `<svg viewBox="0 0 90 70" aria-hidden="true"><ellipse cx="45" cy="64" rx="36" ry="5" fill="#274b3a" opacity=".3"/><path d="M18 22 L12 4 L28 16 L36 2 L44 14 L56 2 L62 16 L76 8 L74 24 L84 38 L72 56 L40 62 L14 54 L8 38Z" fill="${c}" stroke="${dark}" stroke-width="2.4" stroke-linejoin="round"/><path d="M20 34 L42 26 L58 34 L48 50 L24 50Z" fill="${light}" opacity=".55"/><path d="M52 28 L72 36 L64 52 L48 46Z" fill="${dark}" opacity=".4"/>${flower(62, 22, 5, '#c22e4a')}</svg>`;
  if (kind === 'root') return `<svg viewBox="0 0 90 70" aria-hidden="true"><path d="M18 60 C14 34 34 18 54 24 C72 29 74 50 58 54 C46 57 40 44 50 38" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/><path d="M20 54 C20 34 36 24 52 28" fill="none" stroke="${light}" stroke-width="4" stroke-linecap="round"/>${leaf(52, 18, 9, -24, c)}${flower(66, 42, 6, '#ffd166')}</svg>`;
  return `<svg viewBox="0 0 90 70" aria-hidden="true"><path d="M22 12 L62 52 M62 12 L22 52" stroke="#d9e6ee" stroke-width="7" stroke-linecap="round"/><circle cx="42" cy="32" r="5" fill="#ffd166" stroke="#7a4a21" stroke-width="2"/><circle cx="18" cy="56" r="9" fill="none" stroke="#ffd166" stroke-width="5"/><circle cx="66" cy="56" r="9" fill="none" stroke="#ffd166" stroke-width="5"/></svg>`;
}
