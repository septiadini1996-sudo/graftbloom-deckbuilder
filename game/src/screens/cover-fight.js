// Cover: the grafted beast big in the middle, three torn crowns flying,
// PLAN arithmetic under the fight, hand of part cards at the bottom.
import { partIcon } from '../art/beast-you-can-read.js';
import { celBeastSvg } from '../art/cel-cartoon-beast.js';
import { keeperSvg, foeSvg, crownFlySvg, backdropHtml } from '../art/keeper-and-foes.js';
import { planLine, seasonOfRoom } from '../plan/graft-math-you-can-check.js';
import { FOOTER } from '../data/catalogue-counts.js';
import { graftName } from '../data/species-you-can-count.js';
export function topbar(state, right = '') {
  return `<div class="topbar"><span class="logo"><span class="g1">GRAFT</span><span class="g2">B</span><span class="g3">LO</span><span class="g4">OM</span></span>
  <span>♥ ${state.hp}/${state.maxHp}</span><span>◉ ${state.gold}</span><span>✿ ${state.planted} planted</span>
  <span class="sp"></span><span>${right || `${state.actName} · ROOM ${state.room}/${state.rooms}`}</span>
  <span class="keycap">M</span><span class="keycap">D</span><span class="keycap">B</span><span class="keycap">H</span></div>`;
}
export function footer() { return `<div class="footer">${FOOTER}</div>`; }
function partMini(part, kind, label, color) {
  return `<div class="partmini"><div class="pt" style="background:${color}">${label}</div>
  ${partIcon(part, kind)}<div>${part.name.toUpperCase()}</div><div>${part.verb} ${part.power}</div>
  <div style="font-weight:700;color:#8a7a5c">${part.text}</div></div>`;
}
function intentBox(foe) {
  return `<div class="ibox">${foe.name}<span class="torn">TORN</span><br>
  <span class="rest">rests</span> ${foe.hp}<br><span class="rest">rests</span> 20<br>
  <span class="next">NEXT ${foe.next}</span> <span class="next">THEN ${foe.then}</span></div>`;
}
function cardHtml(card, i, played) {
  const kind = card.type === 'CROWN' ? 'crown' : card.type === 'ROOT' ? 'root' : 'body';
  return `<button class="card ${played ? 'played' : ''}" data-card="${i}" aria-label="${card.name} ${card.eff}">
  <span class="cost">${card.cost}</span><span class="ctype" style="background:${card.color}">${card.type}</span>
  ${card.torn ? '<span class="torntag">TORN</span>' : ''}
  ${partIcon(card.part, kind)}
  <div class="cname">${card.name}</div><div class="ceff">${card.eff}</div><div class="csub">${card.sub}</div></button>`;
}
export function coverHtml(state) {
  const plan = planLine(state);
  const season = seasonOfRoom(state.room);
  const name = graftName(state.crown, state.body, state.root);
  return `${topbar(state)}
  <div class="stakes">GRAFT A CROWN, A BODY AND A ROOT INTO ONE BEAST · TEAR OFF THEIR CROWNS, THE BITE NEVER LANDS</div>
  ${backdropHtml()}
  <div class="partstack">
    ${partMini(state.crown, 'crown', '1 · CROWN', '#e23b3b')}
    ${partMini(state.body, 'body', '1 · BODY', '#2e9e5b')}
    ${partMini(state.root, 'root', '1 · ROOT', '#3d8fd1')}
  </div>
  <svg class="thread" style="left:88px;top:130px" width="240" height="230" viewBox="0 0 240 230">
    <path d="M4 20 C90 30 150 70 226 96" fill="none" stroke="#e23b3b" stroke-width="3" stroke-dasharray="7 6"/>
    <path d="M4 112 C90 116 150 118 220 122" fill="none" stroke="#2e9e5b" stroke-width="3" stroke-dasharray="7 6"/>
    <path d="M4 204 C80 190 150 160 214 140" fill="none" stroke="#3d8fd1" stroke-width="3" stroke-dasharray="7 6"/>
  </svg>
  <div class="beastname"><div class="nm">${state.crown.name.toUpperCase()}<b>${state.body.name.toUpperCase()}</b><i>${state.root.name.toUpperCase()}</i></div>
  <span class="legendtag">LEGEND ×3</span></div>
  <div class="beastwrap">${celBeastSvg(state.crown, state.body, state.root)}</div>
  <div class="keeper">${keeperSvg()}</div>
  <div class="intent">${state.foes.map(intentBox).join('')}</div>
  <div class="foes">${state.foes.map((f, i) =>
    `<div class="foe" style="left:${i * 118}px;top:${i % 2 ? 64 : 52}px">${foeSvg(f, f.torn)}<span class="fname">${f.name}</span></div>`).join('')}
  </div>
  <div class="crownfly" style="right:284px;top:161px;transform:rotate(-17deg)">${crownFlySvg('#ff8fb3')}</div>
  <div class="crownfly" style="right:166px;top:151px;transform:rotate(11deg)">${crownFlySvg('#ffd166')}</div>
  <div class="crownfly" style="right:50px;top:163px;transform:rotate(23deg)">${crownFlySvg('#c39bff')}</div>
  <div class="burst" style="right:258px;top:296px;transform:scale(.7)">-27</div>
  <div class="burst" style="right:146px;top:296px;transform:scale(.7)">-27</div>
  <div class="burst" style="right:34px;top:296px;transform:scale(.7)">-27</div>
  <div class="tornline"><div class="big">3 CROWNS TORN OFF!</div><span class="sub">${plan.biteStopped} BITE NEVER LANDS</span></div>
  <div class="hpplate"><span class="hp">${state.hp}/${state.maxHp}</span><span class="guard">GUARD ${state.guard}</span><span class="thorns">THORNS ${state.thorns}</span></div>
  <div class="planbar"><span class="plan">PLAN</span><span>${plan.text}</span></div>
  <div class="hand">
    <div class="energy"><div class="orb">${state.energy}/${state.maxEnergy}</div><div class="elab">ENERGY</div>
      <div class="piles"><span class="pile">${state.deck}<small>DECK</small></span><span class="pile grey">${state.discard}<small>DISCARD</small></span></div></div>
    ${state.hand.map((c, i) => cardHtml(c, i, state.played.has(i))).join('')}
    <div class="endturn"><button data-act="end">END TURN<small>YOU TAKE ${plan.youTake}</small></button>
      <div class="coming">${plan.biteLeft} COMING · GUARD ${state.guard}<br>TURN ${state.turn}</div></div>
  </div>
  ${footer()}`;
}
