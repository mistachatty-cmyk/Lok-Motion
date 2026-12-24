/* Fourth batch of shelf examples. Same contract: run(box, module, off, lib). Original code, MIT, Lok Services. */
import { W, H, C, add, loop } from './examples.js';
import wave from './vgpu-wave.js';
const D = (m) => m.default || m;
const note = (b, t) => add(b, `<small class="x-hint">${t}</small>`);
const gpuCanvas = async (b) => { if (!navigator.gpu || !(await navigator.gpu.requestAdapter())) { note(b, 'Needs a browser and device with WebGPU.'); return null; } const [c] = [add(b, '<canvas></canvas>')]; c.width = W(b); c.height = H(b); c.style.cssText = 'width:100%;height:100%;display:block'; return c; };
const sky = () => { const c = document.createElement('canvas'); c.width = 640; c.height = 440; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 640, 440); C.forEach((col, i) => g.addColorStop(i / 4, col)); x.fillStyle = g; x.fillRect(0, 0, 640, 440); x.fillStyle = '#0A0B0E'; x.font = '900 110px system-ui'; x.textAlign = 'center'; x.fillText('LOK', 320, 260); x.strokeStyle = '#ffffffaa'; x.lineWidth = 3; for (let i = 0; i < 12; i++) { x.beginPath(); x.arc(320, 220, 30 + i * 30, 0, 7); x.stroke(); } return c; };

/* A lottie animation of our own: three turning petals. */
const petals = () => { const k = (a, z) => ({ a: 1, k: [{ t: 0, s: a, i: { x: [0.5], y: [1] }, o: { x: [0.5], y: [0] } }, { t: 45, s: z, i: { x: [0.5], y: [1] }, o: { x: [0.5], y: [0] } }, { t: 90, s: a }] }); const rgb = [[0.37, 0.92, 0.83, 1], [1, 0.42, 0.62, 1], [1, 0.71, 0.33, 1]]; return { v: '5.7.0', fr: 30, ip: 0, op: 90, w: 200, h: 200, layers: rgb.map((c, i) => ({ ty: 4, ind: i + 1, ip: 0, op: 90, st: 0, ks: { a: { a: 0, k: [0, 0] }, p: { a: 0, k: [100, 100] }, r: k([i * 120], [i * 120 + 180]), s: k([70, 70], [115, 115]), o: { a: 0, k: 85 } }, shapes: [{ ty: 'gr', it: [{ ty: 'el', p: { a: 0, k: [0, -38] }, s: { a: 0, k: [42, 74] } }, { ty: 'fl', c: { a: 0, k: c }, o: { a: 0, k: 100 } }, { ty: 'tr', p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } }] }] })) }; };

export const MORE3 = {
  'lottiefiles-dotlottie-web'(b, M, off) { M.DotLottie.setWasmUrl(new URL('../vendor/lottiefiles-dotlottie-web/dotlottie-player.wasm', import.meta.url).href); const c = add(b, '<canvas width="400" height="400" style="width:200px;height:200px"></canvas>'); const a = new M.DotLottie({ canvas: c, data: JSON.stringify(petals()), autoplay: true, loop: true }); off(() => a.destroy()); },
  curtainsjs(b, M, off) {
    const host = add(b, '<div class="x-fill"></div>'), plane = add(b, '<div style="width:82%;height:76%"></div>'); const pic = sky(); pic.setAttribute('data-sampler', 'planeTexture'); pic.style.display = 'none'; plane.append(pic);
    const cur = new M.Curtains({ container: host, pixelRatio: Math.min(2, devicePixelRatio), watchScroll: false });
    const p = new M.Plane(cur, plane, { widthSegments: 30, heightSegments: 20, uniforms: { time: { name: 'uTime', type: '1f', value: 0 } },
      vertexShader: 'precision mediump float; attribute vec3 aVertexPosition; attribute vec2 aTextureCoord; uniform mat4 uMVMatrix, uPMatrix, planeTextureMatrix; uniform float uTime; varying vec2 vUv; varying float vW; void main(){ vec3 p = aVertexPosition; vW = sin(p.x*5.0 + uTime) * cos(p.y*4.0 + uTime*0.7); p.z += vW*0.09; p.y += vW*0.035; gl_Position = uPMatrix*uMVMatrix*vec4(p,1.0); vUv = (planeTextureMatrix*vec4(aTextureCoord,0.0,1.0)).xy; }',
      fragmentShader: 'precision mediump float; uniform sampler2D planeTexture; varying vec2 vUv; varying float vW; void main(){ gl_FragColor = vec4(texture2D(planeTexture, vUv).rgb*(0.85+vW*0.25), 1.0); }' });
    p.onRender(() => p.uniforms.time.value += 0.05); off(() => cur.dispose());
  },
  async vgpu(b, M, off) {
    const c = await gpuCanvas(b); if (!c) return; const gpu = await M.init(); const to = M.surface(gpu, c, { dpr: [1, 2] });
    const fx = M.effect(gpu, wave, { set: { time: 0 } });
    loop(off, (t) => { fx.set({ time: t }); M.frame(gpu, (f) => f.pass(to, fx)); }); off(() => gpu.dispose());
  },
  async typegpu(b, M, off) {
    const c = await gpuCanvas(b); if (!c) return; const tgpu = D(M), d = M.d || (await import('../vendor/typegpu/index.js')).d; const root = await tgpu.init(); const format = navigator.gpu.getPreferredCanvasFormat(); const ctx = c.getContext('webgpu'); ctx.configure({ device: root.device, format, alphaMode: 'premultiplied' });
    const time = root.createUniform(d.f32);
    const vs = tgpu.vertexFn({ in: { i: d.builtin.vertexIndex }, out: { pos: d.builtin.position, uv: d.vec2f } })`{ var p = array<vec2f, 3>(vec2f(-1, -1), vec2f(3, -1), vec2f(-1, 3)); return Out(vec4f(p[in.i], 0, 1), p[in.i]); }`;
    const fs = tgpu.fragmentFn({ in: { uv: d.vec2f }, out: d.vec4f })`{ let r = length(in.uv); let w = 0.5 + 0.5 * sin(r * 14.0 - time * 3.0); return vec4f(mix(vec3f(0.07, 0.05, 0.19), vec3f(1.0, 0.42, 0.62), w * (1.2 - r * 0.6)), 1.0); }`.$uses({ time });
    const pipe = root.createRenderPipeline({ vertex: vs, fragment: fs, targets: { format } });
    loop(off, (t) => { time.write(t); pipe.withColorAttachment({ view: ctx, loadOp: 'clear', storeOp: 'store' }).draw(3); }); off(() => root.destroy());
  },
  'barba-core'(b) { add(b, '<iframe title="Two pages swapping without a reload" src="shelf/demos/barba-a.html" style="border:0;width:100%;height:100%"></iframe>'); },
};
