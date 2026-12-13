// The grafted beast, drawn clean: big silhouette, flat colour.
// Cio's verdict on the old figure, 13 Dec night: it looked
// scribbled over. Eight polish rounds had stacked hatch, grain,
// rim light, dew, pollen and shadow arcs on one small animal,
// until the silhouette drowned under its own decoration.
// This rewrite follows the reference class instead: one large
// figure, flat shapes, a thick dark edge, almost no small marks.
// The drawing order is the whole method, back to front:
// 1 one ground shadow, so the beast stands on the earth,
// 2 the root tail, one thick vine curl with a leaf tip,
// 3 far legs in flat dark, behind the body mass,
// 4 five big spine thorns along the back,
// 5 the body, one long flat mass filling the frame,
// 6 one light back patch, one cream belly, two flat side masses,
// 7 near legs as thick columns ending in cream claws,
// 8 the head, one big flat shape with ear and cheek ruff,
// 9 five face things: eye, brow, muzzle, nose, jaw with fangs,
// 10 crown flowers on top, graft seams and buttons over all.
// No gradients. No hatch. No grain. Flat colour is the finish,
// and the silhouette is bigger inside its box than it ever was.

import {
  groundShadow, rootTail, spineThorns, graftSeam,
} from './figure-eight-more-stages.js';
import {
  beastBody, backPatch, bellyPatch, farLegs, nearLeg,
  shoulderMass, hipMass, mossPatches,
} from './figure-weight-eight-stages.js';
import {
  earShape, cheekRuff, crownFlowers, flatFlower, bigLeaf,
} from './figure-texture-eight-stages.js';
import {
  beastHead, angryEye, muzzleAndNose, openJaw,
} from './figure-depth-eight-stages.js';

export function beastSvg(crown, body, root, w = 430, h = 300) {
  // Assembled back to front, exactly as listed above. Every part
  // is a helper that draws big flat shapes and nothing smaller.
  const label = `${crown.name} ${body.name} ${root.name} grafted beast`;
  return `<svg viewBox="0 0 430 300" width="${w}" height="${h}"`
    + ` role="img" aria-label="${label}">`
    + groundShadow(218, 286, 178)
    + rootTail(root)
    + farLegs(body)
    + spineThorns(body)
    + beastBody(body)
    + backPatch(body)
    + hipMass(body)
    + shoulderMass(body)
    + mossPatches(body)
    + bellyPatch()
    + nearLeg(122, body)
    + nearLeg(272, body)
    + cheekRuff(crown)
    + `<g transform="translate(344 52)">${earShape(crown.ears, crown, false)}</g>`
    + `<g transform="translate(392 46) scale(.92)">${earShape(crown.ears, crown, true)}</g>`
    + beastHead(crown)
    + angryEye()
    + muzzleAndNose()
    + openJaw()
    + crownFlowers()
    + graftSeam(126, 92, 228, -14)
    + graftSeam(324, 84, 196, -12)
    + `</svg>`;
}

export function partIcon(part, kind) {
  // Card icons follow the same rule at small size: one big flat
  // shape per part, readable in a hand of six cards.
  const c = part.color || '#5da653';
  const light = part.light || '#a8dd8a';
  const dark = part.dark || '#2e6b33';
  if (kind === 'crown') {
    // A head in profile: flat skull, ear, eye, muzzle, one fang.
    return `<svg viewBox="0 0 90 70" aria-hidden="true">`
      + `<path d="M24 30 L14 4 L38 18 L54 6 L62 24 L80 34 L72 58`
      + ` L36 62 L18 50Z" fill="${c}"/>`
      + `<circle cx="46" cy="34" r="6" fill="#ffb02e"/>`
      + `<path d="M34 24 L56 32" stroke="#241722" stroke-width="5"`
      + ` stroke-linecap="round"/>`
      + `<path d="M56 42 L80 40 L84 52 L62 58 L52 50Z" fill="#f0e2c4"/>`
      + `<path d="M60 54 L64 64 L70 54Z" fill="#fff8e8"/>`
      + flatFlower(30, 16, 6, '#c22e4a')
      + `</svg>`;
  }
  if (kind === 'body') {
    // A body mass with thorns and belly, three flat shapes.
    return `<svg viewBox="0 0 90 70" aria-hidden="true">`
      + `<path d="M20 26 L14 6 L30 18 L40 4 L48 16 L60 4 L66 18`
      + ` L80 12 L76 30 L84 44 L70 60 L34 62 L12 50Z" fill="${c}"/>`
      + `<path d="M22 34 Q46 24 70 34 Q58 46 42 44 Q28 42 22 34Z"`
      + ` fill="${light}"/>`
      + `<path d="M26 52 Q46 60 66 52 Q60 62 44 62 Q32 60 26 52Z"`
      + ` fill="#f0e2c4"/>`
      + flatFlower(64, 24, 5, '#c22e4a')
      + `</svg>`;
  }
  if (kind === 'root') {
    // The vine curl, one thick stroke and one leaf.
    return `<svg viewBox="0 0 90 70" aria-hidden="true">`
      + `<path d="M18 60 C12 32 34 14 56 22 C76 29 78 52 60 57`
      + ` C46 61 38 46 50 39" fill="none" stroke="${c}"`
      + ` stroke-width="12" stroke-linecap="round"/>`
      + bigLeaf(52, 16, 9, -24, light)
      + flatFlower(68, 44, 6, '#ffd166')
      + `</svg>`;
  }
  // Tool icon: garden shears, two flat blades and gold rings.
  return `<svg viewBox="0 0 90 70" aria-hidden="true">`
    + `<path d="M24 8 L64 50 L54 56 L20 20Z" fill="#d9e6ee"/>`
    + `<path d="M66 8 L26 50 L36 56 L70 20Z" fill="#b9cdd9"/>`
    + `<circle cx="45" cy="36" r="5" fill="#ffd166"/>`
    + `<circle cx="20" cy="58" r="9" fill="none" stroke="#ffd166"`
    + ` stroke-width="6"/>`
    + `<circle cx="70" cy="58" r="9" fill="none" stroke="#ffd166"`
    + ` stroke-width="6"/>`
    + `</svg>`;
}
