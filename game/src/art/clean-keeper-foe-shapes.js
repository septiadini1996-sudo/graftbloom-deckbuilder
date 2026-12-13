// Clean keeper and foe shapes: the big flat pieces around them.
// Mira and the foes follow the beast's rule: fewer marks,
// bigger shapes, flat colour. This file owns their large pieces:
// 1 Mira's scarf, one wide band with a hanging tail,
// 2 Mira's seed satchel, one rounded square with a flap,
// 3 Mira's hat band, one flat stripe under the blooms,
// 4 foe belly patch, one cream shape low on the head-body,
// 5 foe arms, two thick shapes at the sides ending in claws,
// 6 foe bandage cross, two wide cream bars where the crown tore,
// 7 foe crown leaves, two big leaves under the blooms.
// Each piece is one or two shapes. Nothing is hatched, grained
// or outlined with a thin line anywhere in this file.

export function keeperScarf() {
  // Wide teal band at the neck with a tail down the apron.
  const band = `<path d="M36 72 Q55 82 74 72 L76 86 Q55 94 34 86Z"`
    + ` fill="#2a9d8f"/>`;
  const tail = `<path d="M64 84 L78 84 L74 116 L62 110Z"`
    + ` fill="#21867a"/>`;
  return band + tail;
}

export function keeperSatchel() {
  // Seed satchel at her hip: rounded square, flap, gold button.
  const bag = `<rect x="76" y="112" width="28" height="26" rx="7"`
    + ` fill="#8a5a33"/>`;
  const flap = `<path d="M76 120 Q90 110 104 120 L104 128`
    + ` Q90 120 76 128Z" fill="#6b4429"/>`;
  const button = `<circle cx="90" cy="126" r="4" fill="#ffd166"/>`;
  return bag + flap + button;
}

export function keeperHatBand() {
  // One flat stripe around the hat crown, under the flower.
  const band = 'M34 32 Q55 24 76 32 L74 38 Q55 31 36 38Z';
  return `<path d="${band}" fill="#e23b3b"/>`;
}

export function foeBelly() {
  // Cream belly low on the foe, one flat rounded shape.
  const belly = 'M34 84 Q56 74 78 84 Q74 98 56 100 Q38 98 34 84Z';
  return `<path d="${belly}" fill="#f0e2c4" opacity=".92"/>`;
}

export function foeArms(foe) {
  // Two thick arms at the sides, each ending in two claw points.
  const left = `<path d="M22 62 Q6 70 8 90 L24 92 Q22 76 30 68Z"`
    + ` fill="${foe.color}"/>`;
  const right = `<path d="M90 62 Q106 70 104 90 L88 92 Q90 76 82 68Z"`
    + ` fill="${foe.color}"/>`;
  const claws = `<path d="M10 90 L4 100 L14 100Z" fill="#fff6df"/>`
    + `<path d="M102 90 L108 100 L98 100Z" fill="#fff6df"/>`;
  return left + right + claws;
}

export function foeBandageCross() {
  // Two wide cream bars crossing where the crown was torn off.
  // Big and plain: the torn state must read before the label.
  const barA = `<path d="M36 18 L76 38 L72 48 L32 28Z" fill="#fff3d6"/>`;
  const barB = `<path d="M76 18 L36 38 L40 48 L80 28Z" fill="#f3e2bd"/>`;
  return barA + barB;
}

export function foeCrownLeaves() {
  // Two big leaves under an untorn crown of blooms.
  const left = 'M34 30 Q16 22 12 4 Q32 8 38 24Z';
  const right = 'M78 30 Q96 22 100 4 Q80 8 74 24Z';
  return `<path d="${left}" fill="#5da653"/>`
    + `<path d="${right}" fill="#3f7d4a"/>`;
}

export function foeCheekPatches(foe) {
  // Two flat cheek patches in the foe's light tone, big enough
  // to read as markings and never as scratch or blush detail.
  const left = `<ellipse cx="30" cy="72" rx="9" ry="12"`
    + ` fill="${foe.light}" opacity=".65"/>`;
  const right = `<ellipse cx="82" cy="72" rx="9" ry="12"`
    + ` fill="${foe.light}" opacity=".65"/>`;
  return left + right;
}

export function keeperApronBloomRow() {
  // Three small blooms across the apron hem, flat and plain,
  // matching the crown flowers the keeper tears and plants.
  const blooms = [44, 57, 70].map((x, i) => {
    const petal = ['#ff8fb3', '#ffd166', '#c39bff'][i];
    const petals = [0, 72, 144, 216, 288].map(a => {
      const rad = (a * Math.PI) / 180;
      const px = (x + Math.cos(rad) * 4).toFixed(1);
      const py = (132 + Math.sin(rad) * 4).toFixed(1);
      return `<ellipse cx="${px}" cy="${py}" rx="4" ry="2.6"`
        + ` fill="${petal}" transform="rotate(${a} ${px} ${py})"/>`;
    }).join('');
    return `<g>${petals}<circle cx="${x}" cy="132" r="2.2"`
      + ` fill="#fff3d6"/></g>`;
  }).join('');
  return blooms;
}

export function keeperWateringCan() {
  // A flat watering can at Mira's feet: body, spout, handle.
  // The planted parts bloom because somebody waters them.
  const body = `<path d="M6 146 L30 146 L34 166 L10 166Z" fill="#3d8fd1"/>`;
  const spout = `<path d="M30 150 L46 138 L50 144 L34 156Z" fill="#2f6fa8"/>`;
  const handle = `<path d="M10 146 Q18 132 30 146" fill="none"`
    + ` stroke="#2f6fa8" stroke-width="5" stroke-linecap="round"/>`;
  return body + spout + handle;
}

export function keeperBootsBand() {
  // One flat stripe across each boot, matching the hat band.
  const left = `<rect x="24" y="156" width="30" height="5" fill="#e23b3b"/>`;
  const right = `<rect x="62" y="156" width="30" height="5" fill="#e23b3b"/>`;
  return left + right;
}
