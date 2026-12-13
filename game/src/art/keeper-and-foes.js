// Keeper Mira, the crown-torn garden pests, flying crowns and the
// cover backdrop. Figures fill their frames: Mira stands boot to hat
// with shears raised clear of the beast tail on a cream halo, gold
// finger loops and open blades with a sparkle at the cut, each foe
// has legs, claws and a tail under its angry head, and a torn crown
// leaves a bandaged stub while an intact foe still wears its flower
// crown. Dress folds, apron tools, hair strands and foe fur strokes
// keep the figures from reading flat at contact-sheet size.
function petals(x, y, r, color) {
  let p = '';
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    p += `<circle cx="${(x + Math.cos(a) * r).toFixed(1)}" cy="${(y + Math.sin(a) * r).toFixed(1)}" r="${(r * 0.7).toFixed(1)}" fill="${color}"/>`;
  }
  return p + `<circle cx="${x}" cy="${y}" r="${(r * 0.6).toFixed(1)}" fill="#ffd166"/>`;
}
export function keeperSvg(w = 110, h = 170) {
  return `<svg width="${w}" height="${h}" viewBox="0 0 110 170" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Keeper Mira">
<ellipse cx="55" cy="163" rx="38" ry="6" fill="rgba(43,29,58,.3)"/>
<path d="M38 128 l-3 28 h15 l3 -28Z M62 128 l4 28 h15 l-4 -28Z" fill="#5b3a8e"/>
<path d="M36 140 h15 M63 140 h15" stroke="#ffd166" stroke-width="3"/>
<path d="M30 154 q14 -6 24 0 l0 8 q-14 4 -26 0Z M60 154 q14 -6 25 0 l1 8 q-15 4 -27 0Z" fill="#3a2560"/>
<path d="M32 158 h20 M62 158 h21" stroke="#7ee08a" stroke-width="2.4" stroke-linecap="round"/>
<path d="M30 66 C22 96 20 120 24 140 L88 140 C92 118 88 92 78 66 C64 56 44 56 30 66Z" fill="#f5b921" stroke="#b97d00" stroke-width="3"/>
<path d="M36 74 C30 98 30 120 34 138 M76 74 C82 98 82 120 78 138" fill="none" stroke="#b97d00" stroke-width="2.4" opacity=".55" stroke-linecap="round"/>
<path d="M26 132 q30 8 60 0 l2 8 L24 140Z" fill="#e8763a" stroke="#b84e1e" stroke-width="2.4"/>
<path d="M38 78 L74 78 L80 136 L32 136Z" fill="#fff3d6" stroke="#d9b878" stroke-width="2.5" stroke-dasharray="6 5"/>
<path d="M42 82 L70 82 L72 94 L40 94Z" fill="#ffe9b8" stroke="#d9b878" stroke-width="2"/>
<rect x="40" y="118" width="15" height="14" rx="3" fill="#ffe9b8" stroke="#d9b878" stroke-width="2"/>
<path d="M44 118 l3 -8 M50 118 l5 -7" stroke="#8a9bb0" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="56" cy="104" r="6" fill="#ff8fb3"/><circle cx="64" cy="122" r="5" fill="#7ee08a"/>
<path d="M44 64 q12 8 24 0 l-4 10 q-8 4 -16 0Z" fill="#e84a6f" stroke="#8e2440" stroke-width="2.4"/>
<path d="M32 72 C16 84 10 100 14 114 L28 118 C30 102 34 90 40 82Z" fill="#e8763a" stroke="#b84e1e" stroke-width="3"/>
<circle cx="18" cy="118" r="9" fill="#8a5a3b" stroke="#5f3a1a" stroke-width="2.5"/>
<circle cx="86" cy="20" r="23" fill="#fff8e6" opacity=".95"/>
<circle cx="86" cy="20" r="23" fill="none" stroke="#ffd166" stroke-width="3" stroke-dasharray="4 5"/>
<path d="M74 72 C88 62 94 50 92 38 L78 34 C76 46 70 56 64 64Z" fill="#e8763a" stroke="#b84e1e" stroke-width="3"/>
<path d="M78 40 q8 2 13 -2 l1 8 q-7 4 -13 1Z" fill="#fff3d6" stroke="#d9b878" stroke-width="2"/>
<path d="M88 36 L108 2 L97 1 L81 29Z" fill="#e8f1f8" stroke="#5f7a92" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M82 36 L63 4 L74 2 L89 29Z" fill="#c9d9e8" stroke="#5f7a92" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M89 31 L103 8 M81 31 L69 9" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="79" cy="42" r="7.5" fill="none" stroke="#e8a33d" stroke-width="4"/>
<circle cx="94" cy="43" r="7.5" fill="none" stroke="#e8a33d" stroke-width="4"/>
<circle cx="87" cy="35" r="8" fill="#8a5a3b" stroke="#5f3a1a" stroke-width="2.5"/>
<circle cx="86" cy="30" r="4" fill="#ffd166" stroke="#b97d00" stroke-width="2"/>
<path d="M86 0 l2 6 l6 1 l-5 4 l1 6 l-5 -3 l-5 3 l1 -6 l-5 -4 l6 -1Z" fill="#ffd21f" stroke="#e8a33d" stroke-width="1.4" transform="translate(0 3) scale(.72) translate(34 0)"/>
<rect x="70" y="112" width="24" height="22" rx="6" fill="#2e9e5b" stroke="#176b33" stroke-width="2.5"/>
<path d="M70 120 h24" stroke="#ffd166" stroke-width="4"/>${petals(82, 128, 5, '#ff8fb3')}
<circle cx="55" cy="42" r="25" fill="#8a5a3b" stroke="#5f3a1a" stroke-width="3"/>
<ellipse cx="46" cy="34" rx="12" ry="8" fill="#a9744f" opacity=".7"/>
<path d="M30 40 C28 18 44 8 56 10 C72 12 82 24 80 42 C70 30 42 30 30 40Z" fill="#2b1d3a"/>
<path d="M38 22 q10 -7 22 -4 M34 30 q12 -8 26 -6" fill="none" stroke="#5b3a8e" stroke-width="2.4" stroke-linecap="round"/>
<path d="M31 42 q-3 14 3 24 M79 42 q3 14 -3 24" fill="none" stroke="#2b1d3a" stroke-width="5" stroke-linecap="round"/>
<circle cx="82" cy="24" r="10" fill="#2b1d3a"/>${petals(84, 16, 6, '#ff8fb3')}
<path d="M24 30 Q55 8 88 30 L84 38 Q55 22 28 38Z" fill="#2e9e5b" stroke="#176b33" stroke-width="3"/>
<path d="M34 27 q21 -11 42 0" fill="none" stroke="#7ee08a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M40 38 q6 -3 11 0 M60 38 q6 -3 11 0" fill="none" stroke="#2b1d3a" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="46" cy="44" r="3.6" fill="#2b1d3a"/><circle cx="65" cy="44" r="3.6" fill="#2b1d3a"/>
<circle cx="47.4" cy="42.6" r="1.3" fill="#fff"/><circle cx="66.4" cy="42.6" r="1.3" fill="#fff"/>
<path d="M42 41 l-4 -3 M69 41 l4 -3" stroke="#2b1d3a" stroke-width="2.2" stroke-linecap="round"/>
<path d="M55 47 q3 4 0 7" fill="none" stroke="#5f3a1a" stroke-width="2.2" stroke-linecap="round"/>
<path d="M47 57 q8 7 17 0 q-3 6 -9 6 q-6 0 -8 -6Z" fill="#fff" stroke="#2b1d3a" stroke-width="2.2"/>
<ellipse cx="38" cy="54" rx="6" ry="4" fill="#ff9db0"/><ellipse cx="73" cy="54" rx="6" ry="4" fill="#ff9db0"/>
<circle cx="29" cy="52" r="4" fill="#ffd166"/><circle cx="81" cy="52" r="4" fill="#ffd166"/>
</svg>`;
}
function foeEars(kind, f) {
  if (kind === 'long') return `<ellipse cx="38" cy="16" rx="8" ry="17" fill="${f.color}" stroke="${f.dark}" stroke-width="3" transform="rotate(-12 38 16)"/><ellipse cx="82" cy="16" rx="8" ry="17" fill="${f.color}" stroke="${f.dark}" stroke-width="3" transform="rotate(12 82 16)"/><ellipse cx="38" cy="17" rx="3.5" ry="11" fill="#ffb3c7"/><ellipse cx="82" cy="17" rx="3.5" ry="11" fill="#ffb3c7"/>`;
  if (kind === 'antler') return `<path d="M40 24 q-10 -16 -24 -20 M32 14 q-12 -2 -18 -12 M80 24 q10 -16 24 -20 M88 14 q12 -2 18 -12" fill="none" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/>`;
  if (kind === 'round') return `<circle cx="32" cy="28" r="13" fill="${f.color}" stroke="${f.dark}" stroke-width="3"/><circle cx="88" cy="28" r="13" fill="${f.color}" stroke="${f.dark}" stroke-width="3"/><circle cx="32" cy="28" r="6" fill="#ffb3c7"/><circle cx="88" cy="28" r="6" fill="#ffb3c7"/>`;
  return `<path d="M28 34 L24 6 L48 22Z M92 34 L96 6 L72 22Z" fill="${f.color}" stroke="${f.dark}" stroke-width="3" stroke-linejoin="round"/><path d="M32 28 L30 15 L42 23Z M88 28 L90 15 L78 23Z" fill="#ffb3c7"/>`;
}
export function foeSvg(foe, torn = true) {
  const f = foe || { color: '#c98a5a', light: '#f2d9b8', dark: '#8e5a2e', ears: 'point' };
  const crown = torn
    ? `<path d="M38 22 q22 -12 44 0 l-3 11 q-19 -8 -38 0Z" fill="#fff3d6" stroke="#d9b878" stroke-width="2.5"/><path d="M40 25 q20 -9 40 0" fill="none" stroke="#d9b878" stroke-width="2"/><path d="M46 18 l6 10 M60 15 l5 11 M74 18 l4 10" stroke="#e84a6f" stroke-width="3" stroke-linecap="round"/><circle cx="53" cy="20" r="2.4" fill="#e84a6f"/><circle cx="68" cy="19" r="2.4" fill="#e84a6f"/><path d="M82 24 q10 2 12 10 l-8 3 q-2 -7 -7 -10Z" fill="#fff3d6" stroke="#d9b878" stroke-width="2"/>`
    : petals(42, 14, 7, '#ff8fb3') + petals(60, 9, 8, '#ffd166') + petals(78, 14, 7, '#c39bff');
  return `<svg width="112" height="104" viewBox="0 0 120 112" preserveAspectRatio="xMidYMid meet" role="img" aria-label="garden foe">
<ellipse cx="60" cy="106" rx="42" ry="6" fill="rgba(43,29,58,.3)"/>
<path d="M24 84 C8 82 2 68 10 58 C16 50 26 56 26 66" fill="none" stroke="${f.dark}" stroke-width="9" stroke-linecap="round"/>
<path d="M38 88 l-3 15 h14 l3 -15Z M70 88 l3 15 h14 l-4 -15Z" fill="${f.dark}"/>
<ellipse cx="40" cy="104" rx="11" ry="5" fill="${f.dark}"/><ellipse cx="82" cy="104" rx="11" ry="5" fill="${f.dark}"/>
<path d="M26 58 C20 34 38 20 60 20 C82 20 100 34 94 58 C100 82 84 96 60 96 C36 96 20 82 26 58Z" fill="${f.color}" stroke="${f.dark}" stroke-width="3.5"/>
<path d="M34 34 q-6 18 0 36 M86 34 q6 18 0 36 M46 26 q-4 12 -1 24 M74 26 q4 12 1 24" fill="none" stroke="${f.dark}" stroke-width="2.4" opacity=".45" stroke-linecap="round"/>
<path d="M30 52 q7 7 5 15 q7 -5 13 -3 M90 52 q-7 7 -5 15 q-7 -5 -13 -3" fill="none" stroke="${f.light}" stroke-width="2.6" opacity=".8" stroke-linecap="round"/>
<ellipse cx="60" cy="78" rx="24" ry="17" fill="${f.light}" stroke="${f.dark}" stroke-width="2.5" stroke-dasharray="5 4"/>
<path d="M46 72 q14 6 28 0 M48 84 q12 5 24 0" fill="none" stroke="${f.dark}" stroke-width="1.8" opacity=".4" stroke-linecap="round"/>
<path d="M28 62 C14 66 8 78 12 88 L26 86 C26 76 28 69 32 65Z M92 62 C106 66 112 78 108 88 L94 86 C94 76 92 69 88 65Z" fill="${f.color}" stroke="${f.dark}" stroke-width="3"/>
<path d="M12 88 l-4 8 M19 89 l-1 8 M108 88 l4 8 M101 89 l1 8" stroke="#fff3d6" stroke-width="3" stroke-linecap="round"/>
${foeEars(f.ears, f)}${crown}
<circle cx="46" cy="48" r="5.5" fill="#2b1d3a"/><circle cx="74" cy="48" r="5.5" fill="#2b1d3a"/>
<circle cx="48" cy="46" r="2" fill="#fff"/><circle cx="76" cy="46" r="2" fill="#fff"/>
<path d="M36 38 l18 7 M84 38 l-18 7" stroke="${f.dark}" stroke-width="4.5" stroke-linecap="round"/>
<ellipse cx="60" cy="58" rx="7" ry="5" fill="${f.dark}"/>
<path d="M46 68 q14 8 28 0 M52 71 l3 8 l5 -7 M66 72 l4 7 l4 -8" fill="#fff" stroke="#2b1d3a" stroke-width="2.4" stroke-linejoin="round"/>
<ellipse cx="34" cy="60" rx="7" ry="4.5" fill="#ff9db0" opacity=".75"/><ellipse cx="86" cy="60" rx="7" ry="4.5" fill="#ff9db0" opacity=".75"/>
</svg>`;
}
export function crownFlySvg(color) {
  return `<svg width="54" height="40" viewBox="0 0 54 40" role="img" aria-label="torn crown flying">
<path d="M6 30 Q27 12 48 30 L44 37 Q27 25 10 37Z" fill="#2e9e5b" stroke="#176b33" stroke-width="2.5"/>
${petals(14, 24, 7, color)}${petals(27, 17, 8, '#ffd166')}${petals(40, 24, 7, color)}
<path d="M2 36 q8 3 14 0 M38 38 q8 3 14 -1" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".85"/>
</svg>`;
}
function tree(x, bottom, s, tone) {
  return `<svg class="tree" style="left:${x}px;bottom:${bottom}px" width="${70 * s}" height="${110 * s}" viewBox="0 0 70 110"><rect x="31" y="72" width="9" height="36" rx="4" fill="#7a4a21"/><path d="M35 4 L58 52 L46 52 L64 82 L6 82 L24 52 L12 52Z" fill="${tone}" stroke="#1e5c2e" stroke-width="3" stroke-linejoin="round"/><circle cx="26" cy="58" r="4" fill="#ff8fb3"/><circle cx="46" cy="70" r="4" fill="#ffd166"/><circle cx="36" cy="40" r="4" fill="#fff3d6"/></svg>`;
}
export function backdropHtml() {
  return `<div class="sky"></div>
<svg class="hills" viewBox="0 0 1024 190" preserveAspectRatio="none"><path d="M0 190 L0 110 Q180 40 380 96 Q560 146 740 84 Q900 34 1024 92 L1024 190Z" fill="#8fce6e" opacity=".75"/><path d="M0 190 L0 146 Q240 92 480 132 Q720 170 1024 126 L1024 190Z" fill="#6faf4e" opacity=".8"/></svg>
<div class="ground"></div><div class="path"></div>
<div class="cloud" style="left:150px;top:86px;width:92px;height:26px"></div>
<div class="cloud" style="left:560px;top:78px;width:76px;height:22px"></div>
<div class="cloud" style="right:120px;top:92px;width:64px;height:20px"></div>
${tree(96, 150, 1, '#2e8e4e')}${tree(596, 156, 0.85, '#35995a')}${tree(930, 150, 1, '#2e8e4e')}`;
}
