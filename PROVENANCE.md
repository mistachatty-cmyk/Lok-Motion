# Provenance

Every component in Lok Motion is traceable. This file is the record.
Nothing enters the library without an entry here.

## Rule

> A component you cannot trace does not ship.

This is what makes the library sellable. Without it, you cannot prove to a client
or a buyer that the code is clean.

---

## Original components — 130

All 130 demos in `LIB` are **original code written for Lok Motion**. None are copied,
ported, or derived from another library's source. Licensed MIT.

| Engine | Count | Dependency | Redistributed? |
|---|---|---|---|
| CSS native | 67 | none | n/a |
| Canvas / WebGL | 20 | none (browser APIs) | n/a |
| Anime.js | 12 | `animejs@4` via jsDelivr CDN | **No** — loaded at runtime |
| GSAP | 10 | `gsap@3` via jsDelivr CDN | **No** — loaded at runtime |
| Motion | 9 | `motion@12` via jsDelivr CDN | **No** — loaded at runtime |
| Three.js | 7 | `three@0.160` via jsDelivr CDN | **No** — loaded at runtime |
| Matter.js | 5 | `matter-js@0.20` via jsDelivr CDN | **No** — loaded at runtime |

`lok-rotator.js` is original, zero-dependency, MIT.

The 43 engine-backed demos call public APIs of libraries the user's browser loads
directly from the vendor's CDN. That is the intended, documented use of those CDNs.
No engine source is vendored into this repository.

Effect *categories* (blur-in, glitch, shimmer, marquee, spotlight, etc.) are common
web-animation techniques implemented independently here. Category names are descriptive,
not derivative.

---

## Catalogued libraries — 11, 162 components

Indexed by **name and deep link only**. No source is included, mirrored, cached, or
rehosted. Clicking a catalog pill opens the vendor's own documentation page.

| Library | License status | Verified |
|---|---|---|
| Anime.js | MIT | [done] |
| Motion | MIT | [done] |
| Lenis | MIT | [done] |
| Three.js | MIT | [done] |
| shadcn/ui | MIT | [done] |
| Magic UI | MIT | [done] |
| Three.js | MIT | [done] |
| Matter.js | MIT | [done] |
| GSAP | Reported free under Webflow | Warning: **VERIFY** |
| React Bits | — | Warning: **VERIFY** |
| Kokonut UI | — | Warning: **VERIFY** |
| Aceternity UI | — | Warning: **VERIFY** |

### Open items

- **GSAP** — confirm current commercial terms in writing before any paid client deliverable.
- **React Bits / Kokonut UI / Aceternity UI** — read each repository's LICENSE file and record it here.
- Catalog component lists are a **snapshot**. Vendors add and rename components; re-check quarterly against each vendor's live index.

---

## Fonts

Archivo and JetBrains Mono, served by Google Fonts. Both are SIL Open Font License.

## Adding an entry

When a component joins `LIB`, add a row here recording: origin (original / adapted),
the engine it depends on, and — if adapted from anything — what was changed and the
upstream license. No exceptions.

---

## The Shelf: vendored libraries (added 2026-12-24)

56 third-party libraries are copied into `vendor/`, built from the npm package at the version shown (bundled and minified, not edited).
Each folder keeps its `LICENSE`, plus `THIRD_PARTY.txt` where other packages are bundled inside. They are **not** Lok code.
This replaces the earlier no-vendoring rule for permissively licensed libraries only. GPL, LGPL, custom and non-commercial licences stay linked.

| Library | Version | Licence |
|---|---|---|
| split-type | 0.3.4 | ISC |
| splitting | 1.1.0 | MIT |
| countup.js | 2.10.1 | MIT |
| rough-notation | 0.5.1 | MIT |
| motion | 15.0.3 | MIT |
| animejs | 5.1.0 | MIT |
| popmotion | 11.0.5 | MIT |
| flubber | 0.4.2 | MIT |
| @formkit/auto-animate | 0.11.0 | MIT |
| lenis | 1.3.32 | MIT |
| @barba/core | 2.10.3 | MIT |
| @paper-design/shaders | 0.0.84 | Apache-2.0 |
| ogl | 1.0.11 | Unlicense |
| vgpu | 0.7.1 | MIT |
| typegpu | 0.12.12 | MIT |
| regl | 2.1.1 | MIT |
| twgl.js | 7.0.6 | MIT |
| curtainsjs | 8.1.6 | MIT |
| postprocessing | 6.39.6 | Zlib |
| three | 0.188.0 | MIT |
| zdog | 1.1.3 | MIT |
| @google/model-viewer | 4.4.0 | Apache-2.0 |
| atropos | 2.0.2 | MIT |
| vanilla-tilt | 1.8.1 | MIT |
| roughjs | 4.6.6 | MIT |
| perfect-freehand | 1.2.3 | MIT |
| paper | 0.17.0 | MIT |
| two.js | v0.8.26 | MIT |
| konva | 10.14.0 | MIT |
| fabric | 7.4.0 | MIT |
| pixi.js | 8.24.0 | MIT |
| hanzi-writer | 3.7.3 | MIT |
| d3 | 7.9.2 | ISC |
| chart.js | 4.6.4 | MIT |
| @antv/g2 | 5.4.9 | MIT |
| embla-carousel | 8.6.0 | MIT |
| swiper | 14.5.0 | MIT |
| sortablejs | 1.15.7 | MIT |
| nouislider | 15.8.1 | MIT |
| @floating-ui/dom | 1.8.1 | MIT |
| canvas-confetti | 1.9.4 | ISC |
| matter-js | 0.20.0 | MIT |
| @tsparticles/engine | 4.6.0 | MIT |
| simplex-noise | 4.0.3 | MIT |
| tone | 15.1.22 | MIT |
| howler | 2.2.4 | MIT |
| wavesurfer.js | 8.1.6 | BSD-3-Clause |
| html-to-image | 2.3.3 | MIT |
| qr-code-styling | 1.9.2 | MIT |
| @lottiefiles/dotlottie-web | 0.85.0 | MIT |
| @rive-app/canvas | 2.61.0 | MIT |
| @theatre/core | 0.7.2 | Apache-2.0 |
| @mediapipe/tasks-vision | 1.5.0 | Apache-2.0 |
| workbox-window | 7.4.1 | MIT |
| culori | 4.0.2 | MIT |
| chroma-js | 3.3.0 | (BSD-3-Clause AND Apache-2.0) |

### Linked only (19)

| Library | Licence | Why |
|---|---|---|
| [GSAP](https://gsap.com) | GSAP standard no-charge licence | Free to use, but not an open licence: loaded from its CDN, not copied here |
| [React Bits](https://github.com/DavidHDev/react-bits) | MIT with Commons Clause | Commons Clause bars selling the components, and they are React source |
| [Magic UI](https://magicui.design) | Open source, confirm in repo | React source, not yet pulled |
| [Aceternity UI](https://ui.aceternity.com) | Free parts only; Pro is paid | Terms do not allow republishing |
| [Motion Primitives](https://motion-primitives.com) | Open source, confirm in repo | React source, not yet pulled |
| [Cult UI](https://www.cult-ui.com) | Open source, confirm in repo | React source, not yet pulled |
| [Animata](https://animata.design) | Open source, confirm in repo | React source, not yet pulled |
| [Kibo UI](https://www.kibo-ui.com) | MIT | React source, not yet pulled |
| [21st.dev](https://21st.dev) | Differs per component | Check each component before copying |
| [react-three-fiber and drei](https://github.com/pmndrs/react-three-fiber) | MIT | Needs React |
| [Radix primitives](https://github.com/radix-ui/primitives) | MIT | Needs React |
| [Excalidraw](https://github.com/excalidraw/excalidraw) | MIT | A whole React app |
| [Motion Canvas](https://github.com/motion-canvas/motion-canvas) | MIT | A build tool, not a page script |
| [WebGL Fluid Simulation](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation) | MIT | GitHub only, not yet pulled |
| [LYGIA](https://github.com/patriciogonzalezvivo/lygia) | Prosperity / Patron | Licence limits reuse |
| [tldraw](https://github.com/tldraw/tldraw) | Own licence | Licence needs a key in production |
| [p5.js](https://p5js.org) | LGPL-2.1 | Copyleft: use from CDN |
| [ScrollReveal](https://github.com/jlmakes/scrollreveal) | GPL-3.0 | Copyleft, or buy a licence |
| [Typed.js](https://github.com/mattboldt/typed.js) | GPL-3.0 | Copyleft |
