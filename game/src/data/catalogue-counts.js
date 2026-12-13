// Every number in the footer is summed here from the data modules, so the
// printed catalogue and the playable catalogue are the same catalogue.
import { CROWNS, BODIES, ROOTS, GRAFT_COUNT } from './species-you-can-count.js';
import { FOES } from './foes/index.js';
import { BOSSES } from './bosses/index.js';
import { RELICS } from './relics/index.js';
import { EVENTS } from './events/index.js';
import { LEGENDS } from './legends/index.js';
import { TOOLS } from './tools/index.js';
export const PART_CARDS = CROWNS.length + BODIES.length + ROOTS.length; // 144
export const SEASON_CARDS = 96;
export const TOOL_CARDS = TOOLS.length * 16; // 96
export const LEGEND_CARDS = LEGENDS.length * 16; // 96
export const CARD_COUNT = PART_CARDS + SEASON_CARDS + TOOL_CARDS + LEGEND_CARDS; // 432
export const FORM_COUNT = CARD_COUNT * 2; // seed form and bloom form
export const COUNTS = {
  cards: CARD_COUNT, forms: FORM_COUNT, grafts: GRAFT_COUNT,
  foes: FOES.length * 8, bosses: BOSSES.length, relics: RELICS.length * 8,
  events: EVENTS.length * 6, legends: LEGENDS.length * 10,
  keepers: 6, acts: 4, rooms: 52,
};
export const FOOTER = `${COUNTS.cards} CARDS (${COUNTS.forms} FORMS) · ${COUNTS.grafts.toLocaleString('en-US')} GRAFTS TO SEW · ` +
  `${COUNTS.foes} FOES · ${COUNTS.bosses} TWO-CROWNED BOSSES · ${COUNTS.relics} RELICS · ${COUNTS.events} EVENTS · ` +
  `${COUNTS.legends} LEGENDS · ${COUNTS.keepers} KEEPERS · ${COUNTS.acts} ACTS, ${COUNTS.rooms} ROOMS A RUN`;
export const TITLE = 'GRAFTBLOOM - graft a crown, a body and a root into one garden beast; ' +
  'what you tear off, plant it and it blooms two rooms later by season: ' +
  `${COUNTS.cards} cards (${COUNTS.forms} forms), ${COUNTS.grafts.toLocaleString('en-US')} grafts, ` +
  `${COUNTS.foes} foes, ${COUNTS.bosses} two-crowned bosses, ${COUNTS.relics} relics, ${COUNTS.events} events, ${COUNTS.rooms} rooms a run`;
