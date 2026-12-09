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

# YOURID = snow  →  file: modules/snow.js

PLOT BOX (use exactly): left: 0px; bottom: 0px; width: 1600px; height: 900px; z-index: 65;
pointer-events: none; overflow: hidden.

Build the WEATHER layer: falling snow on a full-stage canvas plus a couple of atmosphere
touches. This layer sits in front of every building, so it must be tasteful and must never
obscure the scene.
- One <canvas> at exactly 1600x900 CSS px (backing store 2400x1350, ctx.scale(1.5,1.5)),
  position absolute, inset 0.
- 3 depth layers of snowflakes, ~340 total: far (r 0.8-1.4, slow, alpha .35, slight blue
  tint), mid (r 1.6-2.6, alpha .65), near (r 3-6, alpha .85, faster, with a soft halo so a
  few look slightly out of focus). Pre-render one flake sprite per layer into an offscreen
  canvas and drawImage it; never build a gradient per flake per frame.
- Motion: per-flake sinusoidal horizontal drift (own amplitude/phase), a global wind that
  slowly shifts direction (sum of sines), constant downward speed per layer, flakes recycle
  at the bottom and respawn above the top with random x. Step with ctx.onTick(dt, t); clamp
  dt to <= 40ms.
- A very light drifting fog band near the ground (two or three very wide, low-opacity white
  ellipses moving slowly).
- Optional: 12-20 tiny ice sparkles that appear briefly near the top of the scene.
- If ctx.reducedMotion: draw ~90 static flakes once and stop animating.
- Flakes that pass y=830 fade out over 60px instead of vanishing at the frame edge.
- No memory growth over time; no listeners on window (at most a no-op guard).
