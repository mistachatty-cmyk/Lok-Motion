// Lok pop-ups and menus. Original code, no libraries. Every function takes plain data; styles live in popups.css.
// All layers are native <dialog>, so focus is trapped, Escape closes and focus returns to what opened it.
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const FROM = { sheet: 'translateY(100%)', dialog: 'scale(.9)', drawer: 'translateX(-100%)', menu: 'scale(.85)', radial: 'scale(.5)' };
const move = (node, kind, back) => still() ? Promise.resolve() : node.animate([{ transform: FROM[kind], opacity: 0 }, { transform: 'none', opacity: 1 }],
  { duration: back ? 160 : 320, easing: 'cubic-bezier(.2,.9,.25,1.15)', direction: back ? 'reverse' : 'normal', fill: 'both' }).finished.catch(() => {});

function layer(kind, label) {
  const d = el('dialog', `lp lp-${kind}`); d.setAttribute('aria-label', label);
  const box = el('div', 'lp-box'); d.append(box); document.body.append(d);
  let settle; const result = new Promise((r) => { settle = r; });
  let closing = false;
  const close = async (value = null) => { if (closing) return; closing = true; await move(box, kind, true); d.close(); d.remove(); settle(value); };
  d.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  d.addEventListener('click', (e) => { if (e.target === d) close(); });
  const open = () => { d.showModal(); move(box, kind); };
  return { d, box, close, open, result };
}
const choice = (item, close, cls = 'lp-item') => {
  const b = el('button', cls + (item.danger ? ' lp-danger' : ''), item.label); b.type = 'button'; b.disabled = !!item.disabled;
  b.onclick = () => close(item.id); return b;
};
// Arrow keys move between the choices inside a list.
const arrows = (box) => box.addEventListener('keydown', (e) => {
  const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!step) return;
  const all = [...box.querySelectorAll('button:not(:disabled)')];
  e.preventDefault(); all[(all.indexOf(document.activeElement) + step + all.length) % all.length]?.focus();
});

export function dialog({ title, text, actions }) {
  const l = layer('dialog', title); const row = el('div', 'lp-row');
  actions.forEach((a) => row.append(choice(a, l.close, 'lp-btn')));
  l.box.append(el('h2', '', title), el('p', '', text), row); l.open(); return l.result;
}
export function sheet({ title, items }) {
  const l = layer('sheet', title); const grip = el('div', 'lp-grip');
  l.box.append(grip, el('h2', '', title)); items.forEach((i) => l.box.append(choice(i, l.close))); arrows(l.box);
  let from = null; // drag the grip down to dismiss
  grip.onpointerdown = (e) => { from = e.clientY; grip.setPointerCapture(e.pointerId); };
  grip.onpointermove = (e) => { if (from !== null) l.box.style.translate = `0 ${Math.max(0, e.clientY - from)}px`; };
  grip.onpointerup = grip.onpointercancel = (e) => { const far = e.clientY - from > 80; from = null; if (far) l.close(); else l.box.style.translate = ''; };
  l.open(); return l.result;
}
export function drawer({ title, items }) {
  const l = layer('drawer', title); l.box.append(el('h2', '', title)); items.forEach((i) => l.box.append(choice(i, l.close)));
  arrows(l.box); l.open(); return l.result;
}
export function menu(anchor, items) {
  const l = layer('menu', 'Menu'); items.forEach((i) => l.box.append(choice(i, l.close))); arrows(l.box); l.open();
  const a = anchor.getBoundingClientRect(), w = l.box.offsetWidth, h = l.box.offsetHeight;
  const below = a.bottom + 8 + h < innerHeight;
  Object.assign(l.box.style, { left: `${Math.max(8, Math.min(a.left, innerWidth - w - 8))}px`, top: `${Math.max(8, below ? a.bottom + 8 : a.top - h - 8)}px`, transformOrigin: below ? 'top left' : 'bottom left' });
  return l.result;
}
// Choices fan out around the finger, kept on screen. For games and drawing tools.
export function radial(x, y, items) {
  const l = layer('radial', 'Quick choices'); const R = 84, pad = R + 44;
  Object.assign(l.box.style, { left: `${Math.max(pad, Math.min(x, innerWidth - pad))}px`, top: `${Math.max(pad, Math.min(y, innerHeight - pad))}px` });
  items.forEach((i, n) => { const b = choice(i, l.close, 'lp-spoke'); const t = (n / items.length) * Math.PI * 2 - Math.PI / 2;
    b.style.translate = `calc(${Math.cos(t) * R}px - 50%) calc(${Math.sin(t) * R}px - 50%)`; l.box.append(b); });
  arrows(l.box); l.open(); return l.result;
}
let stack;
export function toast(text, { action, ms = 4000 } = {}) {
  if (!stack) { stack = el('div', 'lp-toasts'); stack.setAttribute('role', 'status'); document.body.append(stack); }
  return new Promise((done) => {
    while (stack.children.length >= 2) stack.firstChild.remove();
    const t = el('div', 'lp-toast'), bar = el('i'); t.append(el('span', '', text), bar); stack.append(t);
    const end = (v) => { clearTimeout(timer); t.remove(); done(v); };
    if (action) { const b = el('button', 'lp-btn', action.label); b.type = 'button'; b.onclick = () => end(action.id); t.insertBefore(b, bar); }
    let timer = setTimeout(end, ms, null); bar.style.animationDuration = `${ms}ms`;
    t.onpointerenter = () => { clearTimeout(timer); bar.style.animationPlayState = 'paused'; };
    t.onpointerleave = () => { timer = setTimeout(end, 2000, null); };
    move(t, 'dialog');
  });
}
// Press and hold to confirm something that cannot be undone. Works with touch, mouse, Space and Enter.
export function hold(button, run, ms = 900) {
  let timer = null;
  const stop = () => { clearTimeout(timer); timer = null; button.classList.remove('lp-holding'); };
  const go = () => { if (timer || button.disabled) return; button.style.setProperty('--hold', `${ms}ms`); button.classList.add('lp-holding'); timer = setTimeout(() => { stop(); run(); }, ms); };
  button.classList.add('lp-hold');
  button.addEventListener('pointerdown', go); ['pointerup', 'pointerleave', 'pointercancel', 'keyup', 'blur'].forEach((n) => button.addEventListener(n, stop));
  button.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) go(); } });
  button.addEventListener('contextmenu', (e) => e.preventDefault());
}
