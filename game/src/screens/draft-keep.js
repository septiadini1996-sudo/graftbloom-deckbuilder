// Draft: keep one part you tore off, preview the graft it makes, or
// plant them all and let the season decide.
import { topbar, footer } from './cover-fight.js';
import { partIcon } from '../art/beast-you-can-read.js';
import { celBeastSvg } from '../art/cel-cartoon-beast.js';
import { CROWNS, BODIES, ROOTS, findPart, graftName } from '../data/species-you-can-count.js';
function offerCard(tag, tagClass, type, color, part, kind, name, eff, sub) {
  return `<div class="offer"><span class="otag ${tagClass}">${tag}</span>
  <button class="card" data-act="cover" aria-label="keep ${name}">
  <span class="cost">${type === 'TOOL' ? 1 : 0}</span><span class="ctype" style="background:${color}">${type}</span>
  ${partIcon(part, kind)}<div class="cname">${name}</div><div class="ceff">${eff}</div><div class="csub">${sub}</div></button></div>`;
}
export function draftHtml(state) {
  const axolotl = { ...findPart(CROWNS, 'Frog', 'SPRING'), name: 'Axolotl', color: '#ff9db0', light: '#ffc9d6', dark: '#d96b84' };
  const previews = [
    { crown: findPart(CROWNS, 'Wolf', 'AUTUMN'), body: state.body, root: state.root, bg: '#dff5e2', eff: 'HITS 33×2 EVERY FOE' },
    { crown: state.crown, body: state.body, root: state.root, bg: '#fff3d6', eff: 'HITS 27 EVERY FOE' },
    { crown: findPart(CROWNS, 'Frog', 'SUMMER'), body: findPart(BODIES, 'Shell', 'AUTUMN'), root: state.root, bg: '#dff0ff', eff: 'HITS 21×2 EVERY FOE' },
  ];
  return `${topbar({ ...state, hp: 54, maxHp: 69, gold: 663 }, 'THE SILK LINING · ROOM 40/52')}
  <div class="draftscreen">
    <div class="drafttitle">KEEP ONE PART <b>YOU TORE OFF</b></div>
    <div class="offers">
      ${offerCard('TORN OFF AXOLOTLMOTHEEL', '', 'CROWN', '#e23b3b', axolotl, 'crown', 'AXOLOTL', 'SMILE 3', 'GUARD 2 · HEAL 2')}
      ${offerCard('TORN OFF AXOLOTLMOTHEEL', '', 'ROOT', '#3d8fd1', state.root, 'root', 'EELVINE', 'SHOCK 6', 'to the body, past guard')}
      ${offerCard('TORN OFF AXOLOTLMOTHEEL', '', 'BODY', '#f5a623', findPart(BODIES, 'Wool', 'AUTUMN'), 'body', 'MOTHWOOL', 'GUARD 4', 'MOTHS 2')}
      ${offerCard('FROM THE ROAD', 'road', 'BODY', '#f5a623', findPart(BODIES, 'Stone', 'AUTUMN'), 'body', 'CROWSTONE', 'GUARD 2', '+2 a hit')}
      ${offerCard('A TOOL', 'tool', 'TOOL', '#8e5ba7', findPart(ROOTS, 'Gold', 'AUTUMN'), 'root', 'CRAFT KNIFE', 'SLICE 6', '6 damage and draw 1')}
    </div>
    <div class="graftpreview"><div class="gp">EELVINE ROOT <b>WITH THE PARTS YOU CARRY</b> · PLANT THE REST, BLOOM RM 42 AUTUMN +90 GOLD</div>
      <div class="previews">${previews.map(p => `<div class="preview" style="background:${p.bg}">
        <span class="legendtag">LEGEND ×3</span>${celBeastSvg(p.crown, p.body, p.root, 168, 104)}
        <div class="pn">${graftName(p.crown, p.body, p.root)}</div><div class="pe">${p.eff}</div></div>`).join('')}
      </div></div>
    <div class="draftside"><div class="gold">+20 GOLD</div><div class="deckn">DECK 34 CARDS</div>
      <div class="tornn">3 PARTS TORN OFF</div>
      <button data-act="cover">KEEP IT</button>
      <button class="leave" data-act="cover">LEAVE THEM ALL · PLANT 3</button></div>
    <div class="plantnote">✿ What you leave is planted. It blooms two rooms later, by season.</div>
  </div>${footer()}`;
}
