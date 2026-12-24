/* Recipes: several shelf libraries working together. Sound only after a tap. Original code and art, MIT, Lok Services. */
import { W, H, C, add, canvas, loop, every } from './examples.js';
const tap = (b, label) => add(b, `<button class="x-btn x-hint">${label}</button>`);

export const RECIPES = [
  { id: 'bloom', name: 'Flower bloom with a chime', libs: ['animejs', 'canvas-confetti', 'tone'], how: 'Anime.js drives the petals, confetti throws the pollen, Tone.js rings a chord when you tap. For keepsake reveals and Flower Gallery rewards.',
    run(b, [A, K, T], off) {
      const [, x] = canvas(b); const w = W(b), h = H(b), s = { open: 0.15 };
      const fx = document.createElement('canvas'); fx.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none'; b.append(fx);
      const fire = (K.default || K).create(fx, { resize: true }); off(() => fire.reset());
      const petal = (r, len, wide, a, c1, c2) => { x.save(); x.rotate(a); const g = x.createLinearGradient(0, -r, 0, -r - len); g.addColorStop(0, c1); g.addColorStop(1, c2); x.fillStyle = g; x.beginPath(); x.moveTo(0, -r); x.bezierCurveTo(wide, -r - len * 0.3, wide * 0.8, -r - len, 0, -r - len); x.bezierCurveTo(-wide * 0.8, -r - len, -wide, -r - len * 0.3, 0, -r); x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 9; x.fill(); x.shadowBlur = 0; x.strokeStyle = 'rgba(255,255,255,.28)'; x.beginPath(); x.moveTo(0, -r - 4); x.quadraticCurveTo(wide * 0.12, -r - len * 0.5, 0, -r - len * 0.85); x.stroke(); x.restore(); };
      loop(off, (t) => { x.clearRect(0, 0, w, h); x.save(); x.translate(w / 2, h / 2 - 8); [[11, 78, 30, '#4a1d5f', '#FF6B9D'], [9, 58, 26, '#8a2f55', '#FFB454'], [7, 38, 19, '#b4632a', '#fff1c9']].forEach(([n, len, wide, c1, c2], ring) => { for (let i = 0; i < n; i++) petal(6, len * (0.25 + s.open * 0.75), wide * (0.35 + s.open * 0.65), (i / n) * 6.283 + ring * 0.3 + Math.sin(t * 0.7 + ring) * 0.04, c1, c2); }); const g = x.createRadialGradient(-4, -5, 1, 0, 0, 17); g.addColorStop(0, '#fff6c2'); g.addColorStop(1, '#8a4b12'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 16, 0, 7); x.fill(); for (let i = 1; i < 34; i++) { const a = i * 2.4, r = Math.sqrt(i) * 2.5; x.fillStyle = '#5a2d07'; x.fillRect(Math.cos(a) * r, Math.sin(a) * r, 2, 2); } x.restore(); });
      const open = () => A.animate(s, { open: [0.15, 1], duration: 1500, ease: 'outElastic(1, .6)' }); open();
      let synth; tap(b, 'Bloom').onclick = async () => { open(); fire({ particleCount: 60, spread: 90, startVelocity: 22, scalar: 0.7, origin: { y: 0.45 }, colors: ['#fff1c9', '#FFB454', '#FF6B9D'] }); await T.start(); synth ||= new T.PolySynth(T.Synth, { volume: -14, envelope: { release: 1.4 } }).toDestination(); ['C5', 'E5', 'G5', 'B5'].forEach((n, i) => synth.triggerAttackRelease(n, '4n', T.now() + i * 0.09)); }; off(() => synth?.dispose());
    } },
  { id: 'singing-type', name: 'Words that sing', libs: ['split-type', 'motion', 'tone'], how: 'Split text makes each letter a key, Motion springs it, Tone.js gives it a pitch. For titles, menus and intros.',
    run(b, [S, M, T], off) {
      const el = add(b, '<div class="x-word" style="cursor:pointer;font-size:34px">PLAY ME</div>'); const s = new (S.default || S)(el, { types: 'chars' }); let synth; const scale = ['C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5'];
      s.chars.forEach((ch, i) => { ch.style.display = 'inline-block'; const hit = async () => { M.animate(ch, { y: [-26, 0], color: [C[i % 5], '#ffffff'] }, { type: 'spring', bounce: 0.6 }); if (synth) synth.triggerAttackRelease(scale[i % 7], '8n'); }; ch.onpointerenter = hit; ch.onclick = async () => { await T.start(); synth ||= new T.Synth({ volume: -12 }).toDestination(); hit(); }; });
      add(b, '<small>Tap the letters</small>'); every(off, 2600, () => M.animate(s.chars, { y: [0, -14, 0] }, { delay: M.stagger(0.05), duration: 0.5 })); off(() => synth?.dispose());
    } },
  { id: 'sketch-drop', name: 'Sketchbook physics', libs: ['matter-js', 'roughjs'], how: 'Matter.js moves the shapes, Rough.js draws them as if by hand. For playful loading screens and drawing games.',
    run(b, [M, R], off) {
      const m = M.default || M, w = W(b), h = H(b); const [c, x] = canvas(b); const rc = (R.default || R).canvas(c); const e = m.Engine.create(); m.Composite.add(e.world, [m.Bodies.rectangle(w / 2, h + 20, w, 40, { isStatic: true }), m.Bodies.rectangle(-20, h / 2, 40, h, { isStatic: true }), m.Bodies.rectangle(w + 20, h / 2, 40, h, { isStatic: true })]); const list = [];
      every(off, 500, () => { const q = m.Bodies.polygon(30 + Math.random() * (w - 60), -20, 3 + Math.floor(Math.random() * 4), 18 + Math.random() * 8, { restitution: 0.4 }); q.ink = C[list.length % 5]; q.seed = 1 + Math.floor(Math.random() * 999); list.push(q); m.Composite.add(e.world, q); if (list.length > 18) m.Composite.remove(e.world, list.shift()); });
      loop(off, () => { m.Engine.update(e, 1000 / 60); x.clearRect(0, 0, w, h); list.forEach((q) => rc.polygon(q.vertices.map((v) => [v.x, v.y]), { fill: q.ink, fillStyle: 'hachure', hachureGap: 5, stroke: '#fff', strokeWidth: 1.4, seed: q.seed })); });
    } },
  { id: 'neon-ink', name: 'Neon ink that drifts', libs: ['perfect-freehand', 'simplex-noise', 'culori'], how: 'Your finger draws a pressure stroke, noise lets it sway, Culori blends the colours. For signing a keepsake card.',
    run(b, [P, N, K], off) {
      const w = W(b), h = H(b); const [c, x] = canvas(b); c.style.touchAction = 'none'; const noise = N.createNoise2D(); const mix = K.interpolate(['#5EEAD4', '#8B7CFF', '#FF6B9D', '#FFB454'], 'oklab'); let cur = null;
      const strokes = [Array.from({ length: 60 }, (_, i) => [20 + (i / 59) * (w - 40), h / 2 + Math.sin(i / 6) * 45])];
      const at = (e) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      c.onpointerdown = (e) => { c.setPointerCapture(e.pointerId); cur = [at(e)]; strokes.push(cur); if (strokes.length > 8) strokes.shift(); }; c.onpointermove = (e) => cur?.push(at(e)); c.onpointerup = c.onpointercancel = () => (cur = null);
      loop(off, (t) => { x.clearRect(0, 0, w, h); strokes.forEach((s, k) => { const pts = s.map(([a, d], i) => [a + noise(i / 14 + k, t / 3) * 3, d + noise(k, i / 14 + t / 3) * 3]); const o = (P.getStroke || P.default)(pts, { size: 14, thinning: 0.65, smoothing: 0.6 }); if (!o.length) return; const col = K.formatHex(mix((k * 0.23 + t / 8) % 1)); x.fillStyle = col; x.shadowColor = col; x.shadowBlur = 16; x.beginPath(); o.forEach(([a, d], i) => (i ? x.lineTo(a, d) : x.moveTo(a, d))); x.fill(); }); });
      add(b, '<small class="x-hint">Draw on it</small>').style.pointerEvents = 'none';
    } }
];
