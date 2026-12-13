// Flat part portraits: the card icons, drawn big and clean.
// A part card is read in a hand of six, at a glance, so each
// portrait is a few large flat shapes and nothing smaller:
// 1 crown portrait: skull, ear, amber eye, muzzle, one fang,
// 2 body portrait: thorned mass, light back, cream belly,
// 3 root portrait: thick vine curl, one leaf, one bloom,
// 4 tool portrait: shears with two blades and gold rings.
// These replaced icons that carried fur strokes and gradients
// at 44px wide, where every small mark turned to mud.

import { flatFlower, bigLeaf } from './figure-texture-eight-stages.js';

export function crownPortrait(part) {
  // Head in profile, facing right, crown bloom on top.
  const skull = 'M24 30 L14 4 L38 18 L54 6 L62 24 L80 34'
    + ' L72 58 L36 62 L18 50Z';
  const eye = `<circle cx="46" cy="34" r="6" fill="#ffb02e"/>`;
  const brow = `<path d="M34 24 L56 32" stroke="#241722"`
    + ` stroke-width="5" stroke-linecap="round"/>`;
  const muzzle = `<path d="M56 42 L80 40 L84 52 L62 58 L52 50Z"`
    + ` fill="#f0e2c4"/>`;
  const fang = `<path d="M60 54 L64 64 L70 54Z" fill="#fff8e8"/>`;
  return `<path d="${skull}" fill="${part.color}"/>`
    + eye + brow + muzzle + fang
    + flatFlower(30, 16, 6, '#c22e4a');
}

export function bodyPortrait(part) {
  // Thorned body mass with a light back and a cream belly.
  const mass = 'M20 26 L14 6 L30 18 L40 4 L48 16 L60 4 L66 18'
    + ' L80 12 L76 30 L84 44 L70 60 L34 62 L12 50Z';
  const back = 'M22 34 Q46 24 70 34 Q58 46 42 44 Q28 42 22 34Z';
  const belly = 'M26 52 Q46 60 66 52 Q60 62 44 62 Q32 60 26 52Z';
  return `<path d="${mass}" fill="${part.color}"/>`
    + `<path d="${back}" fill="${part.light}"/>`
    + `<path d="${belly}" fill="#f0e2c4"/>`
    + flatFlower(64, 24, 5, '#c22e4a');
}

export function rootPortrait(part) {
  // The vine curl as one thick stroke, leaf and bloom at the tip.
  const curl = 'M18 60 C12 32 34 14 56 22 C76 29 78 52 60 57'
    + ' C46 61 38 46 50 39';
  return `<path d="${curl}" fill="none" stroke="${part.color}"`
    + ` stroke-width="12" stroke-linecap="round"/>`
    + bigLeaf(52, 16, 9, -24, part.light)
    + flatFlower(68, 44, 6, '#ffd166');
}

export function toolPortrait() {
  // Garden shears: two flat blades crossing at a gold pivot,
  // two gold finger rings below. No sparkle, no shine lines.
  const bladeA = `<path d="M24 8 L64 50 L54 56 L20 20Z" fill="#d9e6ee"/>`;
  const bladeB = `<path d="M66 8 L26 50 L36 56 L70 20Z" fill="#b9cdd9"/>`;
  const pivot = `<circle cx="45" cy="36" r="5" fill="#ffd166"/>`;
  const ringL = `<circle cx="20" cy="58" r="9" fill="none"`
    + ` stroke="#ffd166" stroke-width="6"/>`;
  const ringR = `<circle cx="70" cy="58" r="9" fill="none"`
    + ` stroke="#ffd166" stroke-width="6"/>`;
  return bladeA + bladeB + pivot + ringL + ringR;
}

export function portraitFrame(inner) {
  // Every part portrait sits in the same 90x70 frame.
  return `<svg viewBox="0 0 90 70" aria-hidden="true">${inner}</svg>`;
}
