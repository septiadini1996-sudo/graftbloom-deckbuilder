// The season mechanic, seen working on the cover instead of only
// explained in the PLAN line: one planted part grows down a garden
// signpost, seed this room, sprout +2 next room, bloom +4 two
// rooms later, and the season over the bloom room pays its gift.
// Flat cartoon shapes only: one mound, one stem, big labels.
import { seasonOfRoom } from '../plan/graft-math-you-can-check.js';

const INK = '#2b1d3a';

function mound() {
  return `<path d="M3 44 Q24 33 45 44 Z" fill="#7a4a2b" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
}
function seedIcon(season) {
  return mound()
    + `<ellipse cx="24" cy="36" rx="7" ry="9" fill="${season.color}" stroke="${INK}" stroke-width="3"/>`
    + `<path d="M24 29 Q29 22 36 22" fill="none" stroke="#2e9e5b" stroke-width="4" stroke-linecap="round"/>`;
}
function sproutIcon(season) {
  return mound()
    + `<path d="M24 42 C24 33 24 27 24 19" fill="none" stroke="#2e9e5b" stroke-width="5" stroke-linecap="round"/>`
    + `<ellipse cx="14" cy="21" rx="11" ry="6" transform="rotate(-28 14 21)" fill="#35b558" stroke="${INK}" stroke-width="3"/>`
    + `<ellipse cx="34" cy="17" rx="11" ry="6" transform="rotate(24 34 17)" fill="${season.color}" stroke="${INK}" stroke-width="3"/>`;
}
function bloomIcon(season) {
  const petals = [0, 60, 120, 180, 240, 300].map(a =>
    `<ellipse cx="24" cy="10" rx="8" ry="13" transform="rotate(${a} 24 22)" fill="${season.color}" stroke="${INK}" stroke-width="3"/>`).join('');
  return mound()
    + `<path d="M24 44 C24 37 24 33 24 29" fill="none" stroke="#2e9e5b" stroke-width="5" stroke-linecap="round"/>`
    + petals
    + `<circle cx="24" cy="22" r="8" fill="#ffd166" stroke="${INK}" stroke-width="3"/>`;
}
function stageRow(icon, room, season, note, gift) {
  return `<div class="sb-row${gift ? ' sb-hot' : ''}">
    <svg class="sb-icon" viewBox="0 0 48 48" aria-hidden="true">${icon}</svg>
    <div class="sb-text">
      <span class="sb-room" style="background:${season.color}">${room} ${season.name}</span>
      <div class="sb-note">${note}</div>
      ${gift ? `<div class="sb-gift">${gift}</div>` : ''}
    </div></div>`;
}
const DOWN = '<div class="sb-down" aria-hidden="true">▼</div>';

// One signpost, three rooms: the plant grows top to bottom and
// the bloom row prints the season gift beside the flower.
export function seasonBloomHtml(state, plan) {
  const now = seasonOfRoom(state.room);
  const next = seasonOfRoom(state.room + 1);
  const bloom = seasonOfRoom(plan.bloomRoom);
  const gift = bloom.gift.toUpperCase();
  return `<div class="seasonbed" aria-label="Plant 1 in room ${state.room}, sprout plus 2 in room ${state.room + 1}, bloom plus 4 in room ${plan.bloomRoom} ${bloom.name} ${gift}">
    <div class="sb-title">PLANT 1 → BLOOM</div>
    ${stageRow(seedIcon(now), state.room, now, 'SEED', '')}
    ${DOWN}
    ${stageRow(sproutIcon(next), state.room + 1, next, 'SPROUT +2', '')}
    ${DOWN}
    ${stageRow(bloomIcon(bloom), plan.bloomRoom, bloom, 'BLOOM +4', gift)}
  </div>`;
}
