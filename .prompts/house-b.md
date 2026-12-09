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

# YOURID = house-b  →  file: modules/house-b.js

PLOT BOX (use exactly): left: 560px; bottom: 140px; width: 380px; height: 300px; z-index: 10;
pointer-events: auto.

Build a NEIGHBOUR CLUSTER: two smaller gingerbread cottages side by side with different
silhouettes, so the street looks inhabited and varied. Keep both inside your box.
- Cottage 1 (left, ~200px wide, 240px tall): single storey, flat-ish licorice-tile roof made
  of overlapping dark strips with red edge, one large round sugar-glass window, a small
  arched door, crooked candy-cane downpipe, and a little star decoration above the door.
  Its chimney is short and tilted; a thin curl of smoke.
- Cottage 2 (right, ~150px wide, 200px tall): taller and narrower, A-frame roof with a thick
  unmelted snow cap and long icicles, a lean-to greenhouse of translucent sugar glass
  (rgba white/blue panels with mullions, faint inner glow and a tiny plant silhouette),
  and a round window in the gable.
- Both: cookie walls with crumb texture, icing drip trim, a warm glowing window each, snow
  caps on all ledges, a shared front path of cookie crumbs / gumdrop stepping stones between
  the two doors, and small snow drifts against the walls.
- Vary the palettes slightly from house-a so the village does not look copy-pasted: use a
  cooler frosting (#F2F6FF) on cottage 2 and a warmer ivory (#FFF6E8) on cottage 1.
- Add a leaning picket fence of wafer sticks in front, two thirds of the box width, and a
  tiny gingerbread person standing at cottage 1's door (very small: ~26px tall, round head,
  icing buttons, raisin eyes — 3 lines of detail is enough).

Interaction (easter egg): clicking either cottage makes that cottage's window flicker like a
candle for ~1.5s (irregular opacity keyframes) then settle; play a soft note. Clicking the
little gingerbread person makes it hop once (transform translateY, 380ms) and chirp.
