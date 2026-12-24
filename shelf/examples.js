/* Lok Motion shelf examples. One record per library id in registry.json.
 * run(box, L, off): box is the empty stage, L the vendored module, off(fn) registers teardown.
 * Original code, MIT, Lok Services. */
export const W = (b) => b.clientWidth || 320, H = (b) => b.clientHeight || 220;
const DPR = Math.min(2, window.devicePixelRatio || 1);
export const C = ['#5EEAD4', '#FF6B9D', '#FFB454', '#8B7CFF', '#54C7FF'];
const word = 'LOK MOTION';
export const add = (b, html) => { b.insertAdjacentHTML('beforeend', html); return b.lastElementChild; };
export const canvas = (b) => { const c = document.createElement('canvas'); c.width = W(b) * DPR; c.height = H(b) * DPR; c.style.cssText = 'width:100%;height:100%;display:block'; b.append(c); const x = c.getContext('2d'); x.scale(DPR, DPR); return [c, x]; };
export const loop = (off, fn) => { let id; const f = (t) => { fn(t / 1000); id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); off(() => cancelAnimationFrame(id)); };
export const every = (off, ms, fn) => { fn(); const id = setInterval(fn, ms); off(() => clearInterval(id)); };
export const big = (b, text = word) => add(b, `<div class="x-word">${text}</div>`);
const letters = (b) => add(b, `<div class="x-word">${[...word].map((c) => `<i>${c === ' ' ? '&nbsp;' : c}</i>`).join('')}</div>`);

export const EXAMPLES = {
  motion(b, M, off) { const el = letters(b); const a = M.animate(el.children, { y: [34, 0], opacity: [0, 1], rotate: [-18, 0] }, { delay: M.stagger(0.06), type: 'spring', bounce: 0.55, duration: 1.1, repeat: Infinity, repeatType: 'reverse', repeatDelay: 1.2 }); off(() => a.stop()); },
  animejs(b, A, off) { const g = add(b, `<div class="x-grid">${'<i></i>'.repeat(63)}</div>`); const a = A.animate(g.children, { scale: [0.2, 1], rotate: [0, 90], backgroundColor: ['#8B7CFF', '#5EEAD4'], delay: A.stagger(70, { grid: [9, 7], from: 'center' }), loop: true, alternate: true, ease: 'inOutQuad', duration: 700 }); off(() => a.pause()); },
  popmotion(b, P, off) { const d = add(b, '<div class="x-orb"></div>'); const a = P.animate({ from: -110, to: 110, type: 'spring', stiffness: 90, damping: 9, repeat: Infinity, repeatType: 'mirror', onUpdate: (v) => (d.style.transform = `translateX(${v}px)`) }); off(() => a.stop()); },
  flubber(b, F, off) {
    F = F.default || F;
    const star = 'M100 15 122 75 188 78 136 118 155 182 100 145 45 182 64 118 12 78 78 75Z', round = 'M100 20a80 80 0 1 1-1 0Z';
    add(b, '<svg viewBox="0 0 200 200" width="190" height="190"><defs><linearGradient id="fg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#5EEAD4"/><stop offset="1" stop-color="#8B7CFF"/></linearGradient></defs><path fill="url(#fg)"/></svg>');
    const p = b.querySelector('path'), i = F.interpolate(star, round, { maxSegmentLength: 4 }); loop(off, (t) => p.setAttribute('d', i((Math.sin(t * 2) + 1) / 2)));
  },
  'formkit-auto-animate'(b, A, off) { const ul = add(b, `<ul class="x-list">${['Survivor 616', 'Queens N Kings', 'Pong Fall', 'Lok Lingu'].map((n) => `<li>${n}</li>`).join('')}</ul>`); (A.default || A.autoAnimate)(ul); every(off, 1400, () => ul.prepend(ul.lastElementChild)); },
  lenis(b, L, off) { const w = add(b, `<div class="x-scroll"><div>${Array.from({ length: 14 }, (_, i) => `<p style="--c:${C[i % 5]}">Scroll panel ${i + 1}</p>`).join('')}</div></div>`); const Lenis = L.default; const s = new Lenis({ wrapper: w, content: w.firstElementChild, lerp: 0.08 }); let dir = 1; loop(off, (t) => s.raf(t * 1000)); every(off, 2600, () => { s.scrollTo(dir > 0 ? 9999 : 0, { duration: 2.2 }); dir = -dir; }); off(() => s.destroy()); },
  'split-type'(b, S, off) { const el = big(b, 'Type that lands'); const s = new (S.default)(el, { types: 'chars' }); const a = s.chars.map((c, i) => c.animate([{ transform: 'translateY(-30px) rotateX(90deg)', opacity: 0 }, { transform: 'none', opacity: 1, offset: 0.25 }, { opacity: 1, offset: 0.9 }, { opacity: 0 }], { duration: 3600, delay: i * 60, iterations: Infinity, fill: 'both' })); off(() => a.forEach((x) => x.cancel())); },
  splitting(b, S) { const el = big(b); (S.default)({ target: el, by: 'chars' }); el.classList.add('x-wave'); },
  'countup.js'(b, U, off) { const el = big(b, '0'); const C_ = U.CountUp || U.default; every(off, 3200, () => { const c = new C_(el, 100000 + Math.round(Math.random() * 900000), { duration: 2.4 }); c.start(); }); },
  'rough-notation'(b, R, off) { add(b, '<p class="x-note">Mark the <span>good part</span> and<br>circle <em>what matters</em>.</p>'); const g = R.annotationGroup([R.annotate(b.querySelector('span'), { type: 'highlight', color: '#2b5b55', iterations: 2 }), R.annotate(b.querySelector('em'), { type: 'circle', color: '#FF6B9D', strokeWidth: 3, padding: 9 })]); every(off, 3800, () => { g.hide(); setTimeout(() => g.show(), 250); }); off(() => g.hide()); },

  'paper-design-shaders'(b, S, off) {
    const host = add(b, '<div class="x-fill"></div>');
    const m = new S.ShaderMount(host, S.meshGradientFragmentShader, { u_colors: ['#0b1030', '#5EEAD4', '#8B7CFF', '#FF6B9D'].map((h) => S.getShaderColorFromString(h)), u_colorsCount: 4, u_distortion: 0.85, u_swirl: 0.6, u_grainMixer: 0, u_grainOverlay: 0.08, u_fit: 0, u_scale: 1, u_rotation: 0, u_offsetX: 0, u_offsetY: 0, u_originX: 0.5, u_originY: 0.5, u_worldWidth: 0, u_worldHeight: 0 }, undefined, 0.6);
    off(() => m.dispose()); big(b);
  },
  ogl(b, O, off) {
    const r = new O.Renderer({ dpr: DPR, width: W(b), height: H(b) }), gl = r.gl; b.append(gl.canvas);
    const p = new O.Program(gl, { vertex: 'attribute vec2 position;attribute vec2 uv;varying vec2 v;void main(){v=uv;gl_Position=vec4(position,0,1);}', fragment: 'precision highp float;uniform float t;varying vec2 v;void main(){vec2 p=(v-.5)*3.;for(int i=1;i<5;i++){float f=float(i);p.x+=.6/f*sin(f*p.y+t);p.y+=.6/f*cos(f*p.x+t*.8);}float k=.5+.5*sin(p.x+p.y);float j=.5+.5*cos(p.x*1.3-p.y);vec3 c=mix(vec3(.03,.05,.14),vec3(.28,.22,.62),k);c=mix(c,vec3(.37,.92,.83),j*j*j*.75);gl_FragColor=vec4(c,1);}', uniforms: { t: { value: 0 } } });
    const mesh = new O.Mesh(gl, { geometry: new O.Triangle(gl), program: p }); loop(off, (t) => { p.uniforms.t.value = t; r.render({ scene: mesh }); }); off(() => gl.getExtension('WEBGL_lose_context')?.loseContext());
  },
  'twgl.js'(b, T, off) {
    const [w, h] = [W(b), H(b)]; const c = document.createElement('canvas'); c.width = w; c.height = h; b.append(c); const gl = c.getContext('webgl');
    const pi = T.createProgramInfo(gl, ['attribute vec4 position;void main(){gl_Position=position;}', 'precision mediump float;uniform float t;uniform vec2 r;void main(){vec2 p=(gl_FragCoord.xy*2.-r)/r.y;float d=length(p);float a=atan(p.y,p.x);float g=.02/abs(sin(d*10.-t*3.+sin(a*5.+t))*.18);gl_FragColor=vec4(g*vec3(.37,.92,.83)+g*g*.3*vec3(1,.4,.6),1);}']);
    const buf = T.createBufferInfoFromArrays(gl, { position: [-1, -1, 0, 1, -1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1, 1, 0] });
    loop(off, (t) => { gl.useProgram(pi.program); T.setBuffersAndAttributes(gl, pi, buf); T.setUniforms(pi, { t, r: [w, h] }); T.drawBufferInfo(gl, buf); }); off(() => gl.getExtension('WEBGL_lose_context')?.loseContext());
  },
  regl(b, R, off) {
    const c = document.createElement('canvas'); c.width = W(b) * DPR; c.height = H(b) * DPR; c.style.cssText = 'width:100%;height:100%'; b.append(c); const regl = (R.default)({ canvas: c });
    const N = 1400, seed = Array.from({ length: N }, (_, i) => [Math.random(), Math.random(), i / N]);
    const draw = regl({ vert: 'precision mediump float;attribute vec3 s;uniform float t;varying float k;void main(){float a=s.x*6.283+t*(.1+.4*(1.-s.y));float r=.15+s.y*.8;k=s.y;gl_Position=vec4(cos(a+r*5.)*r,sin(a+r*5.)*r*.6,0,1);gl_PointSize=2.+3.*s.z;}', frag: 'precision mediump float;varying float k;void main(){float d=1.-length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(mix(vec3(1,.8,.5),vec3(.4,.5,1),k)*d,d);}', attributes: { s: seed }, uniforms: { t: regl.prop('t') }, count: N, primitive: 'points', blend: { enable: true, func: { src: 'src alpha', dst: 'one' } }, depth: { enable: false } });
    loop(off, (t) => { regl.poll(); regl.clear({ color: [0.02, 0.02, 0.05, 1] }); draw({ t }); }); off(() => regl.destroy());
  },

  three(b, T, off) {
    const r = new T.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(DPR); r.setSize(W(b), H(b)); r.toneMapping = T.ACESFilmicToneMapping; b.append(r.domElement);
    const s = new T.Scene(), cam = new T.PerspectiveCamera(40, W(b) / H(b), 0.1, 100); cam.position.z = 5.2;
    const knot = new T.Mesh(new T.TorusKnotGeometry(1, 0.34, 220, 32), new T.MeshPhysicalMaterial({ color: '#7b82d6', emissive: '#14123a', metalness: 0.45, roughness: 0.24, clearcoat: 1, iridescence: 1 })); s.add(knot);
    [[0x5eead4, 3, 2, 3], [0xff6b9d, -3, 0, 2], [0x8b7cff, 0, -3, 1]].forEach(([c, x, y, z]) => { const l = new T.PointLight(c, 40); l.position.set(x, y, z); s.add(l); }); const key = new T.DirectionalLight(0xffffff, 3.2); key.position.set(-2, 3, 4); s.add(key, new T.HemisphereLight(0xbfd8ff, 0x201040, 1.6));
    loop(off, (t) => { knot.rotation.set(t * 0.3, t * 0.5, 0); r.render(s, cam); }); off(() => { r.dispose(); r.forceContextLoss(); });
  },
  zdog(b, Z, off) {
    Z = Z.default || Z;
    const [c] = canvas(b); c.getContext('2d').setTransform(1, 0, 0, 1, 0, 0);
    const ill = new Z.Illustration({ element: c, zoom: 1.7 * DPR, rotate: { x: -0.35 } });
    for (let i = 0; i < 8; i++) new Z.Ellipse({ addTo: new Z.Anchor({ addTo: ill, rotate: { y: (i / 8) * Math.PI * 2 } }), width: 26, height: 40, translate: { z: 22 }, rotate: { x: 1.1 }, stroke: 9, fill: true, color: i % 2 ? '#FF6B9D' : '#ff8fb5' });
    new Z.Shape({ addTo: ill, stroke: 26, color: '#FFB454', translate: { y: -6 } }); new Z.Shape({ addTo: ill, path: [{ y: 8 }, { y: 52 }], stroke: 6, color: '#3fb56c' });
    loop(off, (t) => { ill.rotate.y = t * 0.8; ill.updateRenderGraph(); });
  },
  'vanilla-tilt'(b, V) { const c = add(b, '<div class="x-card"><b>LOK</b><span>Move over me</span></div>'); (V.default).init(c, { max: 22, glare: true, 'max-glare': 0.45, speed: 500, gyroscope: true }); },
  atropos(b, A, off) { add(b, '<div class="atropos x-atro"><div class="atropos-scale"><div class="atropos-rotate"><div class="atropos-inner x-card"><b data-atropos-offset="6">LOK</b><span data-atropos-offset="-3">Layered depth</span></div></div></div></div>'); const a = (A.default)({ el: b.querySelector('.atropos'), activeOffset: 30, shadow: false }); off(() => a.destroy()); },

  roughjs(b, R) { const [c, x] = canvas(b); const r = (R.default).canvas(c); x.translate(W(b) / 2 - 130, H(b) / 2 - 80); r.rectangle(20, 70, 90, 80, { fill: '#8B7CFF', fillStyle: 'hachure', stroke: '#e9ebf1', roughness: 1.8 }); r.polygon([[10, 72], [65, 20], [120, 72]], { fill: '#FF6B9D', fillStyle: 'solid', stroke: '#e9ebf1' }); r.circle(200, 55, 62, { fill: '#FFB454', fillStyle: 'cross-hatch', stroke: '#FFB454' }); r.curve([[0, 155], [70, 148], [140, 160], [260, 150]], { stroke: '#5EEAD4', strokeWidth: 3 }); },
  'perfect-freehand'(b, F, off) {
    const [c, x] = canvas(b); let pts = [], live = false;
    const draw = (p) => { const o = F.getStroke(p, { size: 18, thinning: 0.65, smoothing: 0.5, streamline: 0.5 }); x.beginPath(); o.forEach(([a, d], i) => (i ? x.lineTo(a, d) : x.moveTo(a, d))); x.fill(); };
    const paint = (p, col) => { x.fillStyle = col; x.shadowColor = col; x.shadowBlur = 14; draw(p); };
    const wave = (k) => Array.from({ length: k }, (_, i) => [20 + (i / 80) * (W(b) - 40), H(b) / 2 + Math.sin(i / 7) * 45, 0.2 + 0.8 * Math.abs(Math.sin(i / 17))]);
    loop(off, (t) => { if (live || pts.length) return; x.clearRect(0, 0, W(b), H(b)); paint(wave(Math.floor((t * 30) % 100) + 2), C[0]); });
    const at = (e) => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, e.pressure || 0.5]; };
    c.style.touchAction = 'none'; c.onpointerdown = (e) => { live = true; c.setPointerCapture(e.pointerId); pts = [at(e)]; x.clearRect(0, 0, W(b), H(b)); }; c.onpointermove = (e) => { if (!live) return; pts.push(at(e)); x.clearRect(0, 0, W(b), H(b)); paint(pts, C[1]); }; c.onpointerup = () => (live = false);
  },
  paper(b, P, off) {
    const c = document.createElement('canvas'); c.style.cssText = 'width:100%;height:100%'; c.width = W(b); c.height = H(b); b.append(c); const s = new (P.PaperScope || P.default.PaperScope)(); s.setup(c);
    const blobs = [0, 1, 2].map((k) => { const p = new s.Path.RegularPolygon(s.view.center, 9, 80 - k * 18); p.fillColor = C[[3, 1, 2][k]]; p.opacity = 0.85; p.base = p.segments.map((g) => g.point.clone()); return p; });
    s.view.onFrame = (e) => blobs.forEach((p, k) => { p.segments.forEach((g, i) => { const d = p.base[i].subtract(s.view.center); g.point = s.view.center.add(d.multiply(1 + Math.sin(e.time * 2 + i * 1.7 + k) * 0.18)); }); p.smooth(); p.rotate(k % 2 ? 0 : 0.01); }); off(() => s.project.remove());
  },
  'two.js'(b, T, off) { const two = new (T.default)({ width: W(b), height: H(b) }).appendTo(b); const g = Array.from({ length: 14 }, (_, i) => { const r = two.makePolygon(W(b) / 2, H(b) / 2, 104 - i * 7, 6); r.noFill(); r.stroke = C[i % 5]; r.linewidth = 2.5; return r; }); two.bind('update', (f) => g.forEach((r, i) => (r.rotation = Math.sin(f / 90 + i * 0.22) * 1.4))); two.play(); off(() => two.pause()); },
  konva(b, K, off) { const Kv = K.default; const st = new Kv.Stage({ container: add(b, '<div class="x-fill"></div>'), width: W(b), height: H(b) }); const l = new Kv.Layer(); st.add(l); for (let i = 0; i < 6; i++) l.add(new Kv.Star({ x: 40 + Math.random() * (W(b) - 80), y: 40 + Math.random() * (H(b) - 80), numPoints: 6, innerRadius: 14, outerRadius: 30, fill: C[i % 5], shadowColor: C[i % 5], shadowBlur: 18, draggable: true, rotation: i * 20 })); add(b, '<small class="x-hint">Drag the shapes</small>'); off(() => st.destroy()); },
  fabric(b, F, off) { const el = document.createElement('canvas'); b.append(el); const cv = new F.Canvas(el, { width: W(b), height: H(b) }); const o = { originX: 'left', originY: 'top' }; cv.add(new F.Textbox('Edit me', { ...o, left: 30, top: 40, width: 200, fill: '#E9EBF1', fontSize: 38, fontWeight: 900 }), new F.Circle({ ...o, left: 60, top: 110, radius: 34, fill: '#FF6B9D' }), new F.Rect({ ...o, left: 170, top: 100, width: 80, height: 60, rx: 12, ry: 12, fill: '#8B7CFF', angle: 8 })); cv.setActiveObject(cv.item(1)); cv.renderAll(); off(() => cv.dispose()); },
  async 'pixi.js'(b, P, off) {
    const app = new P.Application(); await app.init({ width: W(b), height: H(b), background: '#070914', antialias: true, resolution: DPR, autoDensity: true }); b.append(app.canvas);
    const dot = new P.Graphics().circle(0, 0, 16).fill({ color: 0xffffff, alpha: 0.04 }).circle(0, 0, 7).fill({ color: 0xffffff, alpha: 0.14 }).circle(0, 0, 3).fill(0xffffff); const tex = app.renderer.generateTexture(dot);
    const n = Array.from({ length: 260 }, (_, i) => { const s = new P.Sprite(tex); s.anchor.set(0.5); s.tint = C[i % 5]; s.blendMode = 'add'; s.k = [Math.random() * 6.28, Math.random(), Math.random()]; app.stage.addChild(s); return s; });
    let t = 0; app.ticker.add((k) => { t += k.deltaMS / 1000; n.forEach((s) => { const [a, r, z] = s.k; s.x = W(b) / 2 + Math.cos(a + t * (0.2 + z * 0.5)) * r * W(b) * 0.5; s.y = H(b) / 2 + Math.sin(a * 2 + t * (0.3 + z * 0.4)) * r * H(b) * 0.45; s.scale.set(0.3 + z); }); }); off(() => app.destroy(true));
  },
  'hanzi-writer'(b, H_, off) { const d = add(b, '<div></div>'); const w = (H_.default).create(d, '永', { width: 190, height: 190, padding: 8, strokeColor: '#5EEAD4', outlineColor: '#2a3142', onLoadCharDataError: () => (d.textContent = 'Character data did not load.'), charDataLoader: (ch, done, fail) => fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${ch}.json`).then((r) => r.json()).then(done, fail) }); w.loopCharacterAnimation(); off(() => w.pauseAnimation()); },

  d3(b, d, off) {
    const w = W(b), h = H(b); const svg = d.select(b).append('svg').attr('width', w).attr('height', h); const g = svg.append('defs').append('linearGradient').attr('id', 'dg').attr('x1', 0).attr('x2', 0).attr('y1', 0).attr('y2', 1); g.append('stop').attr('stop-color', '#5EEAD4').attr('stop-opacity', 0.9); g.append('stop').attr('offset', 1).attr('stop-color', '#8B7CFF').attr('stop-opacity', 0.05);
    const path = svg.append('path').attr('fill', 'url(#dg)').attr('stroke', '#5EEAD4').attr('stroke-width', 2.5);
    every(off, 1800, () => { const v = d.range(12).map(() => 20 + Math.random() * 80); path.transition().duration(1100).attr('d', d.area().curve(d.curveCatmullRom).x((_, i) => (i / 11) * w).y0(h).y1((y) => h - (y / 110) * h)(v)); });
  },
  'chart.js'(b, C_, off) { const c = document.createElement('canvas'); add(b, '<div class="x-fill x-pad"></div>').append(c); const Chart = C_.Chart; Chart.register(...C_.registerables); const ch = new Chart(c, { type: 'doughnut', data: { labels: ['Play', 'Make', 'Watch', 'Shop'], datasets: [{ data: [42, 28, 18, 12], backgroundColor: C.slice(0, 4), borderWidth: 0, hoverOffset: 14 }] }, options: { maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'right', labels: { color: '#c9cede' } } } } }); off(() => ch.destroy()); },
  'antv-g2'(b, G, off) { const d = add(b, '<div class="x-fill"></div>'); const ch = new G.Chart({ container: d, width: W(b), height: H(b), theme: 'classicDark' }); ch.interval().data(['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((k, i) => ({ k, v: [30, 52, 41, 68, 84][i] }))).encode('x', 'k').encode('y', 'v').encode('color', 'k').style('radius', 8).legend(false); ch.render(); off(() => ch.destroy()); },

  'embla-carousel'(b, E, off) { const root = add(b, `<div class="x-embla"><div>${C.map((c, i) => `<figure style="--c:${c}">0${i + 1}</figure>`).join('')}</div></div>`); const e = (E.default)(root, { loop: true, align: 'center' }); every(off, 2200, () => e.scrollNext()); off(() => e.destroy()); },
  swiper(b, S, off) { add(b, `<div class="swiper x-sw"><div class="swiper-wrapper">${C.map((c, i) => `<div class="swiper-slide x-card" style="--c:${c}"><b>0${i + 1}</b></div>`).join('')}</div></div>`); const Sw = S.default; const s = new Sw(b.querySelector('.swiper'), { modules: [S.Autoplay], loop: true, spaceBetween: 16, grabCursor: true, autoplay: { delay: 1600 } }); off(() => s.destroy()); },
  sortablejs(b, S) { const ul = add(b, `<ul class="x-list">${['Drag', 'these', 'into', 'order'].map((n) => `<li>${n}</li>`).join('')}</ul>`); (S.default).create(ul, { animation: 220 }); },
  nouislider(b, N) { const out = big(b, '50'); const d = add(b, '<div class="x-range"></div>'); (N.default || N).create(d, { start: 50, connect: [true, false], range: { min: 0, max: 100 } }); d.noUiSlider.on('update', ([v]) => { out.textContent = Math.round(v); out.style.filter = `hue-rotate(${v * 3}deg)`; }); },
  'floating-ui-dom'(b, F, off) { const btn = add(b, '<button class="x-btn">Anchor</button>'), tip = add(b, '<div class="x-tip">I stay attached</div>'); b.style.position = 'relative'; loop(off, (t) => { btn.style.transform = `translate(${Math.sin(t) * 90}px,${Math.cos(t * 1.4) * 40}px)`; F.computePosition(btn, tip, { placement: 'top', middleware: [F.offset(10), F.flip(), F.shift({ padding: 6 })] }).then((p) => Object.assign(tip.style, { left: p.x + 'px', top: p.y + 'px' })); }); },

  'canvas-confetti'(b, K, off) { const [c] = canvas(b); const fire = (K.default).create(c, { resize: true }); every(off, 1500, () => fire({ particleCount: 90, spread: 75, origin: { y: 0.75 }, colors: C, shapes: ['square', 'circle'] })); off(() => fire.reset()); },
  'matter-js'(b, M, off) {
    const m = M.default, w = W(b), h = H(b); const e = m.Engine.create(); const [c, x] = canvas(b);
    m.Composite.add(e.world, [m.Bodies.rectangle(w / 2, h + 20, w, 40, { isStatic: true }), m.Bodies.rectangle(-20, h / 2, 40, h, { isStatic: true }), m.Bodies.rectangle(w + 20, h / 2, 40, h, { isStatic: true })]);
    const drop = () => { const bs = m.Composite.allBodies(e.world).filter((q) => !q.isStatic); if (bs.length > 34) m.Composite.remove(e.world, bs[0]); const q = m.Bodies.polygon(20 + Math.random() * (w - 40), -20, 3 + Math.floor(Math.random() * 5), 12 + Math.random() * 12, { restitution: 0.6 }); q.col = C[Math.floor(Math.random() * 5)]; m.Composite.add(e.world, q); };
    every(off, 260, drop); loop(off, () => { m.Engine.update(e, 1000 / 60); x.clearRect(0, 0, w, h); m.Composite.allBodies(e.world).forEach((q) => { if (q.isStatic) return; x.beginPath(); q.vertices.forEach((v, i) => (i ? x.lineTo(v.x, v.y) : x.moveTo(v.x, v.y))); x.closePath(); x.fillStyle = q.col; x.shadowColor = q.col; x.shadowBlur = 10; x.fill(); }); });
  },
  'simplex-noise'(b, S, off) { const [, x] = canvas(b); const n = S.createNoise3D(); const w = W(b), h = H(b); loop(off, (t) => { x.fillStyle = 'rgba(7,9,20,.28)'; x.fillRect(0, 0, w, h); for (let j = 0; j < 14; j++) { x.beginPath(); for (let i = 0; i <= w; i += 8) { const y = 20 + (j * (h - 40)) / 13 + n(i / 150, j / 6, t * 0.25) * 30; i ? x.lineTo(i, y) : x.moveTo(i, y); } x.strokeStyle = `hsl(${170 + j * 11} 85% 65% / .85)`; x.lineWidth = 1.6; x.stroke(); } }); },

  tone(b, T, off) {
    const bt = add(b, '<div class="x-pads">' + ['C4', 'E4', 'G4', 'B4', 'D5', 'G5'].map((n, i) => `<button style="--c:${C[i % 5]}" data-n="${n}">${n}</button>`).join('') + '</div>'); let synth;
    bt.onclick = async (e) => { const n = e.target.dataset.n; if (!n) return; await T.start(); synth ||= new T.PolySynth(T.Synth, { envelope: { attack: 0.01, release: 0.8 }, volume: -10 }).toDestination(); synth.triggerAttackRelease(n, '8n'); e.target.animate([{ transform: 'scale(.9)', filter: 'brightness(2)' }, { transform: 'none' }], 350); }; off(() => synth?.dispose());
  },
  'wavesurfer.js'(b, S, off) { const d = add(b, '<div class="x-fill x-pad"></div>'); const peaks = [Array.from({ length: 400 }, (_, i) => Math.sin(i / 3) * Math.sin(i / 37) * (0.35 + 0.65 * Math.random()))]; const ws = (S.default).create({ container: d, height: 120, waveColor: '#3b4363', progressColor: '#5EEAD4', barWidth: 3, barGap: 2, barRadius: 3, peaks, duration: 40 }); let p = 0; every(off, 60, () => { p = (p + 0.004) % 1; ws.seekTo(p); }); off(() => ws.destroy()); },

  'qr-code-styling'(b, Q) { const d = add(b, '<div class="x-qr"></div>'); new (Q.default)({ width: 180, height: 180, data: 'https://gsix.online', margin: 8, dotsOptions: { type: 'rounded', gradient: { type: 'linear', rotation: 0.8, colorStops: [{ offset: 0, color: '#1b1448' }, { offset: 1, color: '#0f766e' }] } }, cornersSquareOptions: { type: 'extra-rounded', color: '#1b1448' }, backgroundOptions: { color: '#ffffff' } }).append(d); },
  'html-to-image'(b, H2) { const card = add(b, '<div class="x-card"><b>LOK</b><span>Card to picture</span></div>'), bt = add(b, '<button class="x-btn">Make picture</button>'); bt.onclick = async () => { const url = await H2.toPng(card, { pixelRatio: 2 }); b.querySelector('img')?.remove(); add(b, `<img class="x-shot" alt="Picture of the card" src="${url}">`); }; },

  culori(b, K) { const mix = K.interpolate(['#0b1030', '#8B7CFF', '#FF6B9D', '#FFB454', '#5EEAD4'], 'oklab'); add(b, `<div class="x-ramp">${Array.from({ length: 24 }, (_, i) => `<i style="background:${K.formatHex(mix(i / 23))}"></i>`).join('')}</div>`); },
  'chroma-js'(b, K) { const ch = K.default; const rows = [['#5EEAD4'], ['#FF6B9D'], ['#FFB454'], ['#8B7CFF']].map(([c]) => ch.scale([ch(c).darken(3), c, '#ffffff']).mode('lch').colors(9)); add(b, `<div class="x-sw-grid">${rows.flat().map((h) => `<i style="background:${h}" title="${h}"></i>`).join('')}</div>`); },
  'theatre-core'(b, T, off) {
    T = T.default || T;
    const d = add(b, '<div class="x-orb"></div>'); const kf = (vals) => ({ type: 'BasicKeyframedTrack', __debugName: '', keyframes: vals.map(([p, v], i) => ({ id: 'k' + p + v + i, position: p, value: v, connectedRight: true, handles: [0.5, 1, 0.5, 0], type: 'bezier' })) });
    const state = { sheetsById: { S: { staticOverrides: { byObject: {} }, sequence: { length: 3, subUnitsPerUnit: 30, type: 'PositionalSequence', tracksByObject: { Orb: { trackData: { tx: kf([[0, -100], [1.5, 100], [3, -100]]), ty: kf([[0, 30], [0.75, -45], [1.5, 30], [2.25, -45], [3, 30]]) }, trackIdByPropPath: { '["x"]': 'tx', '["y"]': 'ty' } } } } } }, definitionVersion: '0.4.0', revisionHistory: ['lok'] };
    const sheet = T.getProject('Lok shelf', { state }).sheet('S'); const obj = sheet.object('Orb', { x: 0, y: 0 }); off(obj.onValuesChange((v) => (d.style.transform = `translate(${v.x}px,${v.y}px)`))); T.getProject('Lok shelf').ready.then(() => sheet.sequence.play({ iterationCount: Infinity })); off(() => sheet.sequence.pause());
  },
};
