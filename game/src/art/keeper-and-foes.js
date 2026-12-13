// The keeper with her grafting shears, and the garden pests whose crowns
// get torn off. Big simple shapes, readable at a glance.
export function keeperSvg(w = 110, h = 170) {
  return `<svg viewBox="0 0 110 170" width="${w}" height="${h}" role="img" aria-label="Keeper Mira">
  <defs><linearGradient id="keeperDress" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ffd166"/><stop offset=".55" stop-color="#f5b921"/><stop offset="1" stop-color="#d97706"/>
  </linearGradient></defs>
  <ellipse cx="55" cy="163" rx="40" ry="7" fill="rgba(43,29,58,.3)"/>
  <ellipse cx="40" cy="160" rx="13" ry="5" fill="#2b1d3a"/><ellipse cx="72" cy="160" rx="13" ry="5" fill="#2b1d3a"/>
  <path d="M34 158 L40 138 L50 138 L48 158Z M62 158 L64 138 L74 138 L78 158Z" fill="#5b3a1e"/>
  <path d="M30 158 L38 92 Q40 74 56 74 Q72 74 74 92 L82 158 Q56 166 30 158Z" fill="url(#keeperDress)"/>
  <path d="M38 92 Q42 124 38 154 Q32 156 30 158 L38 92Z" fill="#b45309" opacity=".45"/>
  <path d="M74 92 Q78 124 82 158 Q76 160 72 160 L70 96Z" fill="#ffffff" opacity=".28"/>
  <path d="M38 92 Q56 104 74 92 L78 128 Q56 138 34 128Z" fill="#e8890c"/>
  <path d="M40 98 Q56 108 72 98 L74 122 Q56 130 38 122Z" fill="#f59e0b" opacity=".8"/>
  <path d="M42 106 Q56 113 70 106" fill="none" stroke="#fff3d6" stroke-width="3" stroke-dasharray="5 4" stroke-linecap="round"/>
  <circle cx="56" cy="56" r="27" fill="#8a5a3b"/>
  <ellipse cx="46" cy="46" rx="12" ry="9" fill="#a9744f" opacity=".8"/>
  <path d="M28 52 Q30 22 56 20 Q84 22 84 52 Q70 38 56 40 Q40 38 28 52Z" fill="#2b1d3a"/>
  <circle cx="82" cy="34" r="10" fill="#2b1d3a"/><circle cx="79" cy="30" r="4" fill="#4a3566"/>
  <path d="M22 40 Q56 18 92 40 L86 50 Q56 34 28 50Z" fill="#3d8fd1"/>
  <path d="M28 38 Q56 22 86 38" fill="none" stroke="#bfe3ff" stroke-width="4" stroke-linecap="round"/>
  <circle cx="84" cy="34" r="6" fill="#ff8fb3" stroke="#fff" stroke-width="2"/><circle cx="84" cy="34" r="2.4" fill="#ffd166"/>
  <circle cx="47" cy="56" r="3.6" fill="#2b1d3a"/><circle cx="65" cy="56" r="3.6" fill="#2b1d3a"/>
  <circle cx="48.4" cy="54.6" r="1.2" fill="#fff"/><circle cx="66.4" cy="54.6" r="1.2" fill="#fff"/>
  <path d="M42 49 Q47 46 52 49 M60 49 Q65 46 70 49" fill="none" stroke="#2b1d3a" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M49 68 Q56 74 63 68" fill="none" stroke="#2b1d3a" stroke-width="3" stroke-linecap="round"/>
  <circle cx="40" cy="64" r="5.4" fill="#ff9db0" opacity=".8"/><circle cx="72" cy="64" r="5.4" fill="#ff9db0" opacity=".8"/>
  <circle cx="30" cy="62" r="3.4" fill="#ffd166" stroke="#e8890c" stroke-width="1.6"/>
  <path d="M74 96 Q96 88 102 70" fill="none" stroke="#8a5a3b" stroke-width="11" stroke-linecap="round"/>
  <path d="M72 90 Q84 84 92 76" fill="none" stroke="#f5b921" stroke-width="13" stroke-linecap="round"/>
  <g transform="translate(102 62) rotate(24)">
    <path d="M0 0 L26 -16 M0 0 L28 6" stroke="#cfd8e3" stroke-width="6" stroke-linecap="round"/>
    <path d="M2 -2 L22 -14" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="-4" cy="-6" r="6" fill="none" stroke="#e23b3b" stroke-width="4"/>
    <circle cx="-4" cy="8" r="6" fill="none" stroke="#e23b3b" stroke-width="4"/>
    <circle cx="0" cy="0" r="3" fill="#ffd166" stroke="#e8890c" stroke-width="1.6"/>
  </g>
  <path d="M38 98 Q20 112 22 132" fill="none" stroke="#8a5a3b" stroke-width="11" stroke-linecap="round"/>
  <path d="M40 92 Q28 102 24 116" fill="none" stroke="#f5b921" stroke-width="13" stroke-linecap="round"/>
  <rect x="42" y="118" width="28" height="22" rx="5" fill="#7a4a21"/>
  <path d="M42 124 Q56 130 70 124 L70 118 L42 118Z" fill="#96602c"/>
  <path d="M46 136 Q56 140 66 136" fill="none" stroke="#ffd166" stroke-width="2.4" stroke-dasharray="4 3" stroke-linecap="round"/>
  <circle cx="50" cy="128" r="5" fill="#ff8fb3"/><circle cx="62" cy="126" r="5" fill="#ffd166"/>
  <circle cx="48.6" cy="126.6" r="1.6" fill="#fff"/><circle cx="60.6" cy="124.6" r="1.6" fill="#fff"/>
  </svg>`;
}
export function foeSvg(foe, torn = true) {
  const c = foe.color, l = foe.light, d = foe.dark;
  const uid = foe.name.replace(/[^a-z]/gi, '');
  return `<svg viewBox="0 0 120 112" role="img" aria-label="${foe.name}">
  <defs><linearGradient id="foe${uid}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${l}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${d}"/>
  </linearGradient></defs>
  <ellipse cx="60" cy="105" rx="44" ry="7" fill="rgba(43,29,58,.3)"/>
  <ellipse cx="38" cy="102" rx="15" ry="6" fill="#2b1d3a"/><ellipse cx="84" cy="102" rx="15" ry="6" fill="#2b1d3a"/>
  <path d="M30 99 l0 5 M38 98 l0 6 M46 99 l0 5 M76 99 l0 5 M84 98 l0 6 M92 99 l0 5" stroke="#fff3d6" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M22 96 L30 52 Q36 30 62 28 L88 32 Q102 38 100 62 L96 96Z" fill="url(#foe${uid})"/>
  <path d="M30 52 Q36 30 62 28 L88 32 Q96 36 99 46 Q70 34 40 40 Q32 44 30 52Z" fill="#ffffff" opacity=".3"/>
  <path d="M22 96 L30 52 Q32 42 38 36 L34 96Z" fill="${d}" opacity=".4"/>
  <ellipse cx="60" cy="79" rx="28" ry="18" fill="${l}"/>
  <ellipse cx="60" cy="76" rx="28" ry="16" fill="#ffffff" opacity=".35"/>
  <ellipse cx="60" cy="79" rx="21" ry="13" fill="none" stroke="rgba(43,29,58,.3)" stroke-width="2.4" stroke-dasharray="5 4"/>
  <circle cx="44" cy="50" r="8" fill="${d}" opacity=".35"/><circle cx="76" cy="44" r="9" fill="${d}" opacity=".35"/>
  <circle cx="41" cy="47" r="3" fill="${l}" opacity=".7"/><circle cx="73" cy="41" r="3.4" fill="${l}" opacity=".7"/>
  ${foe.ears === 'point'
    ? `<path d="M36 36 L30 8 L54 26Z" fill="${c}"/><path d="M37 30 L34 16 L47 25Z" fill="#ffb3c2"/>
       <path d="M74 30 L84 6 L94 34Z" fill="${c}"/><path d="M79 27 L84 14 L90 30Z" fill="#ffb3c2"/>`
    : `<circle cx="38" cy="30" r="14" fill="${c}"/><circle cx="38" cy="30" r="7" fill="#ffb3c2"/>
       <circle cx="84" cy="28" r="13" fill="${c}"/><circle cx="84" cy="28" r="6.5" fill="#ffb3c2"/>`}
  ${torn ? `<path d="M40 30 Q60 16 82 30 L76 40 Q60 30 46 40Z" fill="#fff3d6"/>
    <path d="M42 28 Q60 17 80 28" fill="none" stroke="#e8cf9e" stroke-width="3" stroke-linecap="round"/>
    <path d="M48 32 l5 8 M62 28 l4 9 M74 31 l4 8" stroke="#e23b3b" stroke-width="3.4" stroke-linecap="round"/>`
    : `<g>${[0, 1, 2, 3].map(i => `<circle cx="${44 + i * 11}" cy="${24 - Math.sin(i / 3 * Math.PI) * 7}" r="7" fill="${['#ff8fb3', '#ffd166', '#c39bff', '#ff7a45'][i]}" stroke="#fff" stroke-width="1.8"/>`).join('')}</g>`}
  <path d="M41 47 L57 52 M83 47 L67 52" stroke="#2b1d3a" stroke-width="4" stroke-linecap="round"/>
  <circle cx="50" cy="58" r="7.4" fill="#fff"/><circle cx="52" cy="59" r="3.8" fill="#2b1d3a"/>
  <circle cx="74" cy="58" r="7.4" fill="#fff"/><circle cx="72" cy="59" r="3.8" fill="#2b1d3a"/>
  <circle cx="53.6" cy="57.4" r="1.4" fill="#fff"/><circle cx="73.6" cy="57.4" r="1.4" fill="#fff"/>
  <circle cx="40" cy="68" r="5.4" fill="#ff9db0" opacity=".65"/><circle cx="84" cy="68" r="5.4" fill="#ff9db0" opacity=".65"/>
  <path d="M50 75 Q62 67 74 75" fill="none" stroke="#2b1d3a" stroke-width="3.6" stroke-linecap="round"/>
  <path d="M56 73 l3 8 l4 -8 M66 72 l3 8 l4 -8" fill="#fff" stroke="rgba(43,29,58,.3)" stroke-width="1.2"/>
  <path d="M24 70 Q6 80 13 95" fill="none" stroke="${d}" stroke-width="11" stroke-linecap="round"/>
  <path d="M98 68 Q114 78 107 93" fill="none" stroke="${d}" stroke-width="11" stroke-linecap="round"/>
  <path d="M20 68 Q10 76 13 88 M100 66 Q110 74 107 86" fill="none" stroke="${l}" stroke-width="4" stroke-linecap="round" opacity=".8"/>
  <circle cx="14" cy="96" r="7" fill="${d}"/><circle cx="106" cy="94" r="7" fill="${d}"/>
  <path d="M9 101 l-3 6 M15 102 l0 7 M101 99 l-2 7 M108 99 l3 6" stroke="#fff3d6" stroke-width="2.8" stroke-linecap="round"/>
  </svg>`;
}
export function crownFlySvg(color) {
  return `<svg viewBox="0 0 70 44" width="64" height="40"><g>
  <path d="M2 40 Q20 30 34 34 M8 43 Q24 36 38 38" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="5 5" stroke-linecap="round" opacity=".85"/>
  ${[0, 1, 2, 3, 4].map(i => `<circle cx="${12 + i * 12}" cy="${26 - Math.sin(i / 4 * Math.PI) * 12}" r="9" fill="${['#ff8fb3', '#ffd166', color, '#c39bff', '#ff7a45'][i]}" stroke="#fff" stroke-width="2"/>
    <circle cx="${9 + i * 12}" cy="${23 - Math.sin(i / 4 * Math.PI) * 12}" r="2.6" fill="#fff" opacity=".85"/>`).join('')}
  <path d="M6 34 Q35 22 64 34" fill="none" stroke="#2e9e5b" stroke-width="5" stroke-linecap="round"/>
  <path d="M14 32 q4 -7 10 -7 q-2 7 -10 7 M46 29 q5 -6 11 -5 q-3 6 -11 5" fill="#74bd57" stroke="rgba(43,29,58,.3)" stroke-width="1.4"/></g></svg>`;
}
export function backdropHtml() {
  const trees = [[60, 300, 1], [150, 330, .7], [560, 318, .85], [660, 296, 1.1], [900, 322, .8], [970, 300, 1]]
    .map(([x, y, s]) => `<svg class="tree" style="left:${x}px;top:${y - 120}px" width="${70 * s}" height="${120 * s}" viewBox="0 0 70 120">
      <ellipse cx="35" cy="118" rx="26" ry="5" fill="rgba(43,29,58,.25)"/>
      <rect x="31" y="78" width="9" height="42" fill="#7a4a21"/>
      <rect x="31" y="78" width="4" height="42" fill="#96602c"/>
      <path d="M35 2 L62 58 L46 58 L66 92 L4 92 L24 58 L8 58Z" fill="#2e7d4f"/>
      <path d="M35 2 L48 34 L38 34 L54 62 L42 62 L56 88 L35 88Z" fill="#3da866" opacity=".85"/>
      <path d="M35 2 L22 34 L32 34 L16 62 L28 62 L14 88 L35 88Z" fill="#1f5c39" opacity=".7"/>
      <circle cx="24" cy="66" r="5" fill="#ff8fb3"/><circle cx="46" cy="80" r="5" fill="#ffd166"/>
      <circle cx="22.4" cy="64.4" r="1.7" fill="#fff"/><circle cx="44.4" cy="78.4" r="1.7" fill="#fff"/></svg>`).join('');
  const clouds = [[120, 92, 120], [430, 80, 90], [760, 96, 130], [920, 78, 80]]
    .map(([x, y, w]) => `<div class="cloud" style="left:${x}px;top:${y}px;width:${w}px;height:${w * .32}px"></div>`).join('');
  return `<div class="sky"></div>${clouds}
  <svg class="hills" viewBox="0 0 1024 190" preserveAspectRatio="none">
    <path d="M0 190 L0 110 Q180 30 380 96 Q560 150 720 84 Q900 20 1024 96 L1024 190Z" fill="#8fce6e"/>
    <path d="M0 190 L0 150 Q260 84 520 138 Q780 186 1024 130 L1024 190Z" fill="#74bd57"/>
    <path d="M60 128 q4 -10 9 -11 M150 108 q4 -10 9 -11 M430 126 q4 -10 9 -11 M700 112 q4 -10 9 -11 M900 104 q4 -10 9 -11" fill="none" stroke="#4c9440" stroke-width="4" stroke-linecap="round"/>
    <circle cx="120" cy="140" r="5" fill="#ff8fb3"/><circle cx="520" cy="150" r="5" fill="#ffd166"/><circle cx="820" cy="128" r="5" fill="#ff8fb3"/><circle cx="960" cy="146" r="5" fill="#fff3d6"/>
  </svg>${trees}<div class="ground"></div><div class="path"></div>`;
}
