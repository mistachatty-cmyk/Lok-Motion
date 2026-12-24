import { EXAMPLES } from './examples.js';
import { MORE } from './more.js';
import { MORE2 } from './more2.js';
import { RECIPES } from './recipes.js';
import { owner } from './owner.js';
Object.assign(EXAMPLES, MORE, MORE2);
const base = new URL('../', import.meta.url);
const registry = await (await fetch(new URL('shelf/registry.json', base))).json();
// Anything on hold is for the owner view only.
const items = owner ? [...registry.items, ...(owner.extra.libs || [])] : registry.items.filter((i) => i.host !== 'hold');
const tagOf = (i) => (i.host === 'vendored' ? 'cleared' : i.host === 'link' ? 'link' : 'hold');
const TAGS = { all: 'Everything', cleared: 'Cleared', link: 'Link only', hold: 'On hold' };
let tag = 'all';
// Why a stored library has no running example here.
const NOTES = {
  'barba-core': 'Animates between whole pages, so it needs a multi-page site to show.',
  vgpu: 'Needs a device with WebGPU. Example to come.', typegpu: 'Needs a device with WebGPU. Example to come.',
  curtainsjs: 'Turns page pictures into WebGL planes. Example to come.',
  'lottiefiles-dotlottie-web': 'Plays Lottie files and fetches its engine on first use. Needs our own animation file.',
  'rive-app-canvas': 'Plays .riv files made in the Rive editor. Needs our own file.',
  'mediapipe-tasks-vision': 'Camera tracking. Needs model files and camera permission.',
  'workbox-window': 'Offline support for installed sites. Works behind the page, with nothing to see.',
};
const KINDS = { all: 'All', text: 'Text', motion: 'Motion', shaders: 'Backgrounds and shaders', '3d': '3D and depth', drawing: 'Drawing', data: 'Data', controls: 'Controls', particles: 'Particles and physics', sound: 'Sound', media: 'Media and share', tools: 'Colour and tools' };
const $ = (s) => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const running = new Map();
const lib = (id) => import(new URL(items.find((i) => i.id === id).file, base));
const styled = new Set();
const style = (href) => new Promise((done) => { if (!href || styled.has(href)) return done(); styled.add(href); const l = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: new URL(href, base).href, onload: done, onerror: done }); document.head.prepend(l); });
const stop = (stage) => { running.get(stage)?.forEach((f) => { try { f(); } catch (e) { console.warn(e); } }); running.delete(stage); stage.replaceChildren(); stage.removeAttribute('style'); };

async function start(stage, item) {
  if (running.has(stage)) return;
  const offs = []; running.set(stage, offs);
  try {
    const need = item.libs ? item.libs.map((id) => items.find((i) => i.id === id).file) : [item.file];
    await style(item.css);
    const mods = await Promise.all(need.map((f) => import(new URL(f, base))));
    if (running.get(stage) !== offs) return;
    const off = (f) => offs.push(f);
    if (item.libs) await item.run(stage, mods, off); else await EXAMPLES[item.id](stage, mods[0], off, lib);
    if (running.get(stage) !== offs) offs.forEach((f) => f()); else stage.dataset.state = 'ok';
  } catch (e) { console.error(item.id, e); stage.dataset.state = 'error'; stage.textContent = 'This example could not run on this device.'; }
}

const watch = new IntersectionObserver((list) => list.forEach((e) => (e.isIntersecting ? start(e.target, e.target.item) : stop(e.target))), { rootMargin: '120px' });
let kind = 'all';

function paint() {
  const q = $('#q').value.trim().toLowerCase();
  const show = items.filter((i) => (kind === 'all' || i.kind === kind) && (tag === 'all' || tagOf(i) === tag) && `${i.name} ${i.use || ''}`.toLowerCase().includes(q));
  watch.disconnect(); [...running.keys()].forEach(stop);
  const grid = $('#grid'); grid.replaceChildren();
  for (const i of show.filter((x) => x.host === 'vendored').sort((a, b) => !!EXAMPLES[b.id] - !!EXAMPLES[a.id])) {
    const card = document.createElement('article');
    const code = `import * as lib from './vendor/${i.id}/index.js';`;
    card.innerHTML = `<div class="stage"></div><div class="meta"><h3>${i.name}</h3><span class="lic">${i.license}</span></div><p class="by">By ${i.author}</p><p>${i.use}. ${i.kb} KB, version ${i.version.replace(/^v/, '')}${i.needs ? `. ${i.needs[0].toUpperCase() + i.needs.slice(1)}` : ''}.</p><div class="row"><button type="button">Copy import</button><a href="vendor/${i.id}/LICENSE" target="_blank">Licence</a>${i.home ? `<a href="${i.home}" target="_blank" rel="noopener">Docs</a>` : ''}</div>`;
    const stage = card.querySelector('.stage'); stage.item = i;
    card.querySelector('button').onclick = (e) => navigator.clipboard.writeText(code).then(() => { e.target.textContent = 'Copied'; setTimeout(() => (e.target.textContent = 'Copy import'), 1200); });
    grid.append(card);
    if (i.broken) stage.textContent = i.broken;
    else if (!EXAMPLES[i.id]) stage.textContent = NOTES[i.id] || 'Stored here. Example still to make.';
    else if (still) { stage.innerHTML = '<button type="button">Play example</button>'; stage.firstChild.onclick = () => { stage.replaceChildren(); start(stage, i); }; }
    else watch.observe(stage);
  }
  const mix = RECIPES.filter((r) => kind === 'all' && (tag === 'all' || tag === 'cleared') && `${r.name} ${r.how} ${r.libs.join(' ')}`.toLowerCase().includes(q));
  $('#recipes').hidden = !mix.length;
  const rg = $('#recipe-grid'); rg.replaceChildren();
  for (const r of mix) {
    const card = document.createElement('article');
    card.innerHTML = `<div class="stage"></div><div class="meta"><h3>${r.name}</h3></div><p>${r.how}</p><p class="by">Uses ${r.libs.map((id) => `<a href="vendor/${id}/LICENSE" target="_blank">${id}</a>`).join(', ')}</p>`;
    const stage = card.querySelector('.stage'); stage.item = r; rg.append(card);
    if (still) { stage.innerHTML = '<button type="button">Play example</button>'; stage.firstChild.onclick = () => { stage.replaceChildren(); start(stage, r); }; } else watch.observe(stage);
  }
  const held = show.filter((x) => x.host === 'hold');
  $('#held').hidden = !held.length;
  $('#held-list').innerHTML = held.map((i) => `<li><a href="${i.home}" target="_blank" rel="noopener">${i.name}</a> <span class="tag">On hold</span> <span class="lic">${i.license}</span><br>${i.why || i.use}${i.clears ? `<br>Clears when: ${i.clears}` : ''}${i.cdn ? `<br><a href="${i.cdn}" target="_blank" rel="noopener">Try from the public CDN</a>` : ''}</li>`).join('');
  const links = show.filter((x) => x.host === 'link');
  $('#linked').hidden = !links.length;
  $('#links').innerHTML = links.map((i) => `<li><a href="${i.home}" target="_blank" rel="noopener">${i.name}</a> <span class="lic">${i.license}</span><br>${i.use}. ${i.why}.</li>`).join('');
}
$('#kinds').innerHTML = Object.entries(KINDS).map(([k, l]) => `<button type="button" data-k="${k}" aria-pressed="${k === kind}">${l}</button>`).join('');
$('#kinds').onclick = (e) => { if (!e.target.dataset.k) return; kind = e.target.dataset.k; document.querySelectorAll('#kinds button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === kind)); paint(); };
$('#q').oninput = paint;
if (owner) {
  const nav = Object.assign(document.createElement('nav'), { id: 'tags' });
  const draw = () => { nav.innerHTML = Object.entries(TAGS).map(([k, l]) => `<button type="button" data-t="${k}" aria-pressed="${k === tag}">${l}</button>`).join(''); };
  nav.onclick = (e) => { if (!e.target.dataset.t) return; tag = e.target.dataset.t; draw(); paint(); };
  draw(); $('#kinds').after(nav);
}
paint();
