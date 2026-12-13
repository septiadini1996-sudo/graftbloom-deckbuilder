// Keeper and foes, drawn clean like the beast: big flat shapes.
// Same correction as the beast, 13 Dec night: fewer marks,
// larger silhouettes, flat colour, thick dark edges only where
// a shape needs separating from the sky behind it.
// Keeper Mira is five shapes: hat, head, coat, apron, shears.
// Each foe is four: ears, big head, face, crown or bandage.
// The backdrop stays simple too: two hills, two trees, clouds.

import { groundShadow, flatOutline } from './figure-eight-more-stages.js';
import { earShape, flatFlower } from './figure-texture-eight-stages.js';
import { foeFace } from './figure-depth-eight-stages.js';
import {
  keeperScarf, keeperSatchel, keeperHatBand, keeperBootsBand,
  keeperApronBloomRow, foeBelly, foeArms, foeBandageCross,
  foeCrownLeaves, foeCheekPatches,
} from './clean-keeper-foe-shapes.js';

export function keeperSvg(w = 110, h = 170) {
  // Mira the gardener keeper, shears raised, seed pocket on apron.
  // Flat orange coat, cream apron, green hat with one pink bloom.
  const shadow = groundShadow(55, 164, 42);
  const legs = `<path d="M38 122 L34 156 L52 156 L54 126Z" fill="#4a3566"/>`
    + `<path d="M62 122 L66 156 L84 156 L78 122Z" fill="#38284e"/>`;
  const boots = `<path d="M26 156 L54 156 L54 166 L24 166Z" fill="#5a3a22"/>`
    + `<path d="M62 156 L90 156 L92 166 L62 166Z" fill="#4a2f1c"/>`;
  const coat = `<path d="M28 64 Q24 110 32 142 L82 142 Q90 108 80 64`
    + ` Q54 52 28 64Z" fill="#f07f3c" ${flatOutline('#8a4416')}/>`;
  const apron = `<path d="M42 78 L72 78 L76 138 L38 138Z" fill="#fff3d6"/>`
    + `<rect x="48" y="110" width="20" height="18" rx="4" fill="#8fce6e"/>`
    + flatFlower(58, 119, 4, '#ff8fb3');
  const armDown = `<path d="M30 70 Q12 84 16 108 L32 102 Q28 86 36 76Z"`
    + ` fill="#f07f3c"/><circle cx="20" cy="110" r="8" fill="#9a6238"/>`;
  const armUp = `<path d="M78 68 Q94 60 92 42 L80 44 Q82 56 72 62Z"`
    + ` fill="#f07f3c"/><circle cx="88" cy="42" r="8" fill="#9a6238"/>`;
  const shears = `<g transform="translate(78 52) rotate(-52) scale(.72)">`
    + `<path d="M0 0 L38 -22 L42 -12 L8 6Z" fill="#d9e6ee"/>`
    + `<path d="M0 0 L40 16 L34 24 L4 6Z" fill="#b9cdd9"/>`
    + `<circle cx="2" cy="3" r="5" fill="#ffd166"/>`
    + `<circle cx="-11" cy="-7" r="8" fill="none" stroke="#ffd166"`
    + ` stroke-width="5"/>`
    + `<circle cx="-11" cy="15" r="8" fill="none" stroke="#ffd166"`
    + ` stroke-width="5"/></g>`;
  const head = `<circle cx="55" cy="52" r="24" fill="#9a6238"/>`;
  const hair = `<path d="M31 48 Q30 78 38 92 L44 70 Q40 54 44 40Z"`
    + ` fill="#2b1d2e"/>`
    + `<path d="M79 48 Q80 76 72 90 L66 68 Q70 52 66 40Z" fill="#2b1d2e"/>`
    + `<circle cx="55" cy="24" r="13" fill="#2b1d2e"/>`;
  const hat = `<ellipse cx="55" cy="36" rx="36" ry="10" fill="#2e9e5b"/>`
    + `<path d="M32 34 Q38 14 55 14 Q74 14 78 34 Q55 26 32 34Z"`
    + ` fill="#5da653"/>`
    + flatFlower(80, 28, 6, '#ff8fb3');
  const face = `<circle cx="46" cy="54" r="3.6" fill="#241722"/>`
    + `<circle cx="64" cy="54" r="3.6" fill="#241722"/>`
    + `<path d="M47 66 Q55 72 63 66" fill="none" stroke="#fff"`
    + ` stroke-width="3.6" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 110 170" width="${w}" height="${h}"`
    + ` role="img" aria-label="Mira the gardener keeper">`
    + shadow + legs + boots + keeperBootsBand() + coat + apron
    + keeperApronBloomRow()
    + keeperSatchel() + armDown + armUp
    + shears + head + hair + hat + keeperHatBand() + keeperScarf()
    + face
    + `</svg>`;
}

export function foeSvg(foe, torn = true) {
  // One foe: big flat head, family ears, angry face, and either
  // its crown of blooms or the cream bandage where it was torn.
  const shadow = groundShadow(56, 100, 42);
  const body = `<path d="M30 78 L82 78 L88 100 L24 100Z"`
    + ` fill="${foe.dark}"/>`;
  const head = `<path d="M18 58 Q16 22 56 18 Q96 22 94 58`
    + ` Q92 92 56 96 Q20 92 18 58Z" fill="${foe.color}"`
    + ` ${flatOutline(foe.dark)}/>`;
  const ears = `<g transform="translate(30 26) scale(.8)">`
    + earShape(foe.ears, foe, false) + `</g>`
    + `<g transform="translate(82 26) scale(.8)">`
    + earShape(foe.ears, foe, true) + `</g>`;
  const crown = torn
    ? foeBandageCross()
    : foeCrownLeaves()
      + flatFlower(36, 22, 8, '#ff8fb3')
      + flatFlower(56, 14, 9, '#ffd166')
      + flatFlower(76, 22, 8, '#c39bff');
  return `<svg viewBox="0 0 112 104" role="img" aria-label="${foe.name}">`
    + shadow + body + foeArms(foe) + ears + head
    + foeCheekPatches(foe) + foeBelly()
    + foeFace(foe) + crown
    + `</svg>`;
}

export function crownFlySvg(color) {
  // The torn crown flying off: one green arc, three flat blooms.
  return `<svg viewBox="0 0 72 44" width="72" height="44" aria-hidden="true">`
    + `<path d="M8 36 Q36 10 64 36" fill="none" stroke="#2e9e5b"`
    + ` stroke-width="6" stroke-linecap="round"/>`
    + flatFlower(14, 30, 8, color)
    + flatFlower(36, 18, 9, color)
    + flatFlower(58, 30, 8, color)
    + `</svg>`;
}

export function backdropHtml() {
  // Quiet backdrop: two flat hills, two round trees, two clouds.
  // The water stays out of the interface and the sky stays calm,
  // so the big flat figures carry the whole cover.
  const tree = x => `<div class="tree" style="left:${x}px;top:384px;`
    + `width:48px;height:70px"><svg viewBox="0 0 60 86" width="100%"`
    + ` height="100%"><path d="M26 56 L34 56 L37 86 L23 86Z"`
    + ` fill="#6b4429"/><circle cx="30" cy="32" r="28" fill="#3f7d4a"/>`
    + `<circle cx="14" cy="44" r="16" fill="#5da653"/>`
    + `<circle cx="46" cy="44" r="16" fill="#2e6b33"/></svg></div>`;
  const hills = `<div class="hills"><svg viewBox="0 0 1024 190"`
    + ` width="100%" height="100%" preserveAspectRatio="none">`
    + `<path d="M0 118 Q180 38 380 92 T760 76 T1024 104 L1024 190`
    + ` L0 190Z" fill="#9fd08a" opacity=".75"/>`
    + `<path d="M0 152 Q240 84 520 130 T1024 140 L1024 190 L0 190Z"`
    + ` fill="#6fb46a"/></svg></div>`;
  return `<div class="cloud" style="left:150px;top:84px;width:118px;`
    + `height:30px"></div>`
    + `<div class="cloud" style="left:560px;top:70px;width:92px;`
    + `height:24px"></div>`
    + hills + tree(4) + tree(972);
}
