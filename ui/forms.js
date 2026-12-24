// Forms and loading, empty and error states. Original code, MIT, Lok Services. No libraries. Load ui/forms.css with it.
const el = (tag, cls, props = {}) => Object.assign(document.createElement(tag), { className: cls, ...props });
let n = 0; const uid = () => `lf${++n}`;

// A labelled input that says what is wrong in words, after the person has finished typing once.
export function field({ label, type = 'text', hint = '', max = 0, check = () => '', autocomplete = 'off' }) {
  const id = uid(), box = el('div', 'lf-field');
  const input = el(type === 'area' ? 'textarea' : 'input', 'lf-input', { id, autocomplete });
  if (type !== 'area') input.type = type;
  if (max) input.maxLength = max;
  const note = el('p', 'lf-note', { id: `${id}n`, textContent: hint });
  const count = el('span', 'lf-count', { textContent: max ? `0/${max}` : '' });
  input.setAttribute('aria-describedby', note.id);
  let touched = false;
  const validate = () => {
    const bad = check(input.value);
    box.dataset.state = bad ? 'bad' : input.value ? 'good' : '';
    input.setAttribute('aria-invalid', String(!!bad)); note.textContent = bad || hint;
    return !bad;
  };
  input.addEventListener('blur', () => { if (input.value) { touched = true; validate(); } });
  input.addEventListener('input', () => { if (max) count.textContent = `${input.value.length}/${max}`; if (touched) validate(); });
  box.append(el('label', 'lf-label', { htmlFor: id, textContent: label }), input, el('div', 'lf-under'));
  box.lastChild.append(note, count);
  return Object.assign(box, { input, validate: () => { touched = true; return validate(); } });
}

export function toggle(label, on = false, change = () => {}) {
  const b = el('button', 'lf-switch', { type: 'button' });
  b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', on);
  b.append(el('span', '', { textContent: label }), el('i', ''));
  b.onclick = () => { on = !on; b.setAttribute('aria-checked', on); change(on); };
  return b;
}

// Pick one of a few. Arrow keys move, like radio buttons.
export function segmented(label, options, change = () => {}) {
  const box = el('div', 'lf-seg'); box.setAttribute('role', 'radiogroup'); box.setAttribute('aria-label', label);
  const pick = (i, focus) => { [...box.children].forEach((b, k) => { b.setAttribute('aria-checked', k === i); b.tabIndex = k === i ? 0 : -1; }); if (focus) box.children[i].focus(); change(options[i]); };
  options.forEach((o, i) => {
    const b = el('button', '', { type: 'button', textContent: o, tabIndex: i ? -1 : 0, onclick: () => pick(i) });
    b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', !i);
    b.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); pick((i + d + options.length) % options.length, true); } };
    box.append(b);
  });
  return box;
}

export function stepper(label, { min = 0, max = 99, value = 1 } = {}, change = () => {}) {
  const box = el('div', 'lf-step'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', label);
  const out = el('output', '', { textContent: value }); out.setAttribute('aria-live', 'polite');
  const less = el('button', 'lf-less', { type: 'button' }), more = el('button', 'lf-more', { type: 'button' });
  less.setAttribute('aria-label', `Less ${label}`); more.setAttribute('aria-label', `More ${label}`);
  const set = (v) => { value = Math.min(max, Math.max(min, v)); out.textContent = value; less.disabled = value <= min; more.disabled = value >= max; change(value); };
  less.onclick = () => set(value - 1); more.onclick = () => set(value + 1);
  box.append(el('span', '', { textContent: label }), less, out, more); set(value);
  return box;
}

// A button that shows it is working, then whether it worked. `work` returns a promise; it cannot be pressed twice.
export function busy(label, work, { done = 'Saved', failed = 'Try again' } = {}) {
  const b = el('button', 'lf-go', { type: 'button', textContent: label });
  b.setAttribute('aria-live', 'polite');
  b.onclick = async () => {
    if (b.dataset.state === 'busy') return;
    b.dataset.state = 'busy'; b.textContent = 'Working'; b.setAttribute('aria-busy', 'true');
    let ok = true; try { ok = (await work()) !== false; } catch { ok = false; }
    b.removeAttribute('aria-busy'); b.dataset.state = ok ? 'done' : 'failed'; b.textContent = ok ? done : failed;
    if (ok) setTimeout(() => { delete b.dataset.state; b.textContent = label; }, 1600);
  };
  return b;
}

// Placeholder rows in the shape of what is coming.
export function skeleton(rows = 3) {
  const box = el('div', 'lf-skel'); box.setAttribute('role', 'status'); box.setAttribute('aria-label', 'Loading');
  for (let i = 0; i < rows; i++) { const r = el('div', ''); r.append(el('b', ''), el('span', '')); box.append(r); }
  return box;
}

const ART = {
  empty: '<path d="M18 30l30-14 30 14v34L48 78 18 64z" fill="#1d2440" stroke="#5EEAD4" stroke-width="2"/><path d="M18 30l30 14 30-14M48 44v34" fill="none" stroke="#5EEAD4" stroke-width="2"/><path d="M48 4v7M28 10l4 6M68 10l-4 6" stroke="#FFB454" stroke-width="3" stroke-linecap="round"/>',
  error: '<path d="M48 10l36 66H12z" fill="#2a1a30" stroke="#FF6B9D" stroke-width="2" stroke-linejoin="round"/><path d="M50 30l-8 20h9l-6 18" fill="none" stroke="#FFB454" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
};
// Nothing here yet, or something went wrong: always say what to do next.
export function state(kind, { title, text, action, run = () => {} }) {
  const box = el('div', 'lf-state'); if (kind === 'error') box.setAttribute('role', 'alert');
  box.innerHTML = `<svg viewBox="0 0 96 88" aria-hidden="true">${ART[kind] || ART.empty}</svg>`;
  box.append(el('b', '', { textContent: title }), el('p', '', { textContent: text }));
  if (action) box.append(el('button', 'lf-go', { type: 'button', textContent: action, onclick: run }));
  return box;
}

export function progress(label) {
  const box = el('div', 'lf-prog'), bar = el('i', ''), say = el('span', '', { textContent: `${label} 0%` });
  box.setAttribute('role', 'progressbar'); box.setAttribute('aria-label', label); box.setAttribute('aria-valuemin', 0); box.setAttribute('aria-valuemax', 100);
  const set = (p) => { p = Math.round(Math.min(100, Math.max(0, p))); bar.style.width = `${p}%`; box.setAttribute('aria-valuenow', p); say.textContent = `${label} ${p}%`; };
  const track = el('div', ''); track.append(bar); box.append(say, track); set(0);
  return Object.assign(box, { set });
}
