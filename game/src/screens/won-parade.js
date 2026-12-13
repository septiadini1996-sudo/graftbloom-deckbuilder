// Won: the parade of grafted beasts, bosses crossed out, ledger open.
import { topbar, footer } from './cover-fight.js';
import { celBeastSvg } from '../art/cel-cartoon-beast.js';
import { keeperSvg, foeSvg } from '../art/keeper-and-foes.js';
import { CROWNS, BODIES, ROOTS, findPart, graftName } from '../data/species-you-can-count.js';
import { BOSSES } from '../data/bosses/index.js';
export function wonHtml(state) {
  const parade = [
    { crown: state.crown, body: state.body, root: state.root, x: 30, w: 300, tag: 'LEGEND ×3', cls: '' },
    { crown: findPart(CROWNS, 'Frog', 'SPRING'), body: findPart(BODIES, 'Shell', 'SPRING'), root: state.root, x: 348, w: 158, tag: '3 FIN ×2', cls: 'alt' },
    { crown: findPart(CROWNS, 'Goat', 'SUMMER'), body: findPart(BODIES, 'Shell', 'SUMMER'), root: findPart(ROOTS, 'Ivy', 'SUMMER'), x: 512, w: 158, tag: 'MIXED +1 ENERGY', cls: 'alt' },
    { crown: findPart(CROWNS, 'Frog', 'AUTUMN'), body: findPart(BODIES, 'Fern', 'AUTUMN'), root: findPart(ROOTS, 'Ivy', 'AUTUMN'), x: 674, w: 150, tag: 'MIXED +1 ENERGY', cls: 'alt' },
    { crown: state.crown, body: findPart(BODIES, 'Honey', 'AUTUMN'), root: findPart(ROOTS, 'Moon', 'AUTUMN'), x: 828, w: 140, tag: 'MIXED +1 ENERGY', cls: 'alt' },
  ];
  const mini = ['🦊', '🌿', '👑', '🐸', '🦉', '🌱', '🐺', '🍄', '🦌', '🐢', '🌻', '🦋', '🐌', '🌰', '🦔', '🍂'];
  return `${topbar(state)}
  <div class="wonscreen">
    <div class="bestbeast">BEST BEAST: 250 DAMAGE</div>
    <div class="wontitle"><div class="w1">RUN WON</div><div class="w2">4 ACTS · 52 ROOMS · 4 BOSSES BEATEN · 59 CROWNS TORN</div></div>
    <div class="parade"><div class="hill"></div><div class="road"></div>
      ${parade.map((p, i) => `<div class="parader" style="left:${p.x}px;bottom:${i === 0 ? 34 : 44}px;width:${p.w}px">
        ${celBeastSvg(p.crown, p.body, p.root, i === 0 ? 214 : p.w, (i === 0 ? 214 : p.w) * 0.677)}
        <div class="pn">${graftName(p.crown, p.body, p.root)}</div><span class="pt ${p.cls}">${p.tag}</span></div>`).join('')}
      <div class="parader" style="right:2px;bottom:96px;width:58px">${keeperSvg(58, 90)}</div>
    </div>
    <div class="wonledger">
      <div class="gradebox"><div class="gr">S</div><div class="pts">5,477 POINTS</div></div>
      <div class="statbox">BEASTS SEWN <span>144</span><br>PARTS TORN OFF <span>59</span><br>DAMAGE DEALT <span>4,117</span><br>
      LEGENDS <span>8</span><br>PARTS KEPT <span>16</span><br>FIGHTS WON <span>29</span></div>
      <div class="bossbox"><div class="bt">BOSSES 4 OF 4</div><div class="bossheads">
        ${BOSSES.slice(0, 4).map(b => `<div class="bh">${foeSvg(b, true)}<span class="x">✕</span><br>${b.name}</div>`).join('')}
      </div></div>
      <div class="deckbox"><div class="dt">FINAL DECK: 32 CARDS</div>
        <div class="minideck">${mini.map((m, i) => `<i style="background:${['#e23b3b', '#2e9e5b', '#3d8fd1', '#f5a623'][i % 4]}">${m}</i>`).join('')}</div>
        <button data-act="cover">SEW ANOTHER RUN</button></div>
    </div>
  </div>${footer()}`;
}
export function menuHtml(state) {
  return `<div class="menuscreen">
    <div class="mtitle">GRAFT<b>BLO</b><i>OM</i></div>
    <div class="msub">Graft a crown, a body and a root into one garden beast. Tear off their crowns and the bite never lands — plant what you tear, it blooms two rooms later by season.</div>
    <div class="mbeast">${celBeastSvg(state.crown, state.body, state.root, 452, 330, graftName(state.crown, state.body, state.root))}</div>
    <button data-act="cover">▶ SEW A RUN</button>
    <button class="malt" data-act="map">MAP · ACT 2</button>
  </div>`;
}
