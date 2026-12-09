# Gingerbread Village — plot assignment

You are ONE of several autonomous agents building a "Gingerbread Village" single-page web
artwork in parallel. Each agent builds one independent plot (one module file); a supervisor
assembles the plots into one scene. Nobody coordinates with you. Follow this contract exactly.

## Project
- Directory: /tmp/guildmas-gingerbread
- You write EXACTLY ONE file: /tmp/guildmas-gingerbread/modules/<YOURID>.js
- Do NOT create, edit or delete any other file (no index.html, no css file, no package.json,
  no README, no notes). Do NOT run git. Do NOT start a server. Do NOT open a browser.
- After the file is written, stop immediately and reply with one short sentence.

## Hard constraints
- Zero external resources: no CDN, no <link>, no @import, no remote fonts, no remote images,
  no fetch/XHR. Everything is inline CSS, inline SVG, or canvas. data: URIs are allowed and
  encouraged for gradients/noise/grain.
- Classic script only (no ES modules, no import/export, no top-level await). Wrap in
  `(function(){ ... })();`.
- Must work when opened from file:// with no build step. Target: current Chrome.
- Do not touch document.body or document.documentElement. Do not create globals other than the
  single VILLAGE.register(...) call. Attach event listeners only to your own element/subtree.
- Put all CSS in ONE <style> element you append to <head> once, and prefix EVERY selector with
  `.<YOURID>-` (e.g. `.tree-branch`). No global element selectors, no `:root` overrides, no
  @font-face.
- Animation: use CSS transitions/keyframes and/or ctx.onTick. Never call requestAnimationFrame
  yourself. Avoid per-frame layout thrash (write transform/opacity, not left/top/width).
- Design coordinate space: the assembled scene is exactly 1600x900 CSS px and the supervisor
  scales it. The snow ground surface is at y=760, i.e. objects stand on `bottom: 140px`.

## Contract
```js
window.VILLAGE.register({
  id: '<YOURID>',
  mount: function (ctx) {
    // build and return ONE root HTMLElement
    return el;
  }
});
```
ctx API:
- `ctx.W` = 1600, `ctx.H` = 900, `ctx.groundY` = 760
- `ctx.onTick(fn)` — fn(dtMs, elapsedMs) called every frame. This is your animation clock.
- `ctx.reducedMotion` — boolean; if true, prefer static/near-static output.
- `ctx.audio.note(freq, durSec, opts)` — opts: {type:'sine'|'triangle'|'square', gain, delay}
- `ctx.audio.chord([f1,f2,f3], durSec, opts)`
- `ctx.audio.noise(durSec, opts)` — filtered noise burst (snow crunch / whoosh)
Audio may be silent if the user has not interacted with the page yet; never throw if it fails.

## Rules for the root element
- The supervisor appends the returned element into a 1600x900 `position:relative` container.
- Your root element MUST be `position:absolute` and use the exact left/bottom/width/height given
  in your plot box below. It must look complete on its own, right after mount.
- Do not read or depend on other modules or on anything outside your own subtree.
- `overflow` should stay `visible` unless your plot explicitly says otherwise.

## Quality bar
The judge is a human looking at one screenshot and then clicking around. Aim for the visual
density of a hand-crafted CSS illustration, not a flat wireframe: layered gradients, inner
shadows, highlights and rim light, subtle grain, warm emissive windows against a dusk sky,
snow caps and icicles. 250-500 lines is the expected size. Prefer many small well-shaded parts
over a few big flat shapes. Small imperfections (a leaning board, uneven icing drips, crumbs)
read as charm — but everything must be deliberate, aligned and legible.

# YOURID = house-a  →  file: modules/house-a.js

PLOT BOX (use exactly): left: 90px; bottom: 140px; width: 440px; height: 380px; z-index: 14;
pointer-events: auto.

Build the hero gingerbread house: a two-storey cottage, front-facing, waiting at dusk.
Required details, each actually implemented:
- Cookie walls in a warm gingerbread brown (#C9873F base, #E2A863 lit faces, #9A5B27 shadow
  edges) with a fine crumb texture (very low-opacity radial-gradient dots or an SVG
  feTurbulence data: URI at ~6% opacity). Slight vignette on the wall corners.
- A steep snow-covered roof: white icing slab with generous DRIPPING icing along the eave
  (irregular drips, several widths, made with pseudo-elements/rounded divs), a ridge line of
  alternating gumdrops (red/green/white glossy balls with radial-gradient highlight).
  Icicles hanging from the gutter.
- Windows: 4 glowing warm windows (radial-gradient amber glow, mullions/crossbars, a soft
  outer bloom via box-shadow or blurred pseudo-element), each with a candy-cane frame or
  peppermint-slice arch. They pulse very subtly, out of phase.
- Front door: peppermint swirl (conic-gradient red/white), a brass-gold knob, a wreath of
  green frosting with red berries, a small welcome candy mat.
- Chimney with animated smoke puffs (3-4 soft blurred blobs drifting up and fading, looping,
  driven by ctx.onTick), and a dusting of snow on top.
- Gingerbread trim: scalloped icing border under the eaves, candy-cane corner posts, a
  horizontal icing string with tiny bead dots, licorice window shutters.
- Two small steps of graham cracker at the door plus a shovel or a pair of boots for scale.
- A warm light pool on the snow in front of the door and under the windows (blurred ellipse,
  low opacity amber, mix-blend-mode: screen) so the house feels lit from inside.

Interaction (easter egg): clicking the house toggles the interior lights (windows fade to a
cool blue moonlight glow and the light pool dims), and clicking again restores them. Add a
short pop via ctx.audio.note. Use a CSS transition, not a hard cut.
