// The keeper with her grafting shears, and the garden pests whose crowns
// get torn off. Big simple shapes, readable at a glance.
export function keeperSvg(w = 110, h = 170) {
  return `<svg viewBox="0 0 110 170" width="${w}" height="${h}" role="img" aria-label="Keeper Mira">
  <ellipse cx="55" cy="162" rx="38" ry="7" fill="rgba(43,29,58,.25)"/>
  <path d="M30 158 L38 92 Q40 74 56 74 Q72 74 74 92 L82 158 Q56 166 30 158Z" fill="#f5b921"/>
  <path d="M38 92 Q56 104 74 92 L78 128 Q56 138 34 128Z" fill="#e8890c"/>
  <circle cx="56" cy="56" r="27" fill="#8a5a3b"/>
  <path d="M28 52 Q30 22 56 20 Q84 22 84 52 Q70 38 56 40 Q40 38 28 52Z" fill="#2b1d3a"/>
  <path d="M22 40 Q56 18 92 40 L86 50 Q56 34 28 50Z" fill="#3d8fd1"/>
  <circle cx="47" cy="56" r="3.4" fill="#2b1d3a"/><circle cx="65" cy="56" r="3.4" fill="#2b1d3a"/>
  <path d="M49 68 Q56 73 63 68" fill="none" stroke="#2b1d3a" stroke-width="3" stroke-linecap="round"/>
  <circle cx="40" cy="64" r="5" fill="#ff9db0" opacity=".75"/><circle cx="72" cy="64" r="5" fill="#ff9db0" opacity=".75"/>
  <path d="M74 96 Q96 88 102 70" fill="none" stroke="#8a5a3b" stroke-width="11" stroke-linecap="round"/>
  <g transform="translate(102 62) rotate(24)">
    <path d="M0 0 L26 -16 M0 0 L28 6" stroke="#cfd8e3" stroke-width="6" stroke-linecap="round"/>
    <circle cx="-4" cy="-6" r="6" fill="none" stroke="#e23b3b" stroke-width="4"/>
    <circle cx="-4" cy="8" r="6" fill="none" stroke="#e23b3b" stroke-width="4"/>
  </g>
  <path d="M38 98 Q20 112 22 132" fill="none" stroke="#8a5a3b" stroke-width="11" stroke-linecap="round"/>
  <rect x="42" y="118" width="28" height="22" rx="5" fill="#7a4a21"/>
  <circle cx="50" cy="126" r="5" fill="#ff8fb3"/><circle cx="62" cy="124" r="5" fill="#ffd166"/>
  </svg>`;
}
export function foeSvg(foe, torn = true) {
  const c = foe.color, l = foe.light, d = foe.dark;
  return `<svg viewBox="0 0 120 112" role="img" aria-label="${foe.name}">
  <ellipse cx="60" cy="104" rx="42" ry="7" fill="rgba(43,29,58,.25)"/>
  <path d="M22 96 L30 52 Q36 30 62 28 L88 32 Q102 38 100 62 L96 96Z" fill="${c}"/>
  <ellipse cx="60" cy="78" rx="27" ry="18" fill="${l}"/>
  <circle cx="44" cy="50" r="8" fill="${d}" opacity=".4"/><circle cx="76" cy="44" r="9" fill="${d}" opacity=".4"/>
  ${foe.ears === 'point'
    ? `<path d="M36 36 L30 8 L54 26Z" fill="${c}"/><path d="M74 30 L84 6 L94 34Z" fill="${c}"/>`
    : `<circle cx="38" cy="30" r="14" fill="${c}"/><circle cx="84" cy="28" r="13" fill="${c}"/>`}
  ${torn ? `<path d="M40 30 Q60 16 82 30 L76 40 Q60 30 46 40Z" fill="#fff3d6"/>
    <path d="M48 32 l5 8 M62 28 l4 9 M74 31 l4 8" stroke="#e23b3b" stroke-width="3.4" stroke-linecap="round"/>`
    : `<g>${[0, 1, 2, 3].map(i => `<circle cx="${44 + i * 11}" cy="${24 - Math.sin(i / 3 * Math.PI) * 7}" r="7" fill="${['#ff8fb3', '#ffd166', '#c39bff', '#ff7a45'][i]}"/>`).join('')}</g>`}
  <circle cx="50" cy="56" r="7" fill="#fff"/><circle cx="52" cy="57" r="3.6" fill="#2b1d3a"/>
  <circle cx="74" cy="56" r="7" fill="#fff"/><circle cx="72" cy="57" r="3.6" fill="#2b1d3a"/>
  <path d="M50 74 Q62 66 74 74" fill="none" stroke="#2b1d3a" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M56 72 l3 8 l4 -8 M66 71 l3 8 l4 -8" fill="#fff"/>
  <path d="M24 70 Q8 80 14 94 M98 68 Q112 78 106 92" fill="none" stroke="${d}" stroke-width="10" stroke-linecap="round"/>
  </svg>`;
}
export function crownFlySvg(color) {
  return `<svg viewBox="0 0 70 44" width="64" height="40"><g>
  ${[0, 1, 2, 3, 4].map(i => `<circle cx="${12 + i * 12}" cy="${26 - Math.sin(i / 4 * Math.PI) * 12}" r="9" fill="${['#ff8fb3', '#ffd166', color, '#c39bff', '#ff7a45'][i]}" stroke="#fff" stroke-width="2"/>`).join('')}
  <path d="M6 34 Q35 22 64 34" fill="none" stroke="#2e9e5b" stroke-width="5" stroke-linecap="round"/></g></svg>`;
}
export function backdropHtml() {
  const trees = [[60, 300, 1], [150, 330, .7], [560, 318, .85], [660, 296, 1.1], [900, 322, .8], [970, 300, 1]]
    .map(([x, y, s]) => `<svg class="tree" style="left:${x}px;top:${y - 120}px" width="${70 * s}" height="${120 * s}" viewBox="0 0 70 120">
      <rect x="31" y="78" width="9" height="42" fill="#7a4a21"/>
      <path d="M35 2 L62 58 L46 58 L66 92 L4 92 L24 58 L8 58Z" fill="#2e7d4f"/>
      <circle cx="24" cy="66" r="5" fill="#ff8fb3"/><circle cx="46" cy="80" r="5" fill="#ffd166"/></svg>`).join('');
  const clouds = [[120, 92, 120], [430, 80, 90], [760, 96, 130], [920, 78, 80]]
    .map(([x, y, w]) => `<div class="cloud" style="left:${x}px;top:${y}px;width:${w}px;height:${w * .32}px"></div>`).join('');
  return `<div class="sky"></div>${clouds}
  <svg class="hills" viewBox="0 0 1024 190" preserveAspectRatio="none">
    <path d="M0 190 L0 110 Q180 30 380 96 Q560 150 720 84 Q900 20 1024 96 L1024 190Z" fill="#8fce6e"/>
    <path d="M0 190 L0 150 Q260 84 520 138 Q780 186 1024 130 L1024 190Z" fill="#74bd57"/>
  </svg>${trees}<div class="ground"></div><div class="path"></div>`;
}
