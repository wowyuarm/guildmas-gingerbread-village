# Gingerbread Village

A single-page gingerbread village for the "build a village with Factory Workstreams" prompt.
Six dropship agents each built one plot of the scene from the same contract, in parallel;
the supervisor (me) wrote the stage, the sky/ground, the frame chrome and the assembly.

Open `index.html` directly in a browser — no server, no build step, no network requests
(every asset is inline CSS / inline SVG / canvas / data URI).

## Plots

| Plot | File | Author | Contract box (1600×900 stage) |
| --- | --- | --- | --- |
| Street dressing: candy canes, lampposts, gifts, mailbox, fence | `modules/props.js` | droid exec, agent 1 | 0,140 · 1600×330 · z6 |
| Neighbour cluster: two cottages + sugar-glass greenhouse | `modules/house-b.js` | droid exec, agent 2 | 560,140 · 380×300 · z10 |
| Christmas tree: 7 snow-draped tiers, garland, ornaments, star | `modules/tree.js` | droid exec, agent 3 | 1120,140 · 450×640 · z12 |
| Hero gingerbread house: icing roof, glowing windows, chimney smoke | `modules/house-a.js` | droid exec, agent 5 | 90,140 · 440×380 · z14 |
| Snowman: wakes up, waves, sings "Fa la la la la~" | `modules/snowman.js` | droid exec, agent 6 | 950,140 · 210×300 · z16 |
| Weather: 3-layer canvas snowfall, fog band, ground fading | `modules/snow.js` | droid exec, agent 4 | 0,0 · 1600×900 · z65 |

Everything else — the dusk sky, stars, moon, two fir ridges, snowfield, vignette, grain,
title card, HUD and the module registry — is supervisor work: `index.html`, `village.css`,
`core.js`.

## Contract

Each plot is a classic script that registers itself and returns one positioned element:

```js
window.VILLAGE.register({
  id: 'tree',
  mount: function (ctx) { /* ... */ return el; }
});
```

`ctx` gives the plot the stage size (`W`, `H`, `groundY`), a shared frame clock (`onTick`),
`reducedMotion`, and an audio bus (`audio.note`, `audio.chord`, `audio.noise`) created lazily
on the first user gesture. A plot only ever touches its own subtree; the supervisor catches a
failing mount so one bad plot cannot take down the scene.

## Interactions

- Snowman — waves, shows a lyric bubble, plays a fa-la-la melody.
- Hero house — swaps its windows between warm interior light and cool moonlight.
- Tree — runs a light chase up the garland with an arpeggio; the star's rays spin.
- Cottages — windows flicker like candles; the little gingerbread person hops.
- Candy canes — spin once with a chime; lampposts toggle.

## Evidence

`logs/agent-<plot>.log` holds each agent's own closing report. All six `droid exec` runs were
launched together against this directory, each with only its own prompt from `.prompts/`.
