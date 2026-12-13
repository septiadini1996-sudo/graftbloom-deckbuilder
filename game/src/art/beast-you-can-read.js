// The grafted beast, drawn clean: big silhouette, flat colour,
// thick dark edge, almost no small marks. Silhouette first.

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
import {
  bodyMarking, crownCheek, rootLeafCluster, legBand, tailBloom,
  chestPatch, hipBloom,
} from './big-flat-markings.js';
import {
  crownPortrait, bodyPortrait, rootPortrait, toolPortrait,
  portraitFrame,
} from './flat-part-portraits.js';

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
    + bodyMarking(body)
    + chestPatch(body)
    + hipBloom(body)
    + bellyPatch()
    + rootLeafCluster(root)
    + tailBloom(root)
    + nearLeg(122, body)
    + nearLeg(272, body)
    + legBand(122, body)
    + legBand(272, body)
    + cheekRuff(crown)
    + `<g transform="translate(344 52)">${earShape(crown.ears, crown, false)}</g>`
    + `<g transform="translate(392 46) scale(.92)">${earShape(crown.ears, crown, true)}</g>`
    + beastHead(crown)
    + crownCheek(crown)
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
  // portrait per part, readable in a hand of six cards.
  const p = {
    color: part.color || '#5da653',
    light: part.light || '#a8dd8a',
    dark: part.dark || '#2e6b33',
    name: part.name || '',
  };
  if (kind === 'crown') return portraitFrame(crownPortrait(p));
  if (kind === 'body') return portraitFrame(bodyPortrait(p));
  if (kind === 'root') return portraitFrame(rootPortrait(p));
  return portraitFrame(toolPortrait());
}
