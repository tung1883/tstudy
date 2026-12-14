// Export a few of the guide's animations as looping SVG files for the README.
// Usage: node guide/make-previews.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const read = f => fs.readFileSync(path.join(__dirname, 'web', f + '.js'), 'utf8');

const ctx = {};
vm.createContext(ctx);
vm.runInContext(
  "const esc=s=>String(s).replace(/[&<>\"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[m]));" +
  ['anims', 'anims2', 'tracks', 'design', 'net', 'db'].map(read).join('\n') +
  ';globalThis.frames = c => V[c] ? V[c]() : diagramFrames(TOPICS[c]);', ctx);

// file name -> [card, title, seconds per step]
const PICKS = {
  'breadth-first-search': ['GRAPH', 'Breadth-first search', 0.45],
  'merge-sort': ['DNC', 'Divide and conquer: merge sort', 1.0],
  'monotonic-stack': ['MONO', 'Monotonic stack', 0.9],
  'b-tree-split': ['D_BTREE', 'B+tree inserts and splits', 1.1],
  'load-balancer': ['S_LB', 'Load balancing', 1.8],
  'tcp-handshake': ['N_TCP', 'TCP handshake and retransmit', 1.8],
};

// the guide's light theme, inlined because an image cannot use the page's stylesheet
const CSS = `
text{fill:#3c3c3c;font:700 16px ui-monospace,Consolas,monospace;text-anchor:middle;dominant-baseline:central;white-space:pre}
.t2{fill:#6f6f6f;font-size:13.5px}
.lbl{font:800 14px system-ui,sans-serif}
.title{font:900 17px system-ui,sans-serif;text-anchor:start}
.cap{font:600 14px system-ui,sans-serif}
.c{fill:#fff;stroke:#e5e5e5;stroke-width:2.5}
.on{fill:#ddf4ff;stroke:#1cb0f6;stroke-width:3}
.alt{fill:#fff1d6;stroke:#ff9600;stroke-width:3}
.ok{fill:#d7ffb8;stroke:#58cc02;stroke-width:4}
.off{fill:#f4f4f4;stroke:#e5e5e5;stroke-width:1.5}
.wall{fill:#6f6f6f}
.e{stroke:#e5e5e5;stroke-width:3;fill:none}
.eon{stroke:#1cb0f6;stroke-width:4.5;fill:none}
.ebad{stroke:#ff9600;stroke-width:4.5;fill:none;stroke-dasharray:8 5}
.egood{stroke:#58cc02;stroke-width:4.5;fill:none}
.g{stroke:#6f6f6f;stroke-width:2;fill:none}
.p1{fill:#1cb0f6}.p2{fill:#ff9600}.p3{fill:#58cc02}
.head-e{fill:#e5e5e5}.head-eon{fill:#1cb0f6}.head-ebad{fill:#ff9600}.head-egood{fill:#58cc02}
`;

const wrap = (text, max) => text.split(' ').reduce((lines, word) => {
  const last = lines[lines.length - 1];
  if (last && (last + ' ' + word).length <= max) lines[lines.length - 1] = last + ' ' + word;
  else lines.push(word);
  return lines;
}, []);

const out = path.join(__dirname, 'previews');
fs.mkdirSync(out, { recursive: true });
for (const [name, [code, title, step]] of Object.entries(PICKS)) {
  const frames = ctx.frames(code);
  // diagrams start with a "press Next" frame that means nothing in a still image
  if (/^Step through/.test(frames[0].cap)) frames[0].cap = title;
  const boxes = frames.map(f => f.svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number));
  const W = Math.max(640, ...boxes.map(b => b[0])), H = Math.max(...boxes.map(b => b[1]));
  const total = +(frames.length * step).toFixed(2), share = +(100 / frames.length).toFixed(4);
  const body = frames.map((f, i) => {
    const inner = f.svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
    const cap = wrap(f.cap, Math.floor(W / 7.6))
      .map((line, k) => `<text class="cap" x="${W / 2}" y="${H + 58 + k * 19}">${line.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`).join('');
    return `<g class="f" style="animation-delay:${(i * step).toFixed(2)}s"><g transform="translate(${(W - boxes[i][0]) / 2},36)">${inner}</g>${cap}</g>`;
  }).join('\n');
  const height = H + 108;
  fs.writeFileSync(path.join(out, name + '.svg'),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${height}" width="${W}" height="${height}" color="#6f6f6f">
<style>${CSS}
.f{opacity:0;animation:show ${total}s step-end infinite}
@keyframes show{0%{opacity:1}${share}%{opacity:0}100%{opacity:0}}
</style>
<rect x="1" y="1" width="${W - 2}" height="${height - 2}" rx="16" fill="#fff" stroke="#e5e5e5" stroke-width="2"/>
<text class="title" x="16" y="22">${title}</text>
${body}
</svg>
`);
  console.log(name, frames.length, 'steps', total + 's', Math.round(fs.statSync(path.join(out, name + '.svg')).size / 1024) + ' KB');
}
