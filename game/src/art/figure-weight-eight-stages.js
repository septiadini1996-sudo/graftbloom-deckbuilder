// Clean silhouette mass: body, belly and legs as big flat shapes.
// This file used to add weight with ink edges, hatch and fissures.
// Weight does not come from more lines. It comes from bigger shapes
// and one flat colour per shape, so the mass reads in one glance.
// What lives here now:
// 1 the body itself, one long rounded mass filling the frame,
// 2 one light patch on the back, a single flat shape, no texture,
// 3 one cream belly along the underside, flat and quiet,
// 4 four thick legs, far pair darker, near pair in body colour,
// 5 three cream claws per near foot, big triangles, nothing else.
// The beast is drawn larger inside its box than before, because a
// big clean silhouette beats a small detailed one at jury size.

import { flatOutline } from './figure-eight-more-stages.js';

export function beastBody(body) {
  // One path for the whole torso. Long, high at the shoulder,
  // deep through the chest, so the graft reads as one animal.
  const torso = 'M76 152 Q80 82 168 70 L298 74 Q354 82 352 150'
    + ' Q350 224 280 240 L152 242 Q82 232 76 152Z';
  return `<path d="${torso}" fill="${body.color}" ${flatOutline(body.dark)}/>`;
}

export function backPatch(body) {
  // A single light shape lying along the spine. It says where the
  // sun hits without a gradient, a hatch or a speck of grain.
  const patch = 'M104 118 Q150 84 228 82 L306 88 Q330 96 334 116'
    + ' Q262 100 188 104 Q132 108 104 118Z';
  return `<path d="${patch}" fill="${body.light}" opacity=".65"/>`;
}

export function bellyPatch() {
  // Cream underside, one flat sweep. The old belly carried stitch
  // dashes, shadow arcs and rib lines; all of that is deleted.
  const belly = 'M116 206 Q200 232 300 214 Q286 240 214 242'
    + ' Q140 240 116 206Z';
  return `<path d="${belly}" fill="#f0e2c4"/>`;
}

export function farLegs(body) {
  // The far pair, flat dark, tucked behind the body mass.
  // Darker means farther; no other depth trick is needed.
  const hip = `<path d="M118 208 L112 278 L148 278 L152 214Z"`
    + ` fill="${body.dark}"/>`;
  const front = `<path d="M288 210 L292 278 L328 278 L324 214Z"`
    + ` fill="${body.dark}"/>`;
  return hip + front;
}

export function nearLeg(x, body) {
  // One near leg: a thick column with a flat foot and three claws.
  // Legs are columns, not anatomy studies, at this size.
  const column = `<path d="M ${x} 196 L ${x - 4} 276 L ${x + 40} 276`
    + ` L ${x + 38} 200 Q ${x + 18} 188 ${x} 196Z"`
    + ` fill="${body.color}" ${flatOutline(body.dark)}/>`;
  const claws = [0, 1, 2].map(i => {
    const cx = x + 2 + i * 15;
    return `<path d="M ${cx} 276 L ${cx - 5} 290 L ${cx + 9} 290Z"`
      + ` fill="#fff6df"/>`;
  }).join('');
  return column + claws;
}

export function mossPatches(body) {
  // Three big flat moss patches on the flank. Large shapes only:
  // a patch you can see at jury size, never a speck or a hatch.
  const patches = [
    [168, 152, 34, 22, body.light],
    [238, 176, 40, 24, body.dark],
    [206, 128, 26, 16, body.dark],
  ];
  return patches.map(([x, y, rx, ry, fill]) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"`
    + ` fill="${fill}" opacity=".45"/>`).join('');
}

export function shoulderMass(body) {
  // One darker flat shape where the front leg meets the chest,
  // so the shoulder reads as muscle without a single hatch line.
  const mass = 'M272 120 Q322 128 326 178 Q324 222 286 232'
    + ' Q262 190 262 150 Q262 128 272 120Z';
  return `<path d="${mass}" fill="${body.dark}" opacity=".35"/>`;
}

export function hipMass(body) {
  // The matching flat shape over the hip, same rule, same quiet.
  const mass = 'M92 132 Q128 118 150 146 Q158 196 132 228'
    + ' Q96 214 88 172 Q86 146 92 132Z';
  return `<path d="${mass}" fill="${body.dark}" opacity=".30"/>`;
}
