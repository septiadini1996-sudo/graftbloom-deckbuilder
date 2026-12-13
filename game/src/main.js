// Graftbloom entry: one stage, four screens, cards you can click,
// seasons that turn, and a PLAN line that never lies.
import { newRun, playCard, endTurn } from './state.js';
import { coverHtml } from './screens/cover-fight.js';
import { mapHtml } from './screens/map-act.js';
import { draftHtml } from './screens/draft-keep.js';
import { wonHtml, menuHtml } from './screens/won-parade.js';
import { pluck, bloomChime } from './feel/soft-pluck-on-card-play.js';
const stage = document.getElementById('stage');
const params = new URLSearchParams(location.search);
const state = newRun(Number(params.get('seed') || 85));
state.screen = params.get('shot') || 'menu';
function fit() {
  const s = Math.min(innerWidth / 1024, innerHeight / 640);
  stage.style.transform = `scale(${s})`;
  stage.style.marginTop = `${Math.max(0, (innerHeight - 640 * s) / 2)}px`;
}
addEventListener('resize', fit);
function render() {
  const screens = { cover: coverHtml, map: mapHtml, draft: draftHtml, won: wonHtml, menu: menuHtml };
  stage.innerHTML = (screens[state.screen] || coverHtml)(state) +
    (state.toast ? `<div class="toast">${state.toast}</div>` : '');
  fit();
}
stage.addEventListener('click', (e) => {
  const cardBtn = e.target.closest('[data-card]');
  const actBtn = e.target.closest('[data-act]');
  if (cardBtn) {
    state.toast = playCard(state, Number(cardBtn.dataset.card));
    pluck();
    render();
    return;
  }
  if (!actBtn) return;
  const act = actBtn.dataset.act;
  if (act === 'end') { state.toast = endTurn(state); bloomChime(); }
  else { state.screen = act; state.toast = ''; pluck(); }
  render();
});
addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();
  if (key === 'm') state.screen = 'map';
  else if (key === 'd') state.screen = 'draft';
  else if (key === 'b' || key === 'c') state.screen = 'won';
  else if (key === 'h') state.screen = 'menu';
  else if (key === 'e' && state.screen === 'cover') state.toast = endTurn(state);
  else return;
  render();
});
render();
