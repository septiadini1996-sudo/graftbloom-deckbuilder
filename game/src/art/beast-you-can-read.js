// The grafted garden beast, drawn big and clean: a crowned head, a round
// body and a root tail, each part a different species so the graft reads
// in one glance at contact-sheet size.
export function beastSvg(crown, body, root, w = 430, h = 300) {
  const uid = `${crown.name}${body.name}${root.name}`.replace(/[^a-z]/gi, '');
  return `<svg viewBox="0 0 430 300" width="${w}" height="${h}" role="img" aria-label="${crown.name}${body.name}${root.name}">
  <defs>
    <linearGradient id="body${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${body.light}"/><stop offset=".45" stop-color="${body.color}"/><stop offset="1" stop-color="${body.dark}"/>
    </linearGradient>
    <linearGradient id="head${uid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${crown.light}"/><stop offset=".55" stop-color="${crown.color}"/><stop offset="1" stop-color="${crown.dark}"/>
    </linearGradient>
    <linearGradient id="tail${uid}" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="${root.dark}"/><stop offset=".6" stop-color="${root.color}"/><stop offset="1" stop-color="${root.light}"/>
    </linearGradient>
    <radialGradient id="bloom${uid}" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#ffe45c" stop-opacity=".85"/><stop offset="1" stop-color="#ffe45c" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <ellipse cx="215" cy="280" rx="158" ry="17" fill="rgba(43,29,58,.28)"/>
  <ellipse cx="205" cy="276" rx="118" ry="11" fill="rgba(43,29,58,.22)"/>
  ${rootTail(root, uid)}
  ${bodyShape(body, uid)}
  ${crownHead(crown, uid)}
  </svg>`;
}
function rootTail(r, uid) {
  return `<g>
    <path d="M124 226 C44 218 14 154 42 96 C57 64 94 54 107 80 C118 103 93 121 78 105" fill="none" stroke="${r.dark}" stroke-width="31" stroke-linecap="round" opacity=".45"/>
    <path d="M120 220 C40 210 18 150 44 96 C58 66 92 58 104 82 C114 102 92 118 78 104" fill="none" stroke="url(#tail${uid})" stroke-width="26" stroke-linecap="round"/>
    <path d="M118 212 C52 204 28 152 48 104" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity=".35"/>
    <path d="M96 216 l-4 14 M62 196 l-10 11 M38 158 l-14 6 M38 118 l-13 -3 M58 82 l-9 -11 M92 66 l-2 -14" stroke="${r.dark}" stroke-width="5" stroke-linecap="round" opacity=".55"/>
    ${leaf(52, 84, -30, r.light)}${leaf(86, 66, 18, r.color)}${leaf(34, 128, -58, r.light)}${leaf(70, 168, -80, r.color)}${leaf(104, 128, 42, r.light)}
    <circle cx="104" cy="82" r="30" fill="url(#bloom${uid})"/>
    ${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="104" cy="68" rx="7" ry="12" fill="#ff8fb3" stroke="#fff" stroke-width="2" transform="rotate(${a} 104 82)"/>`).join('')}
    <circle cx="104" cy="82" r="7" fill="#ffd166" stroke="#e8890c" stroke-width="2"/>
    <circle cx="101" cy="79" r="2" fill="#fff3d6"/>
  </g>`;
}
function leaf(x, y, rot, fill) {
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
    <path d="M0 0 Q16 -18 34 -14 Q28 6 6 10 Z" fill="${fill}" stroke="rgba(43,29,58,.4)" stroke-width="2"/>
    <path d="M3 2 Q16 -6 30 -11 M12 -2 l3 -6 M20 -5 l3 -5" fill="none" stroke="rgba(43,29,58,.35)" stroke-width="1.8" stroke-linecap="round"/></g>`;
}
function bodyShape(b, uid) {
  return `<g>
    <path d="M118 268 L132 196 Q140 160 182 148 L286 140 Q344 142 356 190 L348 268 Q344 282 326 282 L150 282 Q122 282 118 268 Z" fill="url(#body${uid})"/>
    <path d="M132 196 Q140 160 182 148 L286 140 Q330 142 348 176 Q300 158 220 160 Q158 164 132 196Z" fill="#ffffff" opacity=".28"/>
    <path d="M118 268 L132 196 Q136 176 152 162 L146 282 L150 282 Q122 282 118 268Z" fill="${b.dark}" opacity=".35"/>
    <path d="M356 190 L348 268 Q344 282 326 282 L318 282 L330 168 Q348 172 356 190Z" fill="${b.dark}" opacity=".3"/>
    <path d="M150 150 Q240 136 330 148" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity=".5"/>
    <ellipse cx="238" cy="240" rx="74" ry="43" fill="#fff3d6"/>
    <ellipse cx="238" cy="236" rx="74" ry="43" fill="#ffffff" opacity=".35"/>
    <ellipse cx="238" cy="240" rx="64" ry="35" fill="none" stroke="#d9b878" stroke-width="3" stroke-dasharray="7 6"/>
    <path d="M196 226 Q238 214 280 226 M202 252 Q238 262 274 252" fill="none" stroke="#e8cf9e" stroke-width="4" stroke-linecap="round"/>
    ${spots(b)}
    ${mossSpeckle(b)}
    <path d="M146 282 q4 -30 28 -34 l10 34 Z" fill="${b.dark}"/>
    <path d="M298 282 q2 -32 28 -36 l10 36 Z" fill="${b.dark}"/>
    <path d="M154 258 q10 -6 20 -2 M306 256 q10 -6 20 -2" fill="none" stroke="${b.light}" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="164" cy="285" rx="23" ry="8" fill="#2b1d3a"/>
    <ellipse cx="322" cy="285" rx="23" ry="8" fill="#2b1d3a"/>
    <path d="M152 281 l0 6 M164 280 l0 7 M176 281 l0 6 M310 281 l0 6 M322 280 l0 7 M334 281 l0 6" stroke="#fff3d6" stroke-width="3" stroke-linecap="round"/>
    <path d="M122 206 Q102 236 122 260" fill="none" stroke="${b.dark}" stroke-width="19" stroke-linecap="round"/>
    <path d="M118 212 Q106 234 118 252" fill="none" stroke="${b.light}" stroke-width="6" stroke-linecap="round" opacity=".7"/>
    <path d="M350 200 Q374 228 356 256" fill="none" stroke="${b.dark}" stroke-width="19" stroke-linecap="round"/>
    <path d="M354 208 Q368 230 356 248" fill="none" stroke="${b.light}" stroke-width="6" stroke-linecap="round" opacity=".7"/>
    <circle cx="124" cy="262" r="11" fill="${b.dark}"/><circle cx="354" cy="258" r="11" fill="${b.dark}"/>
    <path d="M118 268 l-4 7 M126 269 l0 8 M348 264 l-3 8 M357 264 l2 8" stroke="#fff3d6" stroke-width="3.4" stroke-linecap="round"/>
  </g>`;
}
function spots(b) {
  const pts = [[186, 176], [238, 164], [292, 178], [210, 202], [272, 206], [168, 222], [312, 228]];
  return pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${9 + (i % 3) * 3}" fill="${b.dark}" opacity=".32"/>
    <circle cx="${x - 3}" cy="${y - 3}" r="${3 + (i % 3)}" fill="${b.light}" opacity=".55"/>`).join('');
}
function mossSpeckle(b) {
  const pts = [[160, 186], [205, 158], [262, 152], [318, 166], [176, 240], [330, 206], [226, 188], [296, 196], [150, 214], [340, 238]];
  return pts.map(([x, y], i) => `<path d="M${x} ${y} q3 -8 7 -9 M${x + 6} ${y} q1 -9 6 -11" fill="none" stroke="${i % 2 ? b.light : b.dark}" stroke-width="3" stroke-linecap="round" opacity=".65"/>`).join('');
}
function crownHead(c, uid) {
  return `<g>
    ${antlers(c)}
    <path d="M286 138 Q282 84 330 62 Q386 44 404 88 Q414 118 392 140 L356 158 Q306 168 286 138 Z" fill="url(#head${uid})"/>
    <path d="M292 116 Q296 80 334 64 Q316 92 314 128 Q300 132 292 116Z" fill="#ffffff" opacity=".3"/>
    <path d="M356 158 Q392 140 404 88 Q414 118 392 140 Q374 156 356 158 Z" fill="${c.light}" opacity=".85"/>
    <path d="M300 148 Q330 164 362 154" fill="none" stroke="${c.dark}" stroke-width="6" stroke-linecap="round" opacity=".45"/>
    <path d="M318 84 q6 -8 14 -9 M340 76 q7 -6 14 -5" fill="none" stroke="${c.dark}" stroke-width="4" stroke-linecap="round" opacity=".5"/>
    <ellipse cx="398" cy="122" rx="18" ry="14" fill="#fff3d6"/>
    <ellipse cx="394" cy="116" rx="10" ry="6" fill="#ffffff" opacity=".8"/>
    <circle cx="407" cy="116" r="6.5" fill="#2b1d3a"/>
    <circle cx="409" cy="113" r="2.2" fill="#fff"/>
    <path d="M386 135 Q398 146 410 135" fill="none" stroke="#2b1d3a" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M396 141 l3 9 l5 -8" fill="#fff" stroke="rgba(43,29,58,.3)" stroke-width="1.5"/>
    <circle cx="362" cy="102" r="11" fill="#fff"/>
    <circle cx="365" cy="103" r="6" fill="#2b1d3a"/>
    <circle cx="368" cy="99" r="2.4" fill="#fff"/>
    <circle cx="360" cy="108" r="1.6" fill="#fff" opacity=".9"/>
    <path d="M350 92 Q362 84 376 90" fill="none" stroke="${c.dark}" stroke-width="5" stroke-linecap="round"/>
    <path d="M352 96 l-6 -4 M358 93 l-4 -6" stroke="#2b1d3a" stroke-width="3" stroke-linecap="round"/>
    <circle cx="382" cy="126" r="10" fill="#ff9db0" opacity=".75"/>
    <circle cx="378" cy="122" r="4" fill="#ffc2d1" opacity=".9"/>
    ${earShape(c)}
    ${flowerCrown(c)}
    <path d="M292 150 Q318 168 348 160 L344 178 Q314 186 290 166 Z" fill="#e23b3b"/>
    <path d="M292 150 Q318 168 348 160 L346 168 Q316 176 291 159Z" fill="#ff7a6b" opacity=".8"/>
    <path d="M300 158 l10 10 M318 164 l10 9 M336 162 l9 8" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    <circle cx="320" cy="178" r="8" fill="#ffd166" stroke="#e8890c" stroke-width="2.5"/>
    <circle cx="317" cy="175" r="2.4" fill="#fff3d6"/>
    <path d="M314 181 Q320 185 326 181" fill="none" stroke="#e8890c" stroke-width="2.4" stroke-linecap="round"/>
  </g>`;
}
function antlers(c) {
  if (c.ears === 'antler') return `<g stroke="#8a5a33" stroke-width="9" stroke-linecap="round" fill="none">
    <path d="M322 66 Q306 26 278 14 M306 40 Q288 34 276 20 M314 52 Q300 58 288 52"/>
    <path d="M356 56 Q356 16 382 2 M356 30 Q374 22 384 8"/></g>`;
  if (c.ears === 'horn') return `<path d="M330 60 Q318 22 344 8 Q352 34 348 58 Z" fill="#fff3d6" stroke="#d9b878" stroke-width="3"/>`;
  return '';
}
function earShape(c) {
  if (c.ears === 'point') return `<path d="M306 84 L292 34 L336 58 Z" fill="${c.color}"/><path d="M308 76 L300 48 L326 60 Z" fill="#ffb3c2"/>
    <path d="M344 62 L352 14 L380 50 Z" fill="${c.color}"/><path d="M350 54 L356 30 L372 48 Z" fill="#ffb3c2"/>`;
  if (c.ears === 'round') return `<circle cx="310" cy="66" r="24" fill="${c.color}"/><circle cx="310" cy="66" r="12" fill="#ffb3c2"/>
    <circle cx="362" cy="52" r="22" fill="${c.color}"/><circle cx="362" cy="52" r="11" fill="#ffb3c2"/>`;
  if (c.ears === 'long') return `<ellipse cx="306" cy="34" rx="15" ry="42" fill="${c.color}" transform="rotate(-14 306 34)"/>
    <ellipse cx="306" cy="38" rx="7" ry="30" fill="#ffb3c2" transform="rotate(-14 306 38)"/>
    <ellipse cx="352" cy="28" rx="15" ry="44" fill="${c.color}" transform="rotate(10 352 28)"/>
    <ellipse cx="352" cy="32" rx="7" ry="32" fill="#ffb3c2" transform="rotate(10 352 32)"/>`;
  return `<path d="M308 78 Q292 48 314 40 Q330 56 324 80 Z" fill="${c.dark}"/>`;
}
function flowerCrown(c) {
  const cols = ['#ff8fb3', '#ffd166', '#ff7a45', '#c39bff', '#ff8fb3'];
  return cols.map((col, i) => {
    const x = 306 + i * 20, y = 66 - Math.sin(i / 4 * Math.PI) * 14;
    return `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a =>
      `<ellipse cx="0" cy="-8" rx="5.5" ry="9" fill="${col}" stroke="rgba(43,29,58,.35)" stroke-width="1.6" transform="rotate(${a})"/>`).join('')}
      <circle r="4.4" fill="#ffd166" stroke="#e8890c" stroke-width="1.6"/><circle cx="-1.4" cy="-1.4" r="1.5" fill="#fff3d6"/></g>`;
  }).join('');
}
export function partIcon(part, kind) {
  const c = part.color, l = part.light;
  if (kind === 'crown') return `<svg viewBox="0 0 100 80"><ellipse cx="52" cy="74" rx="36" ry="5" fill="rgba(43,29,58,.22)"/>
    <path d="M18 66 Q14 30 48 20 Q84 12 90 44 Q92 64 70 70 L34 72 Q20 72 18 66Z" fill="${c}"/>
    <path d="M20 52 Q24 30 50 22 Q34 38 32 64 L34 72 Q20 72 18 66Z" fill="#ffffff" opacity=".3"/>
    <path d="M30 34 L24 8 L48 24Z" fill="${c}"/><path d="M31 29 L28 15 L42 24Z" fill="#ffb3c2"/>
    <path d="M62 24 L70 2 L84 28Z" fill="${c}"/><path d="M66 22 L71 9 L79 25Z" fill="#ffb3c2"/>
    <circle cx="66" cy="44" r="7.4" fill="#fff"/><circle cx="68" cy="45" r="3.8" fill="#2b1d3a"/><circle cx="69.6" cy="43.4" r="1.4" fill="#fff"/>
    <path d="M57 36 Q66 31 75 35" fill="none" stroke="${part.dark}" stroke-width="3.4" stroke-linecap="round"/>
    <ellipse cx="86" cy="56" rx="9" ry="7" fill="#fff3d6"/><circle cx="90" cy="53" r="3.4" fill="#2b1d3a"/><circle cx="91.2" cy="51.8" r="1.1" fill="#fff"/>
    <circle cx="76" cy="58" r="5" fill="#ff9db0" opacity=".8"/>
    <circle cx="38" cy="26" r="7" fill="#ff8fb3" stroke="#fff" stroke-width="1.8"/><circle cx="54" cy="20" r="7" fill="#ffd166" stroke="#fff" stroke-width="1.8"/>
    <circle cx="38" cy="26" r="2.6" fill="#ffd166"/><circle cx="54" cy="20" r="2.6" fill="#ff8fb3"/></svg>`;
  if (kind === 'body') return `<svg viewBox="0 0 100 80"><ellipse cx="52" cy="74" rx="38" ry="5" fill="rgba(43,29,58,.22)"/>
    <path d="M12 68 L20 34 Q26 16 52 14 L78 16 Q92 20 90 42 L86 68Z" fill="${c}"/>
    <path d="M20 34 Q26 16 52 14 L78 16 Q86 18 89 28 Q56 16 28 26 Q22 30 20 34Z" fill="#ffffff" opacity=".32"/>
    <ellipse cx="52" cy="54" rx="26" ry="16" fill="#fff3d6"/>
    <ellipse cx="52" cy="54" rx="19" ry="11" fill="none" stroke="#d9b878" stroke-width="2.4" stroke-dasharray="5 4"/>
    <circle cx="36" cy="30" r="7" fill="${l}"/><circle cx="62" cy="26" r="8" fill="${l}"/>
    <circle cx="33.6" cy="27.6" r="2.6" fill="#fff" opacity=".7"/><circle cx="59.4" cy="23.4" r="3" fill="#fff" opacity=".7"/>
    <path d="M24 68 q3-14 14-16 l4 16Z" fill="${part.dark}"/><path d="M66 68 q3-14 14-16 l4 16Z" fill="${part.dark}"/>
    <path d="M28 66 l0 4 M35 66 l0 4 M70 66 l0 4 M77 66 l0 4" stroke="#fff3d6" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  return `<svg viewBox="0 0 100 80"><ellipse cx="52" cy="74" rx="36" ry="5" fill="rgba(43,29,58,.22)"/>
    <path d="M84 66 C40 66 14 52 20 26 C24 8 46 6 50 20 C53 32 40 38 34 28" fill="none" stroke="${part.dark}" stroke-width="16" stroke-linecap="round" opacity=".4"/>
    <path d="M84 66 C40 66 14 52 20 26 C24 8 46 6 50 20 C53 32 40 38 34 28" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round"/>
    <path d="M76 60 C44 60 24 50 27 30" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity=".4"/>
    <path d="M58 62 l-2 8 M36 54 l-7 6 M24 36 l-9 2" stroke="${part.dark}" stroke-width="3.4" stroke-linecap="round" opacity=".6"/>
    <path d="M30 18 Q44 2 60 8 Q52 24 36 26Z" fill="${l}" stroke="rgba(43,29,58,.35)" stroke-width="1.8"/>
    <path d="M34 20 Q46 10 56 9" fill="none" stroke="rgba(43,29,58,.35)" stroke-width="2" stroke-linecap="round"/>
    <circle cx="50" cy="20" r="8" fill="#ff8fb3" stroke="#fff" stroke-width="2.5"/><circle cx="50" cy="20" r="3" fill="#ffd166"/></svg>`;
}
