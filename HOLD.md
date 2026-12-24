# On hold

The rule (2026-12-24): copy in only what has a clear written permission. Everything else waits here, ready to add once the question is settled. This is not legal advice.

| Name | Licence as recorded | Why it waits | What would clear it |
|---|---|---|---|
| [React Bits](https://github.com/DavidHDev/react-bits) | MIT with Commons Clause | Commons Clause bars selling the components, and they are React source | Commons Clause: use inside our own products only, never sell or republish the components. |
| [Aceternity UI](https://ui.aceternity.com) | Free parts only; Pro is paid | Terms do not allow republishing | Written permission from the maker. |
| [21st.dev](https://21st.dev) | Differs per component | Check each component before copying | Check each component's own licence. |
| [LYGIA](https://github.com/patriciogonzalezvivo/lygia) | Prosperity / Patron | Prosperity / Patron licence: commercial use needs a paid licence. | Buy the patron licence, or use only parts with their own permissive note. |
| [tldraw](https://github.com/tldraw/tldraw) | Own licence | Licence needs a key in production | Get a licence key and agree their terms. |
| [p5.js](https://p5js.org) | LGPL-2.1 | Copyleft: use from CDN | LGPL: decide whether loading it unchanged from a CDN is enough for us. |
| [ScrollReveal](https://github.com/jlmakes/scrollreveal) | GPL-3.0 | Copyleft, or buy a licence | GPL: buy their commercial licence. |
| [Typed.js](https://github.com/mattboldt/typed.js) | GPL-3.0 | Copyleft | GPL-3.0 as recorded: recheck the current licence file. |
| [pathfinding](https://github.com/qiao/PathFinding.js) | MIT | It bundles the "heap" package, which declares a PSF licence only in an old-style field and ships no licence file with it. | Confirm heap's PSF note in its source repository and copy its text, or swap in a path finder without it. |
| [easystarjs](http://www.easystarjs.com) | MIT | It bundles the "heap" package, which declares a PSF licence only in an old-style field and ships no licence file with it. | Confirm heap's PSF note in its source repository and copy its text, or swap in a path finder without it. |
| [hydra-synth](https://github.com/hydra-synth/hydra-synth) | AGPL | AGPL would require publishing the source of apps that use it. | Do not use unless that app is open source. |
| [shepherd.js](https://shepherdjs.dev) | AGPL-3.0 | AGPL, or a paid commercial licence. | Buy a licence. driver.js covers the same job. |
| [intro.js](https://introjs.com) | AGPL-3.0 | AGPL, or a paid commercial licence. | Buy a licence. driver.js covers the same job. |
| [peaks.js](https://github.com/bbc/peaks.js) | LGPL-3.0 | Copyleft. | Decide our LGPL rule. wavesurfer.js covers the same job. |
| [apexcharts](https://apexcharts.com) | Own licence | Its licence is a custom file that depends on company size. | Read it and record that we qualify. |
| [elkjs](https://github.com/kieler/elkjs) | EPL-2.0 OR GPL-3.0-or-later | Neither choice is permissive. | Decide whether EPL is acceptable. |
| [@pmndrs/uikit](https://github.com/pmndrs/uikit) | See licence file | Licence not checked yet. | Read its licence file. |
| shader-park-core | Apache-2.0 on npm, MIT in package | The two licence notes disagree. | Author confirms which. |
| pristinejs | ISC on npm, MIT in file | The two notes disagree (both permissive). | Maintainer fixes one, or we accept either. |
| gl-transitions | MIT, per file | Each effect file can name its own licence. | Check each file header and copy the MIT ones. |

`python3 scripts/license-gate.py` checks every copied library and the code bundled inside it.

- mmenu-js: held by add-lib, licence is CC-BY-NC-4.0. Clears with a written permissive licence.
