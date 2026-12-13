// The three part cards sew themselves to the beast.
// Red leaves the crown card and lands on the head.
// Green leaves the body card and lands on the body.
// Blue leaves the root card and lands on the tail.
// Each thread gets a white halo under its colour, a
// start stud on its card, and a ring on the exact part,
// so the route still reads at jury thumbnail size.

const THREADS = [
  {
    part: 'crown head',
    color: '#e23b3b',
    route: 'M106 145 C230 122 390 130 492 190',
    start: [106, 145],
    end: [492, 190],
  },
  {
    part: 'body',
    color: '#2e9e5b',
    route: 'M106 243 C150 214 250 224 340 255',
    start: [106, 243],
    end: [340, 255],
  },
  {
    part: 'root tail',
    color: '#247fc4',
    route: 'M106 341 C132 310 182 292 238 270',
    start: [106, 341],
    end: [238, 270],
  },
];

function threadPath(thread, width, color, opacity) {
  return `<path d="${thread.route}" fill="none"`
    + ` stroke="${color}" stroke-width="${width}"`
    + ' stroke-dasharray="12 9" stroke-linecap="round"'
    + ` opacity="${opacity}"/>`;
}

function threadStud(point, color, radius) {
  const [x, y] = point;
  return `<circle cx="${x}" cy="${y}" r="${radius + 4}"`
    + ' fill="#ffffff" stroke="#2b1d3a" stroke-width="2.5"/>'
    + `<circle cx="${x}" cy="${y}" r="${radius}"`
    + ` fill="${color}"/>`;
}

function oneThread(thread) {
  return `<g aria-label="${thread.part} thread">`
    + threadPath(thread, 11, '#ffffff', '.96')
    + threadPath(thread, 5.5, thread.color, '1')
    + threadStud(thread.start, thread.color, 4.5)
    + threadStud(thread.end, thread.color, 6)
    + '</g>';
}

export function partThreadsSvg() {
  return '<svg class="thread partthreads" viewBox="0 0 1024 640"'
    + ' width="1024" height="640" aria-hidden="true">'
    + THREADS.map(oneThread).join('')
    + '</svg>';
}
