// Codex: the catalogue you can see, not just count in a footer.
// Every card below is drawn from the same data the game plays with.
import { CROWNS, BODIES, ROOTS } from '../data/species-you-can-count.js';
import { COUNTS } from '../data/catalogue-counts.js';
const TABS = [
  ['CROWNS', CROWNS.length], ['BODIES', BODIES.length],
  ['ROOTS', ROOTS.length], ['SEASON', 96], ['TOOLS', 96], ['LEGENDS', 96],
];
function codexCard(part, kind) {
  return `<div class="cxcard ${kind}" style="--c:${part.color}">
    <b>${part.season[0]}·${part.name}</b><span>${part.verb} ${part.power}</span>
    <i>${part.text}</i></div>`;
}
export function codexHtml() {
  const shown = [
    ...CROWNS.slice(0, 6).map(p => codexCard(p, 'crown')),
    ...BODIES.slice(0, 6).map(p => codexCard(p, 'body')),
    ...ROOTS.slice(0, 6).map(p => codexCard(p, 'root')),
  ].join('');
  const tabs = TABS.map(([name, n]) => `<span>${name} ${n}</span>`).join('');
  return `<div class="codexbox">
    <div class="cxtitle">CODEX · ${COUNTS.cards} CARDS · ${COUNTS.forms} FORMS · ${COUNTS.grafts.toLocaleString('en-US')} GRAFTS</div>
    <div class="cxtabs">${tabs}</div>
    <div class="cxgrid">${shown}</div>
    <div class="cxfoot">SHOWING 18 OF ${COUNTS.cards} · SEED FORM + BLOOM FORM EACH · C TO BROWSE ALL</div>
  </div>`;
}
