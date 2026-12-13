// The PLAN line is arithmetic, not flavour: crown tear plus body guard
// plus root shock, checked against the foes' printed bite.
import { SEASONS } from '../data/species-you-can-count.js';
export function planLine(state) {
  const { crown, body, root, foes, room } = state;
  const torn = foes.filter(f => f.torn).length;
  const biteStopped = foes.filter(f => f.torn).reduce((s, f) => s + f.bite, 0);
  const biteLeft = foes.filter(f => !f.torn).reduce((s, f) => s + f.bite, 0);
  const guard = body.power * foes.length + 2;
  const youTake = Math.max(0, biteLeft - guard);
  const bloomRoom = room + 2;
  const season = SEASONS[(bloomRoom - 1) % 4];
  return {
    torn, biteStopped, biteLeft, guard, youTake, bloomRoom, season,
    text: `${crown.name.toUpperCase()} + ${body.name.toUpperCase()} + ${root.name.toUpperCase()} = ` +
      `TEARS OFF ${torn} CROWNS · STOPS ${biteStopped} BITE · YOU TAKE ${youTake} · ` +
      `PLANT 1 → BLOOM RM ${bloomRoom} ${season.name}`,
  };
}
export function seasonOfRoom(room) {
  return SEASONS[(room - 1) % 4];
}
export function lethalCrowns(state) {
  const hp = state.foes.reduce((s, f) => s + f.hp, 0);
  const strike = state.hand.filter(c => c.damage).reduce((s, c) => s + c.damage, 0);
  return { hp, strike, lethal: strike >= hp, margin: strike - hp };
}
