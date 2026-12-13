// Big flat markings: variety without scribble.
// Every graft combination should look like its own animal, but
// variety used to come from hatch and grain, which is exactly
// what made the figure read as crossed-out. Variety now comes
// from a few large flat markings chosen by the part's name:
// 1 three wide bands across the flank, or
// 2 three large spots along the side, or
// 3 three broad arcs like overlapping scales, or
// 4 a plain flank with one big saddle shape.
// One marking family per beast, drawn big, flat and quiet.
// The same rule gives the crown a cheek patch, the root a leaf
// cluster, and the legs one wide band each. Nothing here is
// smaller than a jury can see at contact-sheet size.

function markingKind(name) {
  // Stable choice from the part name, so the same graft always
  // wears the same marking on cover, draft and won frames.
  let sum = 0;
  for (const ch of String(name || '')) sum += ch.charCodeAt(0);
  return sum % 4;
}

function flankBands(body) {
  // Three wide bands leaning with the body's slope.
  const bands = [
    'M150 84 L182 80 L196 238 L164 240Z',
    'M214 78 L246 78 L256 240 L226 242Z',
    'M276 82 L304 88 L306 232 L282 238Z',
  ];
  return bands.map(d =>
    `<path d="${d}" fill="${body.dark}" opacity=".28"/>`).join('');
}

function flankSpots(body) {
  // Three large spots, biggest over the hip, smallest at shoulder.
  const spots = [
    [150, 150, 30, 24],
    [222, 178, 36, 27],
    [288, 140, 24, 19],
  ];
  return spots.map(([x, y, rx, ry]) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"`
    + ` fill="${body.dark}" opacity=".28"/>`).join('');
}

function flankScales(body) {
  // Three broad arcs, like three big scales along the side.
  const arcs = [
    'M120 108 Q168 92 176 150 Q168 206 122 214 Q104 160 120 108Z',
    'M196 96 Q248 84 254 148 Q246 210 198 218 Q182 156 196 96Z',
    'M272 100 Q316 96 320 150 Q314 204 276 212 Q262 154 272 100Z',
  ];
  return arcs.map(d =>
    `<path d="${d}" fill="${body.light}" opacity=".40"/>`).join('');
}

function flankSaddle(body) {
  // One big saddle shape over the back, flat and simple.
  const saddle = 'M128 96 Q214 66 308 92 Q322 132 300 158'
    + ' Q214 132 140 152 Q118 126 128 96Z';
  return `<path d="${saddle}" fill="${body.dark}" opacity=".30"/>`;
}

export function bodyMarking(body) {
  // Pick the marking family for this body and draw it big.
  const kind = markingKind(body.name);
  if (kind === 0) return flankBands(body);
  if (kind === 1) return flankSpots(body);
  if (kind === 2) return flankScales(body);
  return flankSaddle(body);
}

export function crownCheek(crown) {
  // One flat cheek patch under the eye, in the crown's light tone.
  const patch = 'M332 132 Q356 122 368 142 Q360 168 338 170'
    + ' Q326 152 332 132Z';
  return `<path d="${patch}" fill="${crown.light}" opacity=".70"/>`;
}

export function rootLeafCluster(root) {
  // Two big leaves where the tail meets the body, flat root tones.
  const leafA = 'M104 196 Q66 176 58 132 Q102 140 114 178Z';
  const leafB = 'M118 214 Q82 214 58 186 Q98 178 122 198Z';
  return `<path d="${leafA}" fill="${root.light}"/>`
    + `<path d="${leafB}" fill="${root.color}"/>`;
}

export function legBand(x, body) {
  // One wide band around a near leg, like a grafted cuff.
  const band = `M ${x - 2} 238 L ${x + 40} 238 L ${x + 40} 254`
    + ` L ${x - 2} 254Z`;
  return `<path d="${band}" fill="${body.dark}" opacity=".45"/>`;
}

export function chestPatch(body) {
  // One light chest shape where the front leg meets the body,
  // so the chest reads as its own mass in flat colour.
  const patch = 'M286 138 Q322 146 324 190 Q318 226 292 234'
    + ' Q274 196 276 160 Q278 142 286 138Z';
  return `<path d="${patch}" fill="${body.light}" opacity=".55"/>`;
}

export function hipBloom(body) {
  // One bloom worn on the hip, echoing the crown flowers.
  // A grafted garden beast carries its garden on its body.
  void body;
  const petals = [0, 72, 144, 216, 288].map(a => {
    const rad = (a * Math.PI) / 180;
    const px = (128 + Math.cos(rad) * 10).toFixed(1);
    const py = (168 + Math.sin(rad) * 10).toFixed(1);
    return `<ellipse cx="${px}" cy="${py}" rx="10" ry="6.5"`
      + ` fill="#e8b13c" transform="rotate(${a} ${px} ${py})"/>`;
  }).join('');
  return `<g>${petals}<circle cx="128" cy="168" r="5.5" fill="#c22e4a"/></g>`;
}

export function tailBloom(root) {
  // One bloom at the tail curl, echoing the crown flowers.
  void root;
  const petals = [0, 72, 144, 216, 288].map(a => {
    const rad = (a * Math.PI) / 180;
    const px = (96 + Math.cos(rad) * 9).toFixed(1);
    const py = (58 + Math.sin(rad) * 9).toFixed(1);
    return `<ellipse cx="${px}" cy="${py}" rx="9" ry="6"`
      + ` fill="#ff8fb3" transform="rotate(${a} ${px} ${py})"/>`;
  }).join('');
  return `<g>${petals}<circle cx="96" cy="58" r="5" fill="#ffd166"/></g>`;
}
