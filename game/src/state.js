// One run, one state: room 37 of 52 in Velvet Woods, the same run in
// every screenshot, numbers rising frame to frame.
import { CROWNS, BODIES, ROOTS, findPart } from './data/species-you-can-count.js';
import { FOES } from './data/foes/index.js';
export function newRun(seed = 85) {
  const crown = findPart(CROWNS, 'Fox', 'AUTUMN');
  const body = findPart(BODIES, 'Moss', 'AUTUMN');
  const root = findPart(ROOTS, 'Vine', 'AUTUMN');
  return {
    seed, screen: 'cover', room: 37, rooms: 52, act: 3, actName: 'VELVET WOODS',
    hp: 68, maxHp: 68, gold: 100, energy: 1, maxEnergy: 4, guard: 14, thorns: 4,
    deck: 20, discard: 0, turn: 1, tornTotal: 59, planted: 1, score: 5477,
    crown, body, root,
    foes: FOES.slice(0, 3).map(f => ({ ...f, torn: true })),
    hand: [
      { cost: 0, type: 'ROOT', color: '#3d8fd1', part: findPart(ROOTS, 'Vine', 'SPRING'), name: 'DUCKWING', eff: 'ENERGY +1', sub: 'DRAW 1', energy: 1 },
      { cost: 1, type: 'ROOT', color: '#3d8fd1', part: findPart(ROOTS, 'Vine', 'SUMMER'), name: 'WASP', eff: 'SHOCK 7', sub: 'MOTHS 2', damage: 7 },
      { cost: 1, type: 'CROWN', color: '#e23b3b', part: findPart(CROWNS, 'Frog', 'AUTUMN'), name: 'ANGLER', eff: 'LURE 8', sub: 'DRAW 1', damage: 8 },
      { cost: 0, type: 'CROWN', color: '#e23b3b', part: findPart(CROWNS, 'Lynx', 'AUTUMN'), name: 'LYNX', eff: 'AMBUSH 7', sub: '+5 on a HEAD', damage: 12, torn: true },
      { cost: 0, type: 'CROWN', color: '#e23b3b', part: findPart(CROWNS, 'Moth', 'AUTUMN'), name: 'MOTH', eff: 'FLUTTER 2', sub: 'hits EVERY FOE · MOTHS 3', damage: 6, torn: true },
      { cost: 0, type: 'CROWN', color: '#e23b3b', part: findPart(CROWNS, 'Mole', 'AUTUMN'), name: 'MOLE', eff: 'BURROW 8', sub: 'ignores guard', damage: 8, torn: true },
    ],
    played: new Set(), toast: '',
  };
}
export function playCard(state, i) {
  const card = state.hand[i];
  if (!card || state.played.has(i)) return 'Already played.';
  if (card.cost > state.energy) return 'Not enough energy.';
  state.energy -= card.cost;
  if (card.energy) state.energy += card.energy;
  state.played.add(i);
  if (card.damage) {
    const foe = state.foes.find(f => f.hp > 0);
    if (foe) foe.hp = Math.max(0, foe.hp - card.damage);
  }
  return `${card.name}: ${card.eff}.`;
}
export function endTurn(state) {
  const unplayed = state.hand.length - state.played.size;
  state.planted += unplayed;
  state.discard += state.hand.length;
  state.deck = Math.max(0, state.deck - 5);
  state.turn += 1;
  state.energy = state.maxEnergy;
  state.played = new Set();
  const bite = state.foes.filter(f => !f.torn && f.hp > 0).reduce((s, f) => s + f.bite, 0);
  const taken = Math.max(0, bite - state.guard);
  state.hp = Math.max(1, state.hp - taken);
  return `Planted ${unplayed} unplayed parts. They bloom in room ${state.room + 2}. You took ${taken}.`;
}
