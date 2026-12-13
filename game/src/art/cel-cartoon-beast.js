// Flat vector cartoon beast with light cel shading.
// Cio's recipe, 13 Dec 21:42 WIB, applied as the figure law:
// 1 silhouette first, one big iconic animal shape that reads
//   with no detail at all, head and tail doing the talking;
// 2 saturated flat colour, a disciplined palette taken from
//   the three grafted parts and nothing else;
// 3 one dark contour, the same weight on every outer edge;
// 4 cel shading in two levels only, one big shade shape and
//   one big light shape, never a soft gradient;
// 5 theme detail kept selective, graft seams and brass
//   buttons only where the sewing story is told;
// 6 a simple readable face, one big eye, one brow line,
//   one grin with fangs;
// 7 an oval ground shadow under the feet and a nameplate
//   under the figure wherever the frame has room for it.
// The painted anatomy sprite is retired by this module: the
// keeper and the foes were already flat cartoon, so the hero
// beast now speaks the same visual language as its frame.

import { beastGrounding } from './cel-polish-grounding.js';

const INK = '#2b1d3a';
const CREAM = '#fff3d6';
const BRASS = '#ffd166';

function edge(weight = 8) {
  return `stroke="${INK}" stroke-width="${weight}"`
    + ' stroke-linejoin="round" stroke-linecap="round"';
}

function ovalShadow(cx, cy, rx) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="18"`
    + ' fill="#2e5b33" opacity=".28"/>';
}

function rootTail(root) {
  const curl = 'M158 214 C84 210 42 146 72 96'
    + ' C96 56 152 62 154 102 C156 134 118 146 104 122';
  const outline = `<path d="${curl}" fill="none" ${edge(36)}/>`;
  const vine = `<path d="${curl}" fill="none" stroke="${root.color}"`
    + ' stroke-width="25" stroke-linecap="round"/>';
  const shade = '<path d="M158 214 C96 210 58 164 62 118" fill="none"'
    + ` stroke="${root.dark}" stroke-width="10" stroke-linecap="round"`
    + ' opacity=".55"/>';
  const leaf = '<path d="M104 122 Q76 96 48 104 Q66 134 104 122Z"'
    + ` fill="${root.light}" ${edge(6)}/>`;
  return outline + vine + shade + leaf;
}

function spineLeaves(root) {
  // Curved leaf spikes, not triangles: each one bends back
  // over the spine so the silhouette reads grown, not cut.
  const spikes = [188, 252, 316].map((x) => {
    const path = `M${x} 108 Q${x + 6} 44 ${x + 34} 22`
      + ` Q${x + 40} 66 ${x + 52} 104Z`;
    const vein = `M${x + 22} 100 Q${x + 24} 62 ${x + 33} 34`;
    return `<path d="${path}" fill="${root.dark}" ${edge(7)}/>`
      + `<path d="${vein}" fill="none" stroke="${root.light}"`
      + ' stroke-width="5" stroke-linecap="round"/>';
  }).join('');
  return spikes;
}

function farLeg(x, body) {
  // Far legs taper toward the paw and sit darker, so the
  // four legs read as two pairs instead of four columns.
  return `<path d="M${x} 220 Q${x + 22} 212 ${x + 42} 220`
    + ` L${x + 38} 300 Q${x + 38} 314 ${x + 24} 314`
    + ` L${x + 8} 314 Q${x} 300 ${x} 220Z"`
    + ` fill="${body.dark}" ${edge(7)}/>`;
}

function nearLeg(x, body) {
  // A round haunch over a tapered shin: the thigh is one
  // big flat shape, the cel shade is one big shape on its
  // back edge, and the paw is wide enough to plant on.
  const haunch = `<path d="M${x - 6} 196 Q${x + 24} 178 ${x + 52} 198`
    + ` Q${x + 58} 238 ${x + 46} 262 L${x + 44} 306`
    + ` Q${x + 44} 316 ${x + 32} 316 L${x + 10} 316`
    + ` Q${x} 316 ${x} 304 L${x + 2} 250`
    + ` Q${x - 10} 222 ${x - 6} 196Z"`
    + ` fill="${body.color}" ${edge(8)}/>`;
  const shade = `<path d="M${x + 36} 196 Q${x + 56} 220 ${x + 46} 262`
    + ` L${x + 44} 306 Q${x + 44} 316 ${x + 34} 316`
    + ` L${x + 30} 250 Q${x + 28} 220 ${x + 36} 196Z"`
    + ` fill="${body.dark}" opacity=".45"/>`;
  const paw = `<ellipse cx="${x + 24}" cy="313" rx="34" ry="14"`
    + ` fill="${CREAM}" ${edge(6)}/>`;
  const toes = `<path d="M${x + 10} 305 L${x + 10} 318"`
    + ` stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`
    + `<path d="M${x + 36} 305 L${x + 36} 318"`
    + ` stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  return haunch + shade + paw + toes;
}

function beastBody(body) {
  // One barrel mass with a dipped back, a round haunch at
  // the rear and a chest that pushes into the neck seam,
  // so the body stops reading as a green box on columns.
  const mass = 'M154 168 Q146 104 214 88 Q272 74 330 82'
    + ' Q396 90 408 142 Q416 196 380 226'
    + ' Q344 250 272 250 Q196 250 168 222'
    + ' Q150 202 154 168Z';
  const silhouette = `<path d="${mass}" fill="${body.color}" ${edge(8)}/>`;
  const light = '<path d="M176 128 Q226 92 314 92'
    + ' Q272 132 218 148 Q184 152 176 128Z"'
    + ` fill="${body.light}"/>`;
  const shade = '<path d="M160 196 Q262 238 404 184'
    + ' Q398 230 330 246 Q240 256 188 232'
    + ' Q164 220 160 196Z"'
    + ` fill="${body.dark}" opacity=".5"/>`;
  const belly = '<path d="M224 226 Q286 212 350 226'
    + ' Q338 248 286 250 Q236 248 224 226Z"'
    + ` fill="${CREAM}"/>`;
  const haunchLine = '<path d="M196 118 Q172 168 192 222" fill="none"'
    + ` stroke="${body.dark}" stroke-width="6" stroke-linecap="round"`
    + ' opacity=".55"/>';
  return silhouette + light + shade + belly + haunchLine;
}

function neckWedge(crown) {
  // The crown part owns the neck: one flat wedge from the
  // chest up into the skull, sewn at the graft seam, so
  // the head grows out of the body instead of floating.
  const wedge = '<path d="M356 108 Q392 84 428 96'
    + ' L420 196 Q384 220 356 204'
    + ' Q342 156 356 108Z"'
    + ` fill="${crown.color}" ${edge(7)}/>`;
  const shade = '<path d="M392 200 Q414 196 420 196'
    + ' L428 96 Q404 88 392 92'
    + ' Q398 150 392 200Z"'
    + ` fill="${crown.dark}" opacity=".35"/>`;
  return wedge + shade;
}

function earByFamily(kind, crown, far) {
  const fill = far ? crown.dark : crown.color;
  const inner = far ? crown.color : '#ffb3c8';
  if (kind === 'round') {
    return `<circle cx="0" cy="-24" r="30" fill="${fill}" ${edge(7)}/>`
      + `<circle cx="0" cy="-24" r="15" fill="${inner}"/>`;
  }
  if (kind === 'long') {
    return `<path d="M-16 8 Q-26 -72 2 -96 Q24 -66 18 8Z"`
      + ` fill="${fill}" ${edge(7)}/>`
      + `<path d="M-4 0 Q-8 -52 4 -74 Q12 -48 8 0Z" fill="${inner}"/>`;
  }
  if (kind === 'horn') {
    return `<path d="M-14 10 Q-38 -34 -14 -70 Q4 -34 20 4Z"`
      + ` fill="${CREAM}" ${edge(7)}/>`;
  }
  if (kind === 'antler') {
    return '<path d="M0 10 Q-6 -40 -30 -62 M-8 -34 Q-34 -40 -44 -58'
      + ' M-2 -52 Q-16 -74 -12 -92" fill="none"'
      + ` stroke="${crown.dark}" stroke-width="11" stroke-linecap="round"/>`;
  }
  return `<path d="M-28 16 L-20 -78 L36 4Z" fill="${fill}" ${edge(7)}/>`
    + `<path d="M-13 2 L-9 -48 L20 -4Z" fill="${inner}"/>`;
}

function flatBloom(cx, cy, r, petal) {
  const petals = [0, 72, 144, 216, 288].map((deg) => {
    const rad = (deg * Math.PI) / 180;
    const px = (cx + Math.cos(rad) * r * 0.72).toFixed(1);
    const py = (cy + Math.sin(rad) * r * 0.72).toFixed(1);
    return `<circle cx="${px}" cy="${py}" r="${r * 0.58}"`
      + ` fill="${petal}" ${edge(4)}/>`;
  }).join('');
  const heart = `<circle cx="${cx}" cy="${cy}" r="${r * 0.42}"`
    + ` fill="${BRASS}" ${edge(4)}/>`;
  return petals + heart;
}

function beastHead(crown) {
  const farEar = '<g transform="translate(454 74) scale(.88)">'
    + earByFamily(crown.ears, crown, true) + '</g>';
  const nearEar = '<g transform="translate(392 86)">'
    + earByFamily(crown.ears, crown, false) + '</g>';
  const skull = 'M366 130 Q370 56 440 50 Q494 54 508 106'
    + ' L516 140 Q518 170 490 180 L442 198'
    + ' Q388 200 372 170 Q362 150 366 130Z';
  const head = `<path d="${skull}" fill="${crown.color}" ${edge(8)}/>`;
  const shade = '<path d="M430 196 Q492 186 516 140'
    + ' Q520 172 490 182 L442 198 Q432 198 430 196Z"'
    + ` fill="${crown.dark}" opacity=".4"/>`;
  const ruff = '<path d="M374 142 L344 164 L372 174 L350 198'
    + ' L394 198 Q374 172 374 142Z"'
    + ` fill="${crown.light}" ${edge(6)}/>`;
  const muzzle = '<path d="M444 134 Q504 124 516 150'
    + ' Q514 186 474 192 Q440 192 438 162'
    + ' Q438 142 444 134Z"'
    + ` fill="${CREAM}" ${edge(6)}/>`;
  const nose = '<path d="M490 138 L518 148 L502 172'
    + ' Q486 160 490 138Z"'
    + ` fill="${INK}"/>`;
  const grin = '<path d="M448 182 Q480 198 506 174" fill="none"'
    + ` stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  const fang = '<path d="M464 190 L480 190 L471 214Z"'
    + ` fill="#ffffff" ${edge(4)}/>`;
  const eye = '<ellipse cx="446" cy="104" rx="22" ry="26"'
    + ` fill="#ffffff" ${edge(5)}/>`
    + `<circle cx="453" cy="108" r="11" fill="${INK}"/>`
    + '<circle cx="457" cy="103" r="4" fill="#ffffff"/>';
  const brow = '<path d="M422 80 Q448 68 472 82" fill="none"'
    + ` stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
  const cheek = '<circle cx="424" cy="146" r="13" fill="#ffb3c8"/>';
  const blooms = flatBloom(402, 48, 17, '#ff8fb3')
    + flatBloom(442, 34, 19, '#ffd166')
    + flatBloom(478, 48, 15, '#c39bff');
  return farEar + nearEar + head + shade + ruff + cheek + muzzle
    + nose + grin + fang + eye + brow + blooms;
}

function graftSeams() {
  const bodySeam = '<path d="M214 94 Q198 172 212 252" fill="none"'
    + ` stroke="${CREAM}" stroke-width="7" stroke-dasharray="11 9"`
    + ' stroke-linecap="round"/>';
  const neckSeam = '<path d="M368 92 Q384 150 370 216" fill="none"'
    + ` stroke="${CREAM}" stroke-width="7" stroke-dasharray="11 9"`
    + ' stroke-linecap="round"/>';
  const buttons = [[206, 142], [210, 198], [376, 152]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10"`
      + ` fill="${BRASS}" ${edge(4)}/>`
      + `<circle cx="${x}" cy="${y}" r="2.6" fill="${INK}"/>`)
    .join('');
  return bodySeam + neckSeam + buttons;
}

function nameplate(name) {
  const label = String(name || '').toUpperCase();
  const size = label.length > 13 ? 17 : 20;
  return '<g class="celnameplate">'
    + '<rect x="138" y="330" width="244" height="36" rx="18"'
    + ` fill="#3a2560" stroke="${BRASS}" stroke-width="4"/>`
    + `<text x="260" y="355" text-anchor="middle" fill="#ffffff"`
    + ` font-size="${size}" font-weight="900" letter-spacing="2">`
    + `${label}</text></g>`;
}

export function celBeastSvg(crown, body, root, w = 472, h = 320, plate = '') {
  const viewH = plate ? 380 : 352;
  const label = `${crown.name} ${body.name} ${root.name} grafted beast`;
  return `<svg class="celbeast" viewBox="0 0 520 ${viewH}"`
    + ` width="${w}" height="${h}" role="img" aria-label="${label}">`
    + ovalShadow(262, 316, 198)
    + beastGrounding()
    + rootTail(root)
    + spineLeaves(root)
    + farLeg(178, body)
    + farLeg(322, body)
    + beastBody(body)
    + nearLeg(216, body)
    + nearLeg(348, body)
    + neckWedge(crown)
    + beastHead(crown)
    + graftSeams()
    + (plate ? nameplate(plate) : '')
    + '</svg>';
}

export function keeperCelShade() {
  const coatShade = '<path d="M64 62 Q84 66 82 142 L64 142Z"'
    + ' fill="#b84e1e" opacity=".45"/>';
  const hatShade = '<path d="M55 14 Q74 14 78 34 Q66 28 55 27Z"'
    + ' fill="#2e6b33" opacity=".55"/>';
  const cheek = '<circle cx="70" cy="62" r="6" fill="#c97e4a"/>';
  return coatShade + hatShade + cheek;
}

export function foeCelShade(foe) {
  const headShade = '<path d="M76 24 Q96 34 94 62'
    + ' Q92 90 66 96 Q84 62 76 24Z"'
    + ` fill="${foe.dark}" opacity=".38"/>`;
  const browLine = '<path d="M28 44 L48 52 M84 44 L64 52"'
    + ` stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
  return headShade + browLine;
}
