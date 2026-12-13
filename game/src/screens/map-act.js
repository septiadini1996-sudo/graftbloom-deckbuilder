// Map: Act 2 of 4, pick your road, the two-crowned boss waiting at the end.
// The dashed road is the road itself, drawn to be read: a brown
// dashed network joins every neighbouring room, the purple dashed
// road behind YOU is the rooms already walked, three numbered
// dashed branches leave YOU for the three choices printed below
// (1 fight, 2 event, 3 market, each landing on a node of that
// kind), and the branches merge into one dashed road that runs
// down the last column and out of the board into the boss panel,
// six rooms from where YOU stand.
import { topbar, footer } from './cover-fight.js';
import { foeSvg } from '../art/keeper-and-foes.js';
import { BOSSES } from '../data/bosses/index.js';
const NODES = [
  [30, 26, '🦊', '#8a6bb8'], [108, 26, '🦉', '#c9a8e8'], [186, 26, '🐸', '#a8c95c'], [264, 26, '◉', '#f5b921'],
  [342, 26, '🦌', '#c9a8e8'], [420, 26, '🐢', '#8fce6e'], [498, 26, '◉', '#f5a623', 'you'], [576, 26, '🦊', '#e23b3b', '×2'],
  [654, 26, '🌱', '#35b558'], [732, 26, '🥚', '#7ee08a'],
  [30, 104, '🦊', '#e23b3b', '×2'], [108, 104, '◉', '#3d8fd1'], [186, 104, '🦉', '#8a6bb8'], [264, 104, '🐺', '#e23b3b'],
  [342, 104, '🧰', '#f5a623'], [420, 104, '🦊', '#e23b3b', '×2'], [498, 104, '◉', '#3d8fd1'], [576, 104, '◉', '#3d8fd1'],
  [654, 104, '◉', '#3d8fd1'], [732, 104, '🌱', '#35b558'],
  [30, 182, '🦊', '#e23b3b', '×2'], [108, 182, '◉', '#3d8fd1'], [186, 182, '🦊', '#e23b3b', '×2'], [264, 182, '🐸', '#e23b3b'],
  [342, 182, '🦊', '#e23b3b', '×3'], [420, 182, '◉', '#3d8fd1'], [498, 182, '◉', '#3d8fd1'], [576, 182, '🧰', '#f5a623'],
  [654, 182, '◉', '#3d8fd1'], [732, 182, '🧰', '#f5a623'],
  [30, 260, '🦊', '#e23b3b', '×3'], [108, 260, '🦊', '#e23b3b', '×2'], [186, 260, '◉', '#3d8fd1'], [264, 260, '🦉', '#8a6bb8', '×2'],
  [342, 260, '🦊', '#e23b3b', '×2'], [420, 260, '🧰', '#f5a623'], [498, 260, '🌱', '#35b558'], [576, 260, '🥚', '#7ee08a'],
  [654, 260, '◉', '#3d8fd1'], [732, 260, '🥚', '#7ee08a'],
];
const YOU = 6;
const CHOICES = [
  { at: 7, n: '1', color: '#e23b3b' },
  { at: 17, n: '2', color: '#3d8fd1' },
  { at: 27, n: '3', color: '#f5a623' },
];
const center = (i) => [NODES[i][0] + 26, NODES[i][1] + 26];
function dashed(points, color, width, dash, opacity = 1) {
  const pts = points.map(([x, y]) => `${x},${y}`).join(' ');
  return `<polyline points="${pts}" fill="none" stroke="${color}"`
    + ` stroke-width="${width}" stroke-dasharray="${dash}"`
    + ` stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"/>`;
}
function roadSvg() {
  const parts = [];
  // The room network: brown dashes between horizontal
  // neighbours and down the last column, dark enough to
  // see on the cream checker at judge size.
  for (let i = 0; i < NODES.length - 1; i++) {
    if (Math.abs(NODES[i + 1][0] - NODES[i][0]) > 90) continue;
    parts.push(dashed([center(i), center(i + 1)], '#a97a3f', 4, '7 6', .9));
  }
  parts.push(dashed([center(9), center(19), center(29), center(39)],
    '#a97a3f', 4, '7 6', .9));
  // The road already walked: entry at the left of the top
  // row, through every visited room, ending under YOU.
  const walked = [0, 1, 2, 3, 4, 5, YOU].map(center);
  parts.push(dashed(walked, '#ffffff', 11, '13 8', .55));
  parts.push(dashed(walked, '#7a3b8f', 6, '13 8'));
  // Three numbered branches out of YOU, one per choice
  // button below, each landing on a node of that kind:
  // 1 the fox fight, 2 the event, 3 the market chest.
  for (const choice of CHOICES) {
    const [x1, y1] = center(YOU);
    const [x2, y2] = center(choice.at);
    parts.push(dashed([[x1, y1], [x2, y2]], '#ffffff', 10, '9 7', .55));
    parts.push(dashed([[x1, y1], [x2, y2]], choice.color, 5, '9 7'));
    // The number lives on the choice node itself, in the
    // same colour, so the branch stays a clean dashed line
    // with nothing sitting on the rooms it passes.
  }
  // The branches merge and the one road runs to the boss:
  // merge node, across, down the last column, and out of
  // the board edge toward the boss panel with an arrow.
  const merge = center(18);
  for (const choice of CHOICES) {
    parts.push(dashed([center(choice.at), merge], '#7a3b8f', 4, '8 7', .75));
  }
  const toBoss = [merge, center(19), center(29), center(39), [788, 286]];
  parts.push(dashed(toBoss, '#ffffff', 11, '13 8', .55));
  parts.push(dashed(toBoss, '#7a3b8f', 6, '13 8'));
  parts.push('<path d="M772 272 L790 286 L772 300Z" fill="#7a3b8f"/>');
  return parts.join('');
}
export function mapHtml(state) {
  const boss = BOSSES[0];
  const choiceAt = new Map(CHOICES.map((c) => [c.at, c]));
  const nodes = NODES.map(([x, y, icon, color, tag], i) => {
    const choice = choiceAt.get(i);
    const cls = i === YOU ? 'you' : i < YOU ? 'visited'
      : choice ? `choice choice${choice.n}` : '';
    const badge = i < YOU ? '<small>✓</small>'
      : choice ? `<small class="cbadge">${choice.n}</small>`
        : tag && tag !== 'you' ? `<small>${tag}</small>` : '';
    return `<button class="node ${cls}" data-act="cover" style="left:${x}px;top:${y}px;background:${color}" aria-label="room node">${icon}${badge}</button>`;
  }).join('');
  const routes = roadSvg();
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
