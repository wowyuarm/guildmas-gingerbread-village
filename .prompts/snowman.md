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

# YOURID = snowman  →  file: modules/snowman.js

PLOT BOX (use exactly): left: 950px; bottom: 140px; width: 210px; height: 300px; z-index: 16;
pointer-events: auto.

Build the village snowman, and make him the friendliest thing on the page. He is the main
easter egg, so his reactions must be clearly visible in a still screenshot and delightful
when clicked.
- Three snowballs, decreasing size upward, each a radial-gradient sphere with a bright cool
  highlight at upper-left, a blue-ish terminator on the right (#8FA6C4), and subtle grain.
  The bottom ball sits in a snow drift; two small heaps of snow around him.
- Face: coal eyes with tiny specular dots, a carrot nose (tapered, orange gradient, slight
  bend), 5 coal-mouth dots, two rosy blush patches.
- A knotted scarf (deep red with lighter stripes and fringed ends, one end flapping gently)
  and a small crooked top hat with a sprig of holly; a few twigs for hair.
- Stick arms: two brown twigs with 2 twig fingers each; the left arm rests, the right arm is
  the waving one. Arms must be separate elements with transform-origin at the shoulder.
- Idle: the whole snowman breathes (1.5px scale, 4s) and the scarf end sways.
- Do not let your elements spill outside the box by more than ~20px (arms may).

Interaction (main easter egg):
1. Click him → he raises his right arm and WAVES 3 times (rotate around the shoulder,
   ~120ms per swing), a speech bubble pops up above him with the text "Fa la la la la~"
   (hand-lettered look: system font stack, letter-spacing, slight rotation, white bubble with
   a tail and a soft shadow), and 4-5 music notes float upward and fade out.
2. While waving he "sings": schedule 4-6 ctx.audio.note calls (a simple fa-la-la melody,
   e.g. C5 D5 E5 F5 G5, ~140ms apart) and pulse the bubble slightly on each note.
3. The bubble auto-hides after ~4s; clicking again replays. Clicks must be re-entrant
   (rapid clicks restart cleanly, no timers piling up forever).
4. If ctx.reducedMotion, skip the wave animation but still show the bubble.
Keep the bubble readable at 16-18px and fully inside the top of your box + the 40px above it.
