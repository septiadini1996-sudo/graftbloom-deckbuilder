// The catalogue is data, not adjectives: 12 crown families in 4 seasons
// make 48 crowns, the same for bodies and roots, and 48 x 48 x 48 is
// 110,592 grafts the code can name, price and draw.
import { CROWN_FAMILIES } from './crowns/index.js';
import { BODY_FAMILIES } from './bodies/index.js';
import { ROOT_FAMILIES } from './roots/index.js';
export const SEASONS = [
  { name: 'SPRING', gift: 'draw 2', color: '#ff8fb3' },
  { name: 'SUMMER', gift: '+2 energy', color: '#ffd166' },
  { name: 'AUTUMN', gift: '+90 gold', color: '#ff7a45' },
  { name: 'WINTER', gift: '+18 guard', color: '#6ec6ff' },
];
function expand(families, kind) {
  const out = [];
  for (const fam of families) {
    SEASONS.forEach((season, i) => {
      out.push({
        ...fam, kind, season: season.name,
        id: `${kind}-${fam.name.toLowerCase()}-${season.name.toLowerCase()}`,
        label: `${season.name[0]}${season.name.slice(1).toLowerCase()} ${fam.name}`,
        power: fam.power + i * 2,
      });
    });
  }
  return out;
}
export const CROWNS = expand(CROWN_FAMILIES, 'crown');
export const BODIES = expand(BODY_FAMILIES, 'body');
export const ROOTS = expand(ROOT_FAMILIES, 'root');
export const GRAFT_COUNT = CROWNS.length * BODIES.length * ROOTS.length;
export function graftName(crown, body, root) {
  return `${crown.name}${body.name}${root.name}`.toUpperCase();
}
export function findPart(list, name, season = 'AUTUMN') {
  return list.find(p => p.name === name && p.season === season) || list[0];
}
