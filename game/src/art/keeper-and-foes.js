// Keeper and foes in the same fierce language as the beast:
// angular silhouettes, slanted brows, fangs and claw scars,
// so no figure on the cover reads as a cute storybook cut-out.
import { keeperPresence, foePresence } from './figure-eight-more-stages.js';
import { keeperWeight, foeWeight } from './figure-weight-eight-stages.js';
import { keeperTexture, foeTexture } from './figure-texture-eight-stages.js';
import { keeperDepth, foeDepth } from './figure-depth-eight-stages.js';
let figureCount = 0;
function fid(tag) {
  figureCount += 1;
  return `${tag}${figureCount}`;
}
function bloom(x, y, r, petal) {
  return [0, 72, 144, 216, 288].map(a => {
    const rad = (a * Math.PI) / 180;
    return `<ellipse cx="${(x + Math.cos(rad) * r).toFixed(1)}" cy="${(y + Math.sin(rad) * r).toFixed(1)}" rx="${r}" ry="${(r * .6).toFixed(1)}" fill="${petal}" transform="rotate(${a} ${(x + Math.cos(rad) * r).toFixed(1)} ${(y + Math.sin(rad) * r).toFixed(1)})"/>`;
  }).join('') + `<circle cx="${x}" cy="${y}" r="${(r * .5).toFixed(1)}" fill="#ffd166"/>`;
}
export function keeperSvg(w = 110, h = 170) {
  const g = fid('keeper');
  return `<svg viewBox="0 0 110 170" width="${w}" height="${h}" role="img" aria-label="Mira the gardener keeper">
  <defs>
    <linearGradient id="${g}coat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffb35c"/><stop offset="55%" stop-color="#f07f3c"/><stop offset="100%" stop-color="#b84e1e"/>
    </linearGradient>
    <radialGradient id="${g}skin" cx="38%" cy="28%" r="80%">
      <stop offset="0%" stop-color="#c98a5e"/><stop offset="100%" stop-color="#7c4a2d"/>
    </radialGradient>
    <linearGradient id="${g}blade" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#c9d9e4"/><stop offset="100%" stop-color="#7f97a8"/>
    </linearGradient>
  </defs>
  <ellipse cx="55" cy="162" rx="42" ry="7" fill="#274b3a" opacity=".35"/>
  <path d="M38 118 l-4 38 16 0 4-34Z" fill="#4a3566"/><path d="M62 118 l6 38 16 0 -8-38Z" fill="#38284e"/>
  <path d="M28 154 q14-8 26 0 l0 8 -28 0Z" fill="#5a3a22"/><path d="M62 154 q14-8 26 0 l0 8 -28 0Z" fill="#4a2f1c"/>
  <path d="M30 62 C24 96 26 124 34 140 L80 140 C88 116 88 88 78 62 C64 52 44 52 30 62Z" fill="url(#${g}coat)"/>
  <path d="M34 66 C30 94 32 118 38 136 L52 136 C46 112 46 84 50 60Z" fill="#ffd9a0" opacity=".55"/>
  <path d="M42 76 L74 76 L78 136 L38 136Z" fill="#fff3d6"/>
  <path d="M42 76 L74 76 L76 104 L40 104Z" fill="#ffe3ae"/>
  <path d="M44 84 h28 M44 126 h30" stroke="#d9a45c" stroke-width="2.4" stroke-dasharray="5 4"/>
  <rect x="48" y="108" width="20" height="18" rx="4" fill="#8fce6e" stroke="#2e6b33" stroke-width="2"/>
  ${bloom(58, 117, 4, '#ff8fb3')}
  <path d="M32 68 C16 78 12 98 20 112 L34 104 C30 92 32 80 38 72Z" fill="url(#${g}coat)"/>
  <circle cx="22" cy="112" r="8" fill="url(#${g}skin)"/>
  <path d="M78 66 C92 60 98 52 94 40 L82 42 C84 52 78 58 72 60Z" fill="url(#${g}coat)"/>
  <circle cx="90" cy="42" r="8" fill="url(#${g}skin)"/>
  <g transform="translate(84 42) rotate(-68) scale(.66)">
    <path d="M0 0 L34 -26 L38 -18 L8 6Z" fill="url(#${g}blade)" stroke="#5a7182" stroke-width="1.6"/>
    <path d="M0 0 L38 12 L34 20 L4 6Z" fill="url(#${g}blade)" stroke="#5a7182" stroke-width="1.6"/>
    <circle cx="2" cy="2" r="5" fill="#ffd166" stroke="#7a4a21" stroke-width="2"/>
    <circle cx="-10" cy="-8" r="8" fill="none" stroke="#ffd166" stroke-width="4.5"/>
    <circle cx="-10" cy="14" r="8" fill="none" stroke="#ffd166" stroke-width="4.5"/>
    <path d="M36 -24 l4 -8 M42 -14 l8 -4 M40 -20 l8 2" stroke="#fff3b0" stroke-width="2.6" stroke-linecap="round"/>
  </g>
  <path d="M34 34 C30 58 38 72 55 74 C74 72 82 56 78 32 C66 22 46 22 34 34Z" fill="url(#${g}skin)"/>
  <path d="M34 40 C28 64 34 84 28 100 C40 92 40 66 42 48Z" fill="#2b1d2e"/>
  <path d="M78 40 C84 62 80 82 86 96 C74 90 72 64 70 48Z" fill="#2b1d2e"/>
  <circle cx="56" cy="18" r="15" fill="#2b1d2e"/>
  <path d="M44 12 q12-10 24 0" fill="none" stroke="#5a4466" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="56" cy="34" rx="34" ry="10" fill="#2e9e5b"/>
  <path d="M30 34 C36 16 76 16 82 34 C66 27 46 27 30 34Z" fill="#5da653"/>
  <path d="M34 30 q22-9 44 0" fill="none" stroke="#8fce6e" stroke-width="3" opacity=".8"/>
  ${bloom(78, 24, 6, '#ff8fb3')}
  <ellipse cx="46" cy="50" rx="4.6" ry="6" fill="#241722"/><ellipse cx="66" cy="50" rx="4.6" ry="6" fill="#241722"/>
  <circle cx="44.5" cy="47.5" r="1.7" fill="#fff"/><circle cx="64.5" cy="47.5" r="1.7" fill="#fff"/>
  <path d="M40 41 q6-3 11 0 M61 41 q6-3 11 0" fill="none" stroke="#241722" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M56 52 q3 5 0 8" fill="none" stroke="#5a3423" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M47 65 q9 7 18 0" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
  <ellipse cx="39" cy="60" rx="6" ry="4" fill="#ff9d8a" opacity=".6"/><ellipse cx="73" cy="60" rx="6" ry="4" fill="#ff9d8a" opacity=".6"/>
  <circle cx="33" cy="58" r="3.4" fill="#ffd166"/><circle cx="79" cy="58" r="3.4" fill="#ffd166"/>
  ${keeperPresence()}
  ${keeperWeight()}
  ${keeperTexture()}
  ${keeperDepth()}
  </svg>`;
}
function foeEars(kind, foe) {
  if (kind === 'round') return `<circle cx="30" cy="30" r="15" fill="${foe.color}"/><circle cx="82" cy="30" r="15" fill="${foe.color}"/><circle cx="30" cy="32" r="7" fill="#f4a7b9"/><circle cx="82" cy="32" r="7" fill="#f4a7b9"/>`;
  if (kind === 'long') return `<path d="M32 38 Q18 2 34 0 Q46 14 42 38Z" fill="${foe.color}"/><path d="M80 38 Q94 2 78 0 Q66 14 70 38Z" fill="${foe.color}"/><path d="M34 30 Q28 12 35 8 Q40 18 38 30Z" fill="#f4a7b9"/><path d="M78 30 Q84 12 77 8 Q72 18 74 30Z" fill="#f4a7b9"/>`;
  if (kind === 'horn') return `<path d="M28 36 Q8 18 20 2 Q34 12 36 32Z" fill="#f3e2bd"/><path d="M84 36 Q104 18 92 2 Q78 12 76 32Z" fill="#f3e2bd"/>`;
  if (kind === 'antler') return `<path d="M34 34 Q26 8 8 2 M28 18 Q14 16 6 8 M78 34 Q86 8 104 2 M84 18 Q98 16 106 8" fill="none" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/>`;
  return `<path d="M28 42 L20 8 L48 26Z" fill="${foe.color}"/><path d="M84 42 L92 8 L64 26Z" fill="${foe.color}"/><path d="M30 34 L26 18 L40 27Z" fill="#f7b1a1"/><path d="M82 34 L86 18 L72 27Z" fill="#f7b1a1"/>`;
}
export function foeSvg(foe, torn = true) {
  const g = fid('foe');
  const crown = torn
    ? `<path d="M34 26 q22-12 44 0 l-4 12 q-18-8-36 0Z" fill="#fff3d6" stroke="#d9c49a" stroke-width="2"/><path d="M42 22 l6 10 M56 19 l4 12 M70 22 l-5 10" stroke="#d9a45c" stroke-width="2.2" stroke-dasharray="3 3"/>`
    : bloom(38, 20, 7, '#ff8fb3') + bloom(56, 13, 8, '#ffd166') + bloom(74, 20, 7, '#c39bff');
  return `<svg viewBox="0 0 112 104" role="img" aria-label="${foe.name}">
  <defs><radialGradient id="${g}fur" cx="36%" cy="22%" r="85%">
    <stop offset="0%" stop-color="${foe.light}"/><stop offset="52%" stop-color="${foe.color}"/><stop offset="100%" stop-color="${foe.dark}"/>
  </radialGradient></defs>
  <ellipse cx="56" cy="98" rx="42" ry="6" fill="#274b3a" opacity=".34"/>
  <path d="M88 76 q20 2 18-18 q14 16 2 28 q-10 10-24 4Z" fill="${foe.dark}"/>
  <path d="M28 70 q-6 18 0 28 l16 0 q0-16 4-26Z" fill="${foe.dark}"/>
  <path d="M68 70 q4 16 2 28 l16 0 q4-16-2-28Z" fill="${foe.dark}"/>
  <ellipse cx="36" cy="99" rx="13" ry="5" fill="${foe.dark}"/><ellipse cx="78" cy="99" rx="13" ry="5" fill="${foe.dark}"/>
  <path d="M22 62 L28 34 L46 22 L70 24 L88 40 L90 68 L76 92 L48 96 L28 84Z" fill="url(#${g}fur)" stroke="${foe.dark}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M36 78 L56 68 L76 78 L68 94 L44 94Z" fill="#e9d9bd" opacity=".92"/>
  <path d="M42 74 q14 8 28 0" fill="none" stroke="#d9c49a" stroke-width="2.2" stroke-dasharray="5 4"/>
  ${foeEars(foe.ears, foe)}
  <path d="M28 44 C32 24 80 24 84 44 C70 34 42 34 28 44Z" fill="${foe.light}" opacity=".65"/>
  ${crown}
  <path d="M32 44 l18 8 M80 44 l-18 8" stroke="#241722" stroke-width="5.4" stroke-linecap="round"/>
  <path d="M36 54 L50 58 L46 66 L36 62Z" fill="#ffb02e" stroke="#241722" stroke-width="2"/>
  <path d="M76 54 L62 58 L66 66 L76 62Z" fill="#ffb02e" stroke="#241722" stroke-width="2"/>
  <path d="M43 55 l1 9 M69 55 l-1 9" stroke="#241722" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M44 68 L68 68 L72 78 L56 84 L40 78Z" fill="#e9d9bd"/>
  <path d="M50 66 L62 66 L56 74Z" fill="#2e1a24"/>
  <path d="M42 78 L70 78 L64 92 L48 92Z" fill="#5e1f2a"/>
  <path d="M46 79 l3 11 6 -10 M60 79 l3 11 6 -10" fill="#fff8e8" stroke="#8a4b3a" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M28 66 l10 6 M27 74 l11 4 M84 66 l-10 6 M85 74 l-11 4" stroke="#fff3d6" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
  <path d="M30 62 q-6 10 0 20 M82 62 q6 10 0 20 M36 34 q-4 10 0 18 M76 34 q4 10 0 18" fill="none" stroke="${foe.dark}" stroke-width="2.6" stroke-linecap="round" opacity=".5"/>
  <path d="M24 66 q-12 4-14 16 l16 4 q2-10 6-16Z" fill="url(#${g}fur)"/>
  <path d="M88 66 q12 4 14 16 l-16 4 q-2-10-6-16Z" fill="url(#${g}fur)"/>
  <path d="M12 82 l-4 8 M18 84 l-1 8 M100 82 l4 8 M94 84 l1 8" stroke="#fff1dc" stroke-width="3" stroke-linecap="round"/>
  ${foePresence(foe, torn)}
  ${foeWeight(foe, torn)}
  ${foeTexture(foe, torn)}
  ${foeDepth(foe, torn)}
  </svg>`;
}
export function crownFlySvg(color) {
  return `<svg viewBox="0 0 72 44" width="72" height="44" aria-hidden="true">
    <path d="M8 34 Q36 8 64 34" fill="none" stroke="#2e9e5b" stroke-width="5" stroke-linecap="round"/>
    ${bloom(14, 28, 8, color)}${bloom(36, 16, 9, color)}${bloom(58, 28, 8, color)}
    <path d="M4 40 q10 4 18 0 M50 40 q10 4 18 0" fill="none" stroke="#fff3b0" stroke-width="2.6" stroke-linecap="round" opacity=".85"/>
  </svg>`;
}
export function backdropHtml() {
  const trees = [[6, 428, 44], [966, 428, 44]]
    .map(([x, y, s]) => `<div class="tree" style="left:${x}px;top:${y - s}px;width:${s}px;height:${s + 26}px">
      <svg viewBox="0 0 60 86" width="100%" height="100%"><path d="M27 58 h7 l3 26 h-13Z" fill="#6b4429"/><circle cx="30" cy="34" r="27" fill="#3f7d4a"/><circle cx="16" cy="44" r="17" fill="#5da653"/><circle cx="45" cy="44" r="17" fill="#2e6b33"/><circle cx="24" cy="24" r="7" fill="#8fce6e" opacity=".8"/><circle cx="40" cy="38" r="4" fill="#ff8fb3"/><circle cx="20" cy="48" r="3.4" fill="#ffd166"/></svg></div>`).join('');
  return `<div class="cloud" style="left:150px;top:84px;width:118px;height:30px"></div>
  <div class="cloud" style="left:560px;top:70px;width:92px;height:24px"></div>
  <div class="hills"><svg viewBox="0 0 1024 190" width="100%" height="100%" preserveAspectRatio="none">
    <path d="M0 118 Q180 38 380 92 T760 76 T1024 104 L1024 190 L0 190Z" fill="#9fd08a" opacity=".75"/>
    <path d="M0 150 Q240 82 520 128 T1024 138 L1024 190 L0 190Z" fill="#6fb46a" opacity=".9"/>
    <path d="M0 176 Q320 128 1024 168 L1024 190 L0 190Z" fill="#4c9455"/>
  </svg></div>${trees}`;
}
