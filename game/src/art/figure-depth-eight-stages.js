// Clean silhouette face: one eye, one brow, muzzle, jaw, fangs.
// Depth tricks are deleted with the rest of the scribble: no rim
// light, no contact crescent, no glint, no breath, no pollen.
// A face at jury size needs five big readable things and no more:
// 1 one large amber eye with a slit pupil, angry and clear,
// 2 one thick slanted brow over it, a single dark bar,
// 3 one cream muzzle, flat, carrying one dark nose,
// 4 one open jaw in deep red under the muzzle,
// 5 three white fangs, plain triangles, hanging from the jaw line.
// The head itself is one big flat shape. That is the whole face.

import { flatOutline } from './figure-eight-more-stages.js';

export function beastHead(crown) {
  // The crown third of the graft: one large head, flat crown
  // colour, thick dark edge. Bigger than before, because the
  // head is what the jury reads first on the cover.
  const skull = 'M320 152 Q308 62 366 40 Q424 48 428 114'
    + ' Q426 172 386 192 L340 188 Q320 176 320 152Z';
  return `<path d="${skull}" fill="${crown.color}"`
    + ` ${flatOutline(crown.dark)}/>`;
}

export function angryEye() {
  // Amber disc, slit pupil, thick brow. Three shapes, one glare.
  const disc = `<circle cx="366" cy="104" r="15" fill="#ffb02e"/>`;
  const pupil = `<path d="M366 92 L370 104 L366 116 L362 104Z"`
    + ` fill="#241722"/>`;
  const brow = `<path d="M338 78 L396 96" stroke="#241722"`
    + ` stroke-width="11" stroke-linecap="round"/>`;
  return disc + pupil + brow;
}

export function muzzleAndNose() {
  // Cream muzzle low on the head, dark nose at its front edge.
  const muzzle = 'M368 126 L416 120 Q430 132 424 152'
    + ' Q404 166 376 162 Q360 146 368 126Z';
  const nose = 'M402 122 L426 134 L414 150 L396 138Z';
  return `<path d="${muzzle}" fill="#f0e2c4"/>`
    + `<path d="${nose}" fill="#2e1a24"/>`;
}

export function openJaw() {
  // Deep red jaw under the muzzle with three plain fangs.
  // The bite that never lands should still look like a bite.
  const jaw = 'M360 162 L422 156 L406 190 L368 192 L352 176Z';
  const mouth = `<path d="${jaw}" fill="#5e1f2a"/>`;
  const fangs = [
    'M368 164 L374 186 L384 164Z',
    'M392 162 L398 184 L408 162Z',
    'M380 190 L386 174 L394 190Z',
  ].map(d => `<path d="${d}" fill="#fff8e8"/>`).join('');
  return mouth + fangs;
}

export function foeFace(foe) {
  // The same five-thing rule at foe size: two amber eyes under
  // two slanted brows, cream muzzle, dark nose, red jaw, fangs.
  const browL = `<path d="M28 42 L52 52" stroke="#241722"`
    + ` stroke-width="7" stroke-linecap="round"/>`;
  const browR = `<path d="M84 42 L60 52" stroke="#241722"`
    + ` stroke-width="7" stroke-linecap="round"/>`;
  const eyeL = `<circle cx="42" cy="60" r="8" fill="#ffb02e"/>`
    + `<path d="M42 54 L45 60 L42 66 L39 60Z" fill="#241722"/>`;
  const eyeR = `<circle cx="70" cy="60" r="8" fill="#ffb02e"/>`
    + `<path d="M70 54 L73 60 L70 66 L67 60Z" fill="#241722"/>`;
  const muzzle = `<path d="M38 72 L74 72 L80 86 L56 94 L32 86Z"`
    + ` fill="#f0e2c4"/>`;
  const nose = `<path d="M48 72 L64 72 L56 82Z" fill="#2e1a24"/>`;
  const jaw = `<path d="M40 88 L72 88 L64 102 L48 102Z"`
    + ` fill="#5e1f2a"/>`;
  const fangs = `<path d="M46 89 L50 100 L56 89Z" fill="#fff8e8"/>`
    + `<path d="M60 89 L64 100 L69 89Z" fill="#fff8e8"/>`;
  void foe;
  return browL + browR + eyeL + eyeR + muzzle + nose + jaw + fangs;
}
