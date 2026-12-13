// The grafted garden beast, drawn big and clean: a crowned head, a round
// body and a root tail, each part a different species so the graft reads
// in one glance at contact-sheet size.
export function beastSvg(crown, body, root, w = 430, h = 300) {
  return `<svg viewBox="0 0 430 300" width="${w}" height="${h}" role="img" aria-label="${crown.name}${body.name}${root.name}">
  <ellipse cx="215" cy="278" rx="150" ry="16" fill="rgba(43,29,58,.25)"/>
  ${rootTail(root)}
  ${bodyShape(body)}
  ${crownHead(crown)}
  </svg>`;
}
function rootTail(r) {
  return `<g>
    <path d="M120 220 C40 210 18 150 44 96 C58 66 92 58 104 82 C114 102 92 118 78 104" fill="none" stroke="${r.color}" stroke-width="26" stroke-linecap="round"/>
    <path d="M120 220 C40 210 18 150 44 96" fill="none" stroke="${r.light}" stroke-width="9" stroke-linecap="round" stroke-dasharray="4 16"/>
    ${leaf(52, 84, -30, r.light)}${leaf(86, 66, 18, r.color)}${leaf(34, 128, -58, r.light)}${leaf(70, 168, -80, r.color)}
    <circle cx="104" cy="82" r="13" fill="#ff8fb3" stroke="#fff" stroke-width="3"/>
    <circle cx="104" cy="82" r="5" fill="#ffd166"/>
  </g>`;
}
function leaf(x, y, rot, fill) {
  return `<path d="M0 0 Q16 -18 34 -14 Q28 6 6 10 Z" transform="translate(${x} ${y}) rotate(${rot})" fill="${fill}" stroke="rgba(43,29,58,.35)" stroke-width="2"/>`;
}
function bodyShape(b) {
  return `<g>
    <path d="M118 268 L132 196 Q140 160 182 148 L286 140 Q344 142 356 190 L348 268 Q344 282 326 282 L150 282 Q122 282 118 268 Z" fill="${b.color}"/>
    <path d="M150 282 L168 190 Q176 162 214 154 L300 150 Q330 156 334 196 L328 282 Z" fill="${b.light}" opacity=".55"/>
    <ellipse cx="238" cy="238" rx="72" ry="42" fill="#fff3d6"/>
    ${spots(b)}
    <path d="M150 282 q6 -26 26 -30 l8 30 Z" fill="${b.dark}"/>
    <path d="M300 282 q4 -28 26 -32 l8 32 Z" fill="${b.dark}"/>
    <ellipse cx="162" cy="284" rx="20" ry="7" fill="#2b1d3a"/>
    <ellipse cx="320" cy="284" rx="20" ry="7" fill="#2b1d3a"/>
    <path d="M118 210 Q104 238 124 258" fill="none" stroke="${b.dark}" stroke-width="17" stroke-linecap="round"/>
    <path d="M352 204 Q372 230 356 254" fill="none" stroke="${b.dark}" stroke-width="17" stroke-linecap="round"/>
  </g>`;
}
function spots(b) {
  const pts = [[186, 176], [238, 164], [292, 178], [210, 202], [272, 206], [168, 222], [312, 228]];
  return pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${9 + (i % 3) * 3}" fill="${b.dark}" opacity=".35"/>`).join('');
}
function crownHead(c) {
  return `<g>
    ${antlers(c)}
    <path d="M286 138 Q282 84 330 62 Q386 44 404 88 Q414 118 392 140 L356 158 Q306 168 286 138 Z" fill="${c.color}"/>
    <path d="M356 158 Q392 140 404 88 Q414 118 392 140 Q374 156 356 158 Z" fill="${c.light}"/>
    <ellipse cx="398" cy="122" rx="17" ry="13" fill="#fff3d6"/>
    <circle cx="406" cy="116" r="6" fill="#2b1d3a"/>
    <path d="M388 136 Q398 144 408 136" fill="none" stroke="#2b1d3a" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="362" cy="102" r="10" fill="#fff"/>
    <circle cx="365" cy="103" r="5.5" fill="#2b1d3a"/>
    <circle cx="367" cy="100" r="2" fill="#fff"/>
    <circle cx="382" cy="126" r="9" fill="#ff9db0" opacity=".8"/>
    ${earShape(c)}
    ${flowerCrown(c)}
    <path d="M292 150 Q318 168 348 160 L344 178 Q314 186 290 166 Z" fill="#e23b3b"/>
    <path d="M300 158 l10 10 M318 164 l10 9 M336 162 l9 8" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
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
      `<ellipse cx="0" cy="-7" rx="5" ry="8" fill="${col}" transform="rotate(${a})"/>`).join('')}
      <circle r="4" fill="#fff3d6"/></g>`;
  }).join('');
}
export function partIcon(part, kind) {
  const c = part.color, l = part.light;
  if (kind === 'crown') return `<svg viewBox="0 0 100 80"><path d="M18 66 Q14 30 48 20 Q84 12 90 44 Q92 64 70 70 L34 72 Q20 72 18 66Z" fill="${c}"/>
    <path d="M30 34 L24 8 L48 24Z" fill="${c}"/><path d="M62 24 L70 2 L84 28Z" fill="${c}"/>
    <circle cx="66" cy="44" r="7" fill="#fff"/><circle cx="68" cy="45" r="3.6" fill="#2b1d3a"/>
    <ellipse cx="86" cy="56" rx="9" ry="7" fill="#fff3d6"/><circle cx="90" cy="53" r="3.4" fill="#2b1d3a"/>
    <circle cx="38" cy="26" r="7" fill="#ff8fb3"/><circle cx="54" cy="20" r="7" fill="#ffd166"/></svg>`;
  if (kind === 'body') return `<svg viewBox="0 0 100 80"><path d="M12 68 L20 34 Q26 16 52 14 L78 16 Q92 20 90 42 L86 68Z" fill="${c}"/>
    <ellipse cx="52" cy="54" rx="26" ry="16" fill="#fff3d6"/><circle cx="36" cy="30" r="7" fill="${l}"/><circle cx="62" cy="26" r="8" fill="${l}"/>
    <path d="M24 68 q3-14 14-16 l4 16Z" fill="${part.dark}"/><path d="M66 68 q3-14 14-16 l4 16Z" fill="${part.dark}"/></svg>`;
  return `<svg viewBox="0 0 100 80"><path d="M84 66 C40 66 14 52 20 26 C24 8 46 6 50 20 C53 32 40 38 34 28" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round"/>
    <path d="M30 18 Q44 2 60 8 Q52 24 36 26Z" fill="${l}"/><circle cx="50" cy="20" r="8" fill="#ff8fb3" stroke="#fff" stroke-width="2.5"/></svg>`;
}
