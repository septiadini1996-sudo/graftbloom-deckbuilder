// Map: Act 2 of 4, pick your road, the two-crowned boss waiting at the end.
import { topbar, footer } from './cover-fight.js';
import { foeSvg } from '../art/keeper-and-foes.js';
import { BOSSES } from '../data/bosses/index.js';
const NODES = [
  [30, 26, '🦊', '#8a6bb8'], [108, 26, '🦉', '#c9a8e8'], [186, 26, '🐸', '#a8c95c'], [264, 26, '◉', '#f5b921'],
  [342, 26, '🦌', '#c9a8e8'], [420, 26, '🐢', '#8fce6e'], [498, 26, '◉', '#f5a623', 'you'], [576, 26, '🦊', '#e23b3b', '×2'],
  [654, 26, '🌱', '#35b558'], [732, 26, '🥚', '#7ee08a'],
  [30, 104, '🦊', '#e23b3b', '×2'], [108, 104, '◉', '#3d8fd1'], [186, 104, '🦉', '#8a6bb8'], [264, 104, '🐺', '#e23b3b'],
  [342, 104, '🧰', '#f5a623'], [420, 104, '🦊', '#e23b3b', '×2'], [498, 104, '◉', '#3d8fd1'], [576, 104, '🦉', '#8a6bb8', '×2'],
  [654, 104, '◉', '#3d8fd1'], [732, 104, '🌱', '#35b558'],
  [30, 182, '🦊', '#e23b3b', '×2'], [108, 182, '◉', '#3d8fd1'], [186, 182, '🦊', '#e23b3b', '×2'], [264, 182, '🐸', '#e23b3b'],
  [342, 182, '🦊', '#e23b3b', '×3'], [420, 182, '◉', '#3d8fd1'], [498, 182, '◉', '#3d8fd1'], [576, 182, '🦊', '#e23b3b', '×3'],
  [654, 182, '◉', '#3d8fd1'], [732, 182, '🧰', '#f5a623'],
  [30, 260, '🦊', '#e23b3b', '×3'], [108, 260, '🦊', '#e23b3b', '×2'], [186, 260, '◉', '#3d8fd1'], [264, 260, '🦉', '#8a6bb8', '×2'],
  [342, 260, '🦊', '#e23b3b', '×2'], [420, 260, '🧰', '#f5a623'], [498, 260, '🌱', '#35b558'], [576, 260, '🥚', '#7ee08a'],
  [654, 260, '◉', '#3d8fd1'], [732, 260, '🥚', '#7ee08a'],
];
export function mapHtml(state) {
  const boss = BOSSES[0];
  const nodes = NODES.map(([x, y, icon, color, tag]) =>
    `<button class="node ${tag === 'you' ? 'you' : ''}" data-act="cover" style="left:${x}px;top:${y}px;background:${color}" aria-label="room node">${icon}${tag && tag !== 'you' ? `<small>${tag}</small>` : ''}</button>`).join('');
  const routes = NODES.slice(0, -1).map(([x, y], i) => {
    const [nx, ny] = NODES[i + 1];
    if (Math.abs(nx - x) > 90) return '';
    return `<line x1="${x + 26}" y1="${y + 26}" x2="${nx + 26}" y2="${ny + 26}" stroke="#fff" stroke-width="3" stroke-dasharray="6 6" opacity=".8"/>`;
  }).join('');
  return `${topbar({ ...state, hp: 82, maxHp: 82, gold: 75 }, 'CORDUROY CANYON · ROOM 20/52')}
  <div class="mapscreen">
    <div class="acttitle"><div class="a1">ACT <b>2</b> OF 4: CORDUROY CANYON</div>
    <div class="a2">PICK YOUR ROAD · 12 ROOMS, THEN THE BOSS · ROOM 20 OF 52 · PLANTED BLOOMS RM 22 AUTUMN</div></div>
    <div class="mapboard"><div class="grid"></div>
      <svg class="route" viewBox="0 0 790 392">${routes}</svg>${nodes}
      <span class="youlab" style="left:508px;top:84px">YOU</span>
    </div>
    <div class="bosspanel"><div class="bt">BOSS</div><div class="bn">${boss.name}</div>
      ${foeSvg({ ...boss, name: boss.name }, false)}
      <div class="second">SECOND CROWN<br>IN ITS BAG:<br>${boss.second} 🦊</div>
      <div class="away">6 ROOMS AWAY</div></div>
    <div class="mapchoices">
      <button data-act="cover" style="background:#e23b3b">1&nbsp; FIGHT 2 FOES, keep a part</button>
      <button data-act="draft" style="background:#3d8fd1">2&nbsp; EVENT a strange deal</button>
      <button data-act="draft" style="background:#f5a623">3&nbsp; MARKET spend gold</button>
    </div>
    <div class="maplegend">
      <span><i style="background:#e23b3b"></i>22 FIGHTS</span><span><i style="background:#8a6bb8"></i>4 ELITES</span>
      <span><i style="background:#3d8fd1"></i>11 EVENTS</span><span><i style="background:#35b558"></i>4 NESTS</span>
      <span><i style="background:#f5a623"></i>3 CHESTS</span><span><i style="background:#2b1d3a"></i>1 BOSS</span>
    </div>
  </div>${footer()}`;
}
