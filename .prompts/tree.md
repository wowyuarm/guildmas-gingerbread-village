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

# YOURID = tree  →  file: modules/tree.js

PLOT BOX (use exactly): left: 1120px; bottom: 140px; width: 450px; height: 640px; z-index: 12;
pointer-events: auto.

Build the village Christmas tree: tall, layered, decorated, unmistakably festive, and readable
as a tree in silhouette.
- Trunk: short cookie-brown cylinder with bark rings; a snow mound and a skirt of gifts at
  the base.
- Branches: 6-7 stacked tiers. Each tier is a wide, slightly scalloped evergreen shape built
  from a few overlapping wedges (clip-path polygon or border triangles) so the silhouette is
  uneven rather than a clean cone. Deep pine green (#0E3B2E to #2E7D5B) with a lighter top
  edge (#4FA37C) to fake rim light, and a blue-ish shadow on the right side.
- Snow: a thick snow crust on the top of every tier, sagging over the front edge, with a few
  drooping icicles. Snow should be brightest on the left-facing edges.
- Lights: 40+ small bulbs in a zig-zag garland following the tiers, alternating warm gold,
  mint and red. Each bulb is a tiny glowing dot with a blurred bloom (box-shadow) and twinkles
  with its own phase (CSS keyframes with negative animation-delay). The string itself is a
  thin dark wire.
- Ornaments: ~14 blown-glass balls of varied size and colour (candy red, mint, gold, pearl)
  with a specular highlight and a tiny metal cap; a few peppermint-swirl discs; two candy
  canes hooked on branches; a string of popcorn beads.
- Star: at the top, a five-point gold star with a bright core, a soft halo and 4 thin rotating
  rays, casting a faint warm light onto the upper branches.
- Base: 4-5 gift boxes with ribbon crosses and bows, a toy drum, and a tiny gingerbread
  reindeer or rocking-horse silhouette in front.
- A cool moonlight rim on the left and a warm star-glow on the top so the tree reads as 3D.

Interaction (easter egg): clicking the tree triggers a "light chase" (a travelling brightness
wave up through the garland for ~2.5s, then back to normal twinkle) and plays a short rising
arpeggio via ctx.audio.chord/note with delays. Clicking the star toggles the rays' spin speed.
NOTE: build the twinkle with CSS keyframes; use ctx.onTick only for the chase effect.
