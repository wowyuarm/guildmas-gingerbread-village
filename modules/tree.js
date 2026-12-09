(function () {
  'use strict';

  var STYLE_ID = 'tree-plot-styles';
  var NS = 'http://www.w3.org/2000/svg';
  var CX = 228;
  var GRAIN_URI = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='84' height='84'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.92' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='84' height='84' filter='url(%23n)' opacity='0.55'/></svg>\")";

  var CSS = [
    '.tree-root{position:absolute;left:1120px;bottom:140px;width:450px;height:640px;z-index:12;pointer-events:auto;overflow:visible;cursor:pointer;user-select:none;-webkit-user-select:none;}',
    '.tree-aura{position:absolute;left:18px;top:6px;width:416px;height:646px;pointer-events:none;z-index:1;background:radial-gradient(46% 26% at 50.5% 9%,rgba(255,208,118,0.34) 0%,rgba(255,180,92,0.12) 48%,transparent 76%),radial-gradient(44% 52% at 34% 48%,rgba(162,216,255,0.14) 0%,transparent 70%),radial-gradient(56% 12% at 50% 96%,rgba(255,194,116,0.34) 0%,rgba(255,140,104,0.12) 55%,transparent 78%);}',
    '.tree-ground-shadow{position:absolute;left:34px;top:604px;width:388px;height:46px;border-radius:50%;pointer-events:none;z-index:2;background:radial-gradient(50% 50% at 52% 48%,rgba(54,78,124,0.52) 0%,rgba(78,106,156,0.32) 54%,transparent 78%);filter:blur(3px);}',
    '.tree-ground-glow{position:absolute;left:46px;top:592px;width:364px;height:56px;pointer-events:none;z-index:2;mix-blend-mode:screen;background:radial-gradient(24% 60% at 24% 45%,rgba(255,82,98,0.22),transparent 72%),radial-gradient(28% 65% at 52% 42%,rgba(255,204,102,0.28),transparent 74%),radial-gradient(24% 60% at 78% 46%,rgba(92,240,190,0.20),transparent 72%);}',
    '.tree-svg-block{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;}',
    '.tree-snow-back{position:absolute;left:0;top:0;width:450px;height:640px;z-index:2;pointer-events:none;overflow:visible;}',
    '.tree-trunk{position:absolute;left:201px;top:530px;width:54px;height:78px;z-index:3;border-radius:6px 6px 14px 14px;background:linear-gradient(90deg,#6b3d1e 0%,#9b5e34 22%,#7d4723 48%,#4f2912 76%,#2f1608 100%);box-shadow:inset 0 22px 18px rgba(14,8,4,0.72),inset 3px 0 5px rgba(198,226,255,0.24),inset -6px 0 10px rgba(14,18,38,0.45),0 6px 12px rgba(24,38,68,0.42);overflow:hidden;}',
    '.tree-trunk-grain{position:absolute;inset:0;opacity:0.22;mix-blend-mode:overlay;background-image:' + GRAIN_URI + ';background-size:64px 64px;}',
    '.tree-foliage{position:absolute;inset:0;z-index:4;overflow:visible;}',
    '.tree-tier{position:absolute;overflow:visible;}',
    '.tree-tier-shadow{position:absolute;left:3px;top:11px;width:100%;height:100%;background:rgba(5,17,22,0.56);filter:blur(5px);pointer-events:none;}',
    '.tree-wedge{position:absolute;inset:0;background-size:100% 100%,76px 76px;}',
    '.tree-wedge--left{background-image:linear-gradient(118deg,#63ba91 0%,#4fa37c 14%,#2e7d5b 42%,#19533e 76%,#0e3b2e 100%),' + GRAIN_URI + ';background-blend-mode:normal,soft-light;}',
    '.tree-wedge--right{background-image:linear-gradient(104deg,#266b4f 0%,#174c39 38%,#0e3b2e 68%,#0d2b38 88%,#10253c 100%),' + GRAIN_URI + ';background-blend-mode:normal,soft-light;}',
    '.tree-wedge--mid{background-image:linear-gradient(102deg,#4fa37c 0%,#2e7d5b 26%,#1b5842 54%,#0e3b2e 79%,#0e2b39 100%),' + GRAIN_URI + ';background-blend-mode:normal,soft-light;filter:drop-shadow(0 4px 5px rgba(4,16,18,0.42));}',
    '.tree-wedge--rim{background:linear-gradient(162deg,rgba(202,238,255,0.72) 0%,rgba(116,204,176,0.58) 38%,rgba(79,163,124,0.24) 68%,transparent 90%);pointer-events:none;}',
    '.tree-snow-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;filter:drop-shadow(0 3px 4px rgba(7,22,28,0.38));}',
    '.tree-lighting-svg{position:absolute;left:0;top:0;width:450px;height:640px;z-index:5;pointer-events:none;overflow:visible;}',
    '.tree-ornaments{position:absolute;inset:0;z-index:6;pointer-events:none;overflow:visible;}',
    '.tree-ball{position:absolute;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 4px 7px rgba(5,16,20,0.58),inset -3px -3px 6px rgba(14,22,44,0.42);}',
    '.tree-ball::after{content:"";position:absolute;left:19%;top:16%;width:30%;height:22%;border-radius:50%;transform:rotate(-28deg);background:radial-gradient(circle,rgba(255,255,255,0.95) 0%,rgba(255,255,255,0.45) 58%,transparent 100%);}',
    '.tree-ball::before{content:"";position:absolute;right:18%;bottom:16%;width:22%;height:16%;border-radius:50%;background:radial-gradient(circle,rgba(255,230,190,0.38) 0%,transparent 75%);}',
    '.tree-ball--red{background:radial-gradient(circle at 32% 28%,#ff9aa6 0%,#e6293d 34%,#9e0e22 74%,#590512 100%);}',
    '.tree-ball--mint{background:radial-gradient(circle at 32% 28%,#e6fff7 0%,#52dba9 35%,#1a8765 75%,#0b4a38 100%);}',
    '.tree-ball--gold{background:radial-gradient(circle at 32% 28%,#fff9d8 0%,#f5be3b 36%,#ad6b0e 76%,#613704 100%);}',
    '.tree-ball--pearl{background:radial-gradient(circle at 32% 28%,#ffffff 0%,#eef3fc 38%,#b7c6e4 76%,#7c8fb6 100%);}',
    '.tree-ball-cap{position:absolute;left:50%;top:-3px;width:5px;height:4px;transform:translateX(-50%);border-radius:1.5px 1.5px 0.5px 0.5px;background:linear-gradient(90deg,#fff0b8,#d99a26,#7d5108);box-shadow:0 -1px 1px rgba(0,0,0,0.35);}',
    '.tree-ball-cap::before{content:"";position:absolute;left:50%;top:-3px;width:4px;height:4px;transform:translateX(-50%);border-radius:50%;border:1px solid rgba(242,202,116,0.85);}',
    '.tree-peppermint{position:absolute;transform:translate(-50%,-50%);filter:drop-shadow(0 3px 5px rgba(5,16,20,0.54));}',
    '.tree-cane{position:absolute;transform-origin:50% 18%;filter:drop-shadow(0 4px 5px rgba(5,16,20,0.54));}',
    '.tree-lights{position:absolute;inset:0;z-index:7;pointer-events:none;overflow:visible;}',
    '.tree-bulb{position:absolute;width:8px;height:10px;transform:translate(-50%,-50%);}',
    '.tree-bulb-socket{position:absolute;left:50%;top:-2px;width:4px;height:3px;transform:translateX(-50%);border-radius:1px;background:#0a2219;box-shadow:inset 1px 0 0 rgba(160,210,210,0.25);}',
    '.tree-bulb-core{position:absolute;left:1px;top:1px;width:6px;height:7.5px;border-radius:46% 46% 54% 54%;animation-name:tree-twinkle;animation-iteration-count:infinite;animation-timing-function:ease-in-out;will-change:transform,opacity;}',
    '.tree-bulb-flare{position:absolute;left:-2px;top:-2px;width:12px;height:13px;border-radius:50%;opacity:0;transform:scale(0.6);will-change:transform,opacity;pointer-events:none;}',
    '.tree-bulb--gold .tree-bulb-core{background:radial-gradient(circle at 45% 38%,#ffffff 0%,#fff3be 42%,#ffbe3b 100%);box-shadow:0 0 6px 2px rgba(255,204,78,0.92),0 0 16px 5px rgba(255,166,46,0.48);}',
    '.tree-bulb--gold .tree-bulb-flare{background:radial-gradient(circle,#ffffff 0%,#ffe794 46%,rgba(255,190,64,0) 76%);box-shadow:0 0 12px 4px rgba(255,222,120,0.95),0 0 26px 10px rgba(255,176,56,0.62);}',
    '.tree-bulb--mint .tree-bulb-core{background:radial-gradient(circle at 45% 38%,#ffffff 0%,#dcfff3 42%,#48eba9 100%);box-shadow:0 0 6px 2px rgba(84,242,188,0.90),0 0 16px 5px rgba(42,204,152,0.45);}',
    '.tree-bulb--mint .tree-bulb-flare{background:radial-gradient(circle,#ffffff 0%,#b8ffea 46%,rgba(72,235,176,0) 76%);box-shadow:0 0 12px 4px rgba(130,255,214,0.95),0 0 26px 10px rgba(56,220,166,0.60);}',
    '.tree-bulb--red .tree-bulb-core{background:radial-gradient(circle at 45% 38%,#ffffff 0%,#ffd4dc 40%,#ff3852 100%);box-shadow:0 0 6px 2px rgba(255,66,92,0.92),0 0 16px 5px rgba(235,34,64,0.48);}',
    '.tree-bulb--red .tree-bulb-flare{background:radial-gradient(circle,#ffffff 0%,#ffb0be 46%,rgba(255,58,84,0) 76%);box-shadow:0 0 12px 4px rgba(255,120,142,0.95),0 0 26px 10px rgba(255,52,80,0.62);}',
    '.tree-topper{position:absolute;left:' + CX + 'px;top:56px;width:0;height:0;z-index:9;overflow:visible;}',
    '.tree-star-cast{position:absolute;left:-124px;top:-14px;width:248px;height:218px;pointer-events:none;background:radial-gradient(50% 62% at 50% 18%,rgba(255,216,122,0.34) 0%,rgba(255,186,84,0.16) 46%,transparent 78%);mix-blend-mode:screen;}',
    '.tree-star-halo{position:absolute;left:-68px;top:-68px;width:136px;height:136px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,250,220,0.88) 0%,rgba(255,214,112,0.46) 26%,rgba(255,178,72,0.16) 54%,transparent 74%);animation:tree-halo-pulse 3.6s ease-in-out infinite;}',
    '.tree-star-burst{position:absolute;left:-84px;top:-84px;width:168px;height:168px;border-radius:50%;pointer-events:none;opacity:0;transform:scale(0.7);will-change:transform,opacity;background:radial-gradient(circle,rgba(255,255,238,0.95) 0%,rgba(255,222,126,0.62) 32%,rgba(255,182,68,0) 72%);}',
    '.tree-rays{position:absolute;left:-78px;top:-78px;width:156px;height:156px;pointer-events:none;animation:tree-ray-spin 22s linear infinite;will-change:transform;}',
    '.tree-rays--fast{filter:brightness(1.16);}',
    '.tree-ray{position:absolute;left:50%;top:50%;background:linear-gradient(to bottom,rgba(255,248,214,0) 0%,rgba(255,238,172,0.88) 44%,#ffffff 50%,rgba(255,238,172,0.88) 56%,rgba(255,248,214,0) 100%);clip-path:polygon(50% 0%,100% 50%,50% 100%,0% 50%);}',
    '.tree-ray--v{width:3.4px;height:154px;transform:translate(-50%,-50%);}',
    '.tree-ray--h{width:3.4px;height:142px;transform:translate(-50%,-50%) rotate(90deg);}',
    '.tree-ray--d1{width:2.4px;height:104px;transform:translate(-50%,-50%) rotate(45deg);opacity:0.86;}',
    '.tree-ray--d2{width:2.4px;height:104px;transform:translate(-50%,-50%) rotate(-45deg);opacity:0.86;}',
    '.tree-star{position:absolute;left:-31px;top:-31px;width:62px;height:62px;cursor:pointer;pointer-events:auto;filter:drop-shadow(0 0 10px rgba(255,210,96,0.85)) drop-shadow(0 3px 5px rgba(24,12,4,0.45));transition:transform 0.22s cubic-bezier(0.22,1,0.36,1);}',
    '.tree-star:hover{transform:scale(1.1);}',
    '.tree-star:active{transform:scale(0.96);}',
    '.tree-star-core{position:absolute;left:50%;top:50%;width:12px;height:12px;transform:translate(-50%,-50%);border-radius:50%;pointer-events:none;background:radial-gradient(circle,#ffffff 0%,#fff9d2 56%,rgba(255,222,112,0) 100%);box-shadow:0 0 12px 4px rgba(255,248,204,0.95),0 0 26px 8px rgba(255,204,88,0.65);}',
    '.tree-base{position:absolute;inset:0;z-index:8;pointer-events:none;overflow:visible;}',
    '.tree-gift{position:absolute;border-radius:2px 2px 3px 3px;box-shadow:0 6px 10px rgba(22,36,68,0.42),inset 2px 0 3px rgba(220,238,255,0.28),inset -5px 0 9px rgba(12,18,40,0.36);}',
    '.tree-gift-lid{position:absolute;left:-3px;top:-5px;right:-3px;height:9px;border-radius:2px;background:inherit;filter:brightness(1.09);box-shadow:0 3px 4px rgba(10,14,28,0.38),inset 0 1.5px 1px rgba(255,255,255,0.42);}',
    '.tree-gift-rib-v{position:absolute;left:50%;top:-5px;bottom:0;width:8px;transform:translateX(-50%);box-shadow:0 0 2px rgba(0,0,0,0.25);}',
    '.tree-gift-rib-h{position:absolute;left:0;right:0;top:46%;height:7px;transform:translateY(-50%);box-shadow:0 1px 2px rgba(0,0,0,0.22);}',
    '.tree-gift-bow{position:absolute;left:50%;top:-5px;width:6px;height:5px;transform:translate(-50%,-75%);border-radius:2px;z-index:2;}',
    '.tree-gift-bow::before,.tree-gift-bow::after{content:"";position:absolute;top:-3px;width:11px;height:8px;border-radius:50% 50% 40% 50%;border:2.4px solid currentColor;box-sizing:border-box;}',
    '.tree-gift-bow::before{right:3px;transform:rotate(-18deg);}',
    '.tree-gift-bow::after{left:3px;transform:rotate(18deg);}',
    '.tree-gift-snow{position:absolute;left:-2px;top:-7px;width:62%;height:6px;border-radius:6px 6px 4px 2px;background:linear-gradient(180deg,#ffffff 0%,#dce9fb 100%);box-shadow:0 1px 2px rgba(20,38,68,0.22);}',
    '.tree-drum{position:absolute;left:230px;top:589px;width:50px;height:46px;filter:drop-shadow(0 5px 7px rgba(24,38,70,0.42));}',
    '.tree-reindeer{position:absolute;left:161px;top:572px;width:60px;height:66px;filter:drop-shadow(0 5px 6px rgba(24,38,70,0.44));}',
    '.tree-snow-front{position:absolute;left:0;top:0;width:450px;height:650px;z-index:10;pointer-events:none;overflow:visible;}',
    '@keyframes tree-twinkle{0%,100%{opacity:0.46;transform:scale(0.84);}45%{opacity:1;transform:scale(1.13);}72%{opacity:0.68;transform:scale(0.95);}}',
    '@keyframes tree-ray-spin{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}',
    '@keyframes tree-halo-pulse{0%,100%{opacity:0.82;transform:scale(0.95);}50%{opacity:1;transform:scale(1.06);}}',
    '.tree-reduced .tree-bulb-core,.tree-reduced .tree-rays,.tree-reduced .tree-star-halo{animation:none;}',
    '.tree-reduced .tree-rays.tree-rays--fast{transform:rotate(24deg);}',
    '@media (prefers-reduced-motion:reduce){.tree-bulb-core,.tree-rays,.tree-star-halo{animation:none;}}'
  ].join('\n');

  function mulberry(seed) {
    return function () {
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function el(tag, cls, cssText, parent) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (cssText) node.style.cssText = cssText;
    if (parent) parent.appendChild(node);
    return node;
  }

  function svgEl(tag, attrs, parent) {
    var node = document.createElementNS(NS, tag);
    for (var k in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, k)) node.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function addStops(grad, stops) {
    for (var i = 0; i < stops.length; i++) {
      var st = { offset: stops[i][0], 'stop-color': stops[i][1] };
      if (stops[i][2] != null) st['stop-opacity'] = stops[i][2];
      svgEl('stop', st, grad);
    }
  }

  function polyPct(pts, w, h) {
    var out = [];
    for (var i = 0; i < pts.length; i++) {
      out.push(((pts[i][0] / w) * 100).toFixed(1) + '% ' + ((pts[i][1] / h) * 100).toFixed(1) + '%');
    }
    return 'polygon(' + out.join(',') + ')';
  }

  function buildTier(t, idx, rnd) {
    var w = (t.hw + 18) * 2, span = t.baseY - t.apexY, h = span + 34, mx = w / 2 + t.lean;
    var tier = el('div', 'tree-tier', 'left:' + (CX - w / 2).toFixed(1) + 'px;top:' + t.apexY + 'px;width:' + w + 'px;height:' + h + 'px;');
    var lTipX = mx - t.hw, lTipY = span * 0.93 + (rnd() - 0.5) * 3, rTipX = mx + t.hw, rTipY = span * 0.94 + (rnd() - 0.5) * 3;
    var xs = [lTipX, mx - t.hw * 0.61, mx - t.hw * 0.21, mx + t.hw * 0.21, mx + t.hw * 0.61, rTipX];
    var ys = [lTipY, span * 0.97 + rnd() * 3, span + t.sag * 0.58, span + t.sag * 0.62, span * 0.98 + rnd() * 3, rTipY];
    var dips = [span + t.sag * 0.45 + rnd() * 3, span + t.sag * 0.85 + rnd() * 3, span + t.sag * 1.04, span + t.sag * 0.84 + rnd() * 3, span + t.sag * 0.48 + rnd() * 3];

    var lSlope = [[mx, 2], [mx - t.hw * 0.41, span * 0.37], [mx - t.hw * 0.34, span * 0.40], [mx - t.hw * 0.74, span * 0.69], [mx - t.hw * 0.66, span * 0.72], [lTipX, lTipY]];
    var rSlope = [[rTipX, rTipY], [mx + t.hw * 0.67, span * 0.73], [mx + t.hw * 0.75, span * 0.70], [mx + t.hw * 0.35, span * 0.41], [mx + t.hw * 0.42, span * 0.38], [mx, 2]];
    var layers = [
      ['tree-tier-shadow', lSlope.concat([[(xs[0] + xs[1]) * 0.5, dips[0] + 2], [xs[1], ys[1]], [(xs[1] + xs[2]) * 0.5, dips[1] + 2], [xs[2], ys[2]], [mx, dips[2] + 3], [xs[3], ys[3]], [(xs[3] + xs[4]) * 0.5, dips[3] + 2], [xs[4], ys[4]], [(xs[4] + xs[5]) * 0.5, dips[4] + 2]], rSlope)],
      ['tree-wedge tree-wedge--right', [[mx, 2], [mx - t.hw * 0.10, span * 0.32], [mx - t.hw * 0.16, span * 0.94], [xs[3], ys[3]], [(xs[3] + xs[4]) * 0.5, dips[3]], [xs[4], ys[4]], [(xs[4] + xs[5]) * 0.5, dips[4]]].concat(rSlope)],
      ['tree-wedge tree-wedge--left', lSlope.concat([[(xs[0] + xs[1]) * 0.5, dips[0]], [xs[1], ys[1]], [(xs[1] + xs[2]) * 0.5, dips[1]], [xs[2], ys[2]], [mx + t.hw * 0.16, span * 0.94], [mx + t.hw * 0.10, span * 0.32]])],
      ['tree-wedge tree-wedge--mid', [[mx, 4], [mx - t.hw * 0.28, span * 0.46], [mx - t.hw * 0.22, span * 0.49], [xs[1] + t.hw * 0.05, ys[1] - 1], [(xs[1] + xs[2]) * 0.5 + 2, dips[1] + 2], [xs[2], ys[2] - 2], [mx, dips[2] + 3], [xs[3], ys[3] - 2], [(xs[3] + xs[4]) * 0.5 - 2, dips[3] + 2], [xs[4] - t.hw * 0.05, ys[4] - 1], [mx + t.hw * 0.22, span * 0.50], [mx + t.hw * 0.29, span * 0.47]]],
      ['tree-wedge tree-wedge--rim', lSlope.concat([[lTipX + 14, lTipY + 3], [mx - t.hw * 0.54, span * 0.68], [mx - t.hw * 0.25, span * 0.38], [mx + 3, 7]])]
    ];
    for (var li = 0; li < layers.length; li++) {
      el('div', layers[li][0], '', tier).style.clipPath = polyPct(layers[li][1], w, h);
    }

    var svg = svgEl('svg', { viewBox: '0 0 ' + w + ' ' + h, class: 'tree-snow-svg' }, tier);
    var defs = svgEl('defs', {}, svg), gid = 'tree-sg-' + idx, igid = 'tree-ig-' + idx;
    addStops(svgEl('linearGradient', { id: gid, x1: '0%', y1: '0%', x2: '100%', y2: '18%' }, defs), [['0%', '#ffffff'], ['36%', '#f3f8ff'], ['70%', '#d5e5fa'], ['100%', '#9fbbe4']]);
    addStops(svgEl('linearGradient', { id: igid, x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, defs), [['0%', '#ffffff', '0.96'], ['55%', '#bfe2ff', '0.78'], ['100%', '#9cc9f5', '0.18']]);

    var thick = 11 + (6 - idx) * 0.9, lsX = mx - t.hw * 0.72, lsY = span * 0.69, rsX = mx + t.hw * 0.73, rsY = span * 0.70;
    var dBot = 'M ' + (lsX - 1).toFixed(1) + ' ' + (lsY + 4).toFixed(1) + ' Q ' + (lTipX - 3).toFixed(1) + ' ' + (lTipY - 4).toFixed(1) + ' ' + (xs[0] - 2).toFixed(1) + ' ' + (ys[0] + 3).toFixed(1);
    for (var s = 0; s < 5; s++) {
      dBot += ' Q ' + ((xs[s] + xs[s + 1]) * 0.5).toFixed(1) + ' ' + (dips[s] + 5.5).toFixed(1) + ' ' + (s === 4 ? xs[5] + 2 : xs[s + 1]).toFixed(1) + ' ' + (ys[s + 1] + 2.5).toFixed(1);
    }
    dBot += ' Q ' + (rTipX + 2).toFixed(1) + ' ' + (rTipY - 4).toFixed(1) + ' ' + (rsX + 1).toFixed(1) + ' ' + (rsY + 4).toFixed(1);
    var dTop = ' Q ' + (rTipX - 8).toFixed(1) + ' ' + (rTipY - thick * 0.65).toFixed(1) + ' ' + (xs[5] - 9).toFixed(1) + ' ' + (ys[5] - thick * 0.78).toFixed(1);
    for (var u = 4; u >= 0; u--) {
      dTop += ' Q ' + ((xs[u] + xs[u + 1]) * 0.5).toFixed(1) + ' ' + (dips[u] - thick * (u === 2 ? 0.92 : 0.82)).toFixed(1) + ' ' + (u === 0 ? xs[0] + 10 : xs[u]).toFixed(1) + ' ' + (ys[u] - thick * (u <= 2 ? 0.96 : 0.76)).toFixed(1);
    }
    dTop += ' Q ' + (lTipX + 9).toFixed(1) + ' ' + (lTipY - thick * 0.85).toFixed(1) + ' ' + (lsX + 5).toFixed(1) + ' ' + (lsY + 2).toFixed(1) + ' Z';

    svgEl('path', { d: dBot + dTop, fill: '#82a2cf', transform: 'translate(0,2.4)', opacity: '0.88' }, svg);
    svgEl('path', { d: dBot + dTop, fill: 'url(#' + gid + ')' }, svg);
    svgEl('path', { d: 'M ' + (lsX - 0.5).toFixed(1) + ' ' + (lsY + 3.5).toFixed(1) + ' Q ' + (lTipX - 2).toFixed(1) + ' ' + (lTipY - 4).toFixed(1) + ' ' + (xs[0] - 1).toFixed(1) + ' ' + (ys[0] + 2).toFixed(1) + ' Q ' + ((xs[0] + xs[1]) * 0.5).toFixed(1) + ' ' + (dips[0] + 4).toFixed(1) + ' ' + xs[1].toFixed(1) + ' ' + (ys[1] + 1).toFixed(1) + ' Q ' + ((xs[1] + xs[2]) * 0.5).toFixed(1) + ' ' + (dips[1] + 3.5).toFixed(1) + ' ' + xs[2].toFixed(1) + ' ' + ys[2].toFixed(1), fill: 'none', stroke: '#ffffff', 'stroke-width': '2.4', 'stroke-linecap': 'round', opacity: '0.94' }, svg);
    if (idx === 6) svgEl('path', { d: 'M ' + (mx - 19).toFixed(1) + ' 44 Q ' + mx.toFixed(1) + ' 14 ' + (mx + 18).toFixed(1) + ' 45 Q ' + (mx + 7).toFixed(1) + ' 53 ' + mx.toFixed(1) + ' 49 Q ' + (mx - 9).toFixed(1) + ' 54 ' + (mx - 19).toFixed(1) + ' 44 Z', fill: 'url(#' + gid + ')' }, svg);

    var icSlots = [[xs[0] + 5, ys[0] + 2, 10 + rnd() * 7, 2.7], [(xs[0] + xs[1]) * 0.5 - 2, dips[0] + 4, 12 + rnd() * 8, 3.1], [(xs[1] + xs[2]) * 0.5 + 3, dips[1] + 4.5, 9 + rnd() * 7, 2.6], [(xs[3] + xs[4]) * 0.5 - 2, dips[3] + 4.5, 11 + rnd() * 7, 2.8], [xs[5] - 6, ys[5] + 2, 9 + rnd() * 6, 2.5]];
    for (var c = 0; c < icSlots.length; c++) {
      if (idx >= 5 && (c === 2 || c === 3)) continue;
      var ix = icSlots[c][0], iy = icSlots[c][1], ilen = icSlots[c][2] * (idx >= 5 ? 0.72 : 1), iw = icSlots[c][3];
      svgEl('path', { d: 'M ' + (ix - iw).toFixed(1) + ' ' + iy.toFixed(1) + ' Q ' + (ix - iw * 0.35).toFixed(1) + ' ' + (iy + ilen * 0.65).toFixed(1) + ' ' + ix.toFixed(1) + ' ' + (iy + ilen).toFixed(1) + ' Q ' + (ix + iw * 0.4).toFixed(1) + ' ' + (iy + ilen * 0.62).toFixed(1) + ' ' + (ix + iw).toFixed(1) + ' ' + iy.toFixed(1) + ' Z', fill: 'url(#' + igid + ')' }, svg);
      svgEl('line', { x1: (ix - iw * 0.45).toFixed(1), y1: (iy + 1).toFixed(1), x2: (ix - 0.2).toFixed(1), y2: (iy + ilen * 0.78).toFixed(1), stroke: '#ffffff', 'stroke-width': '0.9', 'stroke-linecap': 'round', opacity: '0.85' }, svg);
    }
    return tier;
  }

  function makePeppermint(x, y, size, rot, parent) {
    var wrap = el('div', 'tree-peppermint', 'left:' + x + 'px;top:' + y + 'px;width:' + size + 'px;height:' + size + 'px;', parent);
    var svg = svgEl('svg', { viewBox: '0 0 24 24', width: size, height: size, class: 'tree-svg-block' }, wrap);
    var id = 'tree-pm-' + Math.round(x * 13 + y), defs = svgEl('defs', {}, svg);
    svgEl('circle', { cx: '12', cy: '13', r: '9.5' }, svgEl('clipPath', { id: id }, defs));
    addStops(svgEl('radialGradient', { id: id + '-g', cx: '34%', cy: '30%', r: '70%' }, defs), [['0%', '#ffffff', '0.65'], ['58%', '#ffffff', '0'], ['100%', '#18081a', '0.38']]);
    svgEl('circle', { cx: '12', cy: '2.6', r: '1.8', fill: 'none', stroke: '#e8bc62', 'stroke-width': '1.1' }, svg);
    var g = svgEl('g', { 'clip-path': 'url(#' + id + ')', transform: 'rotate(' + rot + ' 12 13)' }, svg);
    svgEl('circle', { cx: '12', cy: '13', r: '9.8', fill: '#fff8ec' }, g);
    for (var a = 0; a < 6; a++) svgEl('path', { d: 'M12 13 Q15.5 8.5 13.5 2.5 L19.5 4.8 Q17.2 10.2 12 13 Z', fill: '#d92338', transform: 'rotate(' + (a * 60) + ' 12 13)' }, g);
    svgEl('circle', { cx: '12', cy: '13', r: '9.5', fill: 'url(#' + id + '-g)', stroke: 'rgba(120,24,36,0.35)', 'stroke-width': '0.6' }, svg);
    svgEl('ellipse', { cx: '9.3', cy: '9.6', rx: '2.6', ry: '1.4', fill: 'rgba(255,255,255,0.78)', transform: 'rotate(-28 9.3 9.6)' }, svg);
  }

  function makeCandyCane(x, y, rot, flip, parent) {
    var wrap = el('div', 'tree-cane', 'left:' + x + 'px;top:' + y + 'px;width:24px;height:38px;transform:translate(-50%,-18%) rotate(' + rot + 'deg)' + (flip ? ' scaleX(-1)' : '') + ';', parent);
    var svg = svgEl('svg', { viewBox: '0 0 26 42', width: '24', height: '38', class: 'tree-svg-block' }, wrap);
    var id = 'tree-cc-' + Math.round(x + y), caneD = 'M 6.5 14.5 A 6.2 6.2 0 1 1 18.9 14.5 L 18.9 37.5';
    svgEl('path', { d: caneD, fill: 'none', stroke: '#ffffff', 'stroke-width': '5.2', 'stroke-linecap': 'round' }, svgEl('mask', { id: id }, svgEl('defs', {}, svg)));
    var grp = svgEl('g', { mask: 'url(#' + id + ')' }, svg);
    svgEl('rect', { x: '0', y: '0', width: '26', height: '42', fill: '#fff7e8' }, grp);
    for (var s = -12; s < 44; s += 7.2) svgEl('polygon', { points: '0,' + s + ' 26,' + (s + 11) + ' 26,' + (s + 14.4) + ' 0,' + (s + 3.4), fill: '#d92236' }, grp);
    svgEl('path', { d: caneD, fill: 'none', stroke: 'rgba(255,255,255,0.55)', 'stroke-width': '1.4', 'stroke-linecap': 'round', transform: 'translate(-0.8,-0.6)' }, svg);
    svgEl('path', { d: caneD, fill: 'none', stroke: 'rgba(40,10,18,0.28)', 'stroke-width': '5.3', 'stroke-linecap': 'round', opacity: '0.28' }, svg);
  }

  function makeDrumAndReindeer(baseLayer) {
    var ds = svgEl('svg', { viewBox: '0 0 54 50', width: '50', height: '46', class: 'tree-svg-block' }, el('div', 'tree-drum', '', baseLayer));
    var dDefs = svgEl('defs', {}, ds);
    addStops(svgEl('linearGradient', { id: 'tree-drum-b', x1: '0%', y1: '0%', x2: '100%', y2: '0%' }, dDefs), [['0%', '#ef4354'], ['34%', '#cf2336'], ['78%', '#871120'], ['100%', '#560914']]);
    addStops(svgEl('linearGradient', { id: 'tree-drum-g', x1: '0%', y1: '0%', x2: '100%', y2: '0%' }, dDefs), [['0%', '#ffe89c'], ['45%', '#e6ad35'], ['100%', '#855309']]);
    svgEl('path', { d: 'M9 17 L9 38 A18 6 0 0 0 45 38 L45 17 Z', fill: 'url(#tree-drum-b)' }, ds);
    svgEl('path', { d: 'M8.5 35.5 L8.5 39 A18.5 6.2 0 0 0 45.5 39 L45.5 35.5 A18.5 6.2 0 0 1 8.5 35.5 Z', fill: 'url(#tree-drum-g)' }, ds);
    svgEl('polyline', { points: '10,19 15.5,37 21.5,20 27,38 32.5,20 38.5,37 44,19', fill: 'none', stroke: '#fff6e4', 'stroke-width': '1.5', 'stroke-linejoin': 'round' }, ds);
    var beads = [[12.8, 28], [24.2, 29], [35.5, 28.5]];
    for (var b = 0; b < beads.length; b++) svgEl('circle', { cx: beads[b][0], cy: beads[b][1], r: '1.5', fill: '#f6c854' }, ds);
    svgEl('path', { d: 'M8.5 15.5 L8.5 19.2 A18.5 6 0 0 0 45.5 19.2 L45.5 15.5 Z', fill: 'url(#tree-drum-g)' }, ds);
    svgEl('ellipse', { cx: '27', cy: '15.5', rx: '18.5', ry: '5.8', fill: 'url(#tree-drum-g)' }, ds);
    svgEl('ellipse', { cx: '27', cy: '15.1', rx: '15.8', ry: '4.4', fill: '#f8eed8', stroke: '#cfb994', 'stroke-width': '0.6' }, ds);
    svgEl('line', { x1: '13', y1: '11', x2: '39', y2: '17.2', stroke: '#a86830', 'stroke-width': '2', 'stroke-linecap': 'round' }, ds);
    svgEl('ellipse', { cx: '39.6', cy: '17.3', rx: '2.2', ry: '1.6', fill: '#d69554' }, ds);
    svgEl('line', { x1: '40', y1: '10.2', x2: '15.5', y2: '17.5', stroke: '#c98849', 'stroke-width': '2', 'stroke-linecap': 'round' }, ds);
    svgEl('ellipse', { cx: '14.8', cy: '17.7', rx: '2.2', ry: '1.6', fill: '#eccaa0' }, ds);

    var rs = svgEl('svg', { viewBox: '0 0 64 70', width: '60', height: '66', class: 'tree-svg-block' }, el('div', 'tree-reindeer', '', baseLayer));
    addStops(svgEl('linearGradient', { id: 'tree-deer-c', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, svgEl('defs', {}, rs)), [['0%', '#ba713b'], ['48%', '#934f22'], ['100%', '#643111']]);
    svgEl('path', { d: 'M38 19 C36 13 32 9 28 7 M34 13 L30 13 M36 10 L37 6 M42 18 C44 12 48 9 52 8 M46 13 L50 13.5 M44 11 L44 6.5', fill: 'none', stroke: '#fffdf6', 'stroke-width': '2.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, rs);
    var deerD = 'M14 38 C10 35 11 31 15 33 C18 35 24 35 31 34 C33 28 33 22 35 19 C32 17 31 14 35 15 C38 16 40 16 43 17 C48 18 53 21 53 25 C53 28 48 29 43 28 C41 32 41 36 42 40 C44 45 45 53 45 60 C45 62 41 62 40 60 L38 47 L35 60 C34.5 62 30.5 62 30.5 60 L31.5 46 C27 46 24 46 21 46 L22 60 C22 62 18 62 17.5 60 L16.5 47 L13.5 59 C13 61 9.5 60.5 10 58.5 L14 43 C13 41 13 39 14 38 Z';
    svgEl('path', { d: deerD, fill: '#431d08', transform: 'translate(1.4,1.5)' }, rs);
    svgEl('path', { d: deerD, fill: 'url(#tree-deer-c)', stroke: '#59290d', 'stroke-width': '0.8' }, rs);
    svgEl('path', { d: 'M16 36.5 Q24 37.5 33 35.5 Q35 26 37.5 20.5 Q45 20 49.5 24 M19 43.5 Q27 43.5 38 43', fill: 'none', stroke: '#fffdf7', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-dasharray': '3.2 2.4' }, rs);
    var cuffs = [[11.8, 56], [19.6, 57], [32.6, 57], [42.2, 57]];
    for (var k = 0; k < cuffs.length; k++) svgEl('line', { x1: cuffs[k][0] - 2, y1: cuffs[k][1], x2: cuffs[k][0] + 2, y2: cuffs[k][1], stroke: '#fffdf7', 'stroke-width': '2', 'stroke-linecap': 'round' }, rs);
    svgEl('path', { d: 'M32.5 30.5 Q37.5 33 42.2 30.2 L41.5 33.8 Q37 36.2 32 33.6 Z', fill: '#d92338' }, rs);
    svgEl('path', { d: 'M35 31.4 L34.5 34.4 M38.8 31.5 L38.4 34.5', stroke: '#fff9ec', 'stroke-width': '1.5' }, rs);
    svgEl('path', { d: 'M39.5 33.2 Q42 38 40.5 42.5 L43.6 41.8 Q44.8 37.2 41.8 32.5 Z', fill: '#d92338' }, rs);
    svgEl('circle', { cx: '43.2', cy: '22.2', r: '1.9', fill: '#fffdf7' }, rs);
    svgEl('circle', { cx: '43.7', cy: '22.2', r: '0.95', fill: '#2a1208' }, rs);
    svgEl('path', { d: 'M44.5 26.2 Q46.8 27.6 48.8 26.3', fill: 'none', stroke: '#fffdf7', 'stroke-width': '1.2', 'stroke-linecap': 'round' }, rs);
    svgEl('circle', { cx: '53.2', cy: '24.4', r: '3.1', fill: '#e81e34' }, rs);
    svgEl('circle', { cx: '52.2', cy: '23.3', r: '1.0', fill: '#ffd8de' }, rs);
    svgEl('circle', { cx: '26', cy: '63.5', r: '1.2', fill: '#8c4b20' }, rs);
    svgEl('circle', { cx: '29.5', cy: '65', r: '0.9', fill: '#a45d2e' }, rs);
    svgEl('circle', { cx: '49', cy: '63', r: '1.1', fill: '#7a3f18' }, rs);
  }

  function makeStarSvg(parent) {
    var svg = svgEl('svg', { viewBox: '0 0 62 62', width: '62', height: '62', class: 'tree-svg-block' }, parent);
    var defs = svgEl('defs', {}, svg);
    addStops(svgEl('linearGradient', { id: 'tree-st-lit', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, defs), [['0%', '#fffbe0'], ['55%', '#ffd654'], ['100%', '#e39e1e']]);
    addStops(svgEl('linearGradient', { id: 'tree-st-sh', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, defs), [['0%', '#f2b530'], ['100%', '#9c5a08']]);
    for (var i = 0; i < 5; i++) {
      var aT = (-90 + i * 72) * Math.PI / 180, aP = (-126 + i * 72) * Math.PI / 180, aN = (-54 + i * 72) * Math.PI / 180;
      var tx = (31 + Math.cos(aT) * 27.5).toFixed(2) + ',' + (31 + Math.sin(aT) * 27.5).toFixed(2);
      var px = (31 + Math.cos(aP) * 11.2).toFixed(2) + ',' + (31 + Math.sin(aP) * 11.2).toFixed(2);
      var nx = (31 + Math.cos(aN) * 11.2).toFixed(2) + ',' + (31 + Math.sin(aN) * 11.2).toFixed(2);
      svgEl('polygon', { points: '31,31 ' + px + ' ' + tx, fill: 'url(#tree-st-lit)' }, svg);
      svgEl('polygon', { points: '31,31 ' + tx + ' ' + nx, fill: 'url(#tree-st-sh)' }, svg);
    }
    svgEl('circle', { cx: '31', cy: '31', r: '5.5', fill: '#fffdf0', opacity: '0.9' }, svg);
  }

  window.VILLAGE.register({
    id: 'tree',
    mount: function (ctx) {
      if (!document.getElementById(STYLE_ID)) {
        var st = el('style');
        st.id = STYLE_ID;
        st.textContent = CSS;
        document.head.appendChild(st);
      }
      var rnd = mulberry(20261225);
      var root = el('div', 'tree-root' + (ctx && ctx.reducedMotion ? ' tree-reduced' : ''));
      el('div', 'tree-aura', '', root);
      el('div', 'tree-ground-shadow', '', root);
      el('div', 'tree-ground-glow', '', root);

      var backSnow = svgEl('svg', { viewBox: '0 0 450 640', class: 'tree-snow-back' }, root);
      addStops(svgEl('linearGradient', { id: 'tree-bsm', x1: '12%', y1: '0%', x2: '88%', y2: '100%' }, svgEl('defs', {}, backSnow)), [['0%', '#ffffff'], ['48%', '#eaf3ff'], ['100%', '#b4cae9']]);
      svgEl('path', { d: 'M46 634 Q96 592 178 586 Q228 578 282 587 Q358 594 406 635 Q316 646 226 646 Q134 646 46 634 Z', fill: 'url(#tree-bsm)' }, backSnow);
      svgEl('path', { d: 'M52 632 Q102 593 182 586 Q216 582 246 584', fill: 'none', stroke: '#ffffff', 'stroke-width': '2.5', 'stroke-linecap': 'round', opacity: '0.9' }, backSnow);

      var trunk = el('div', 'tree-trunk', '', root);
      var trunkSvg = svgEl('svg', { viewBox: '0 0 54 78', class: 'tree-svg-block' }, trunk);
      var rings = ['M3 26 Q27 33 51 25', 'M2 39 Q26 47 52 38', 'M4 52 Q28 60 50 51', 'M5 64 Q27 71 49 63', 'M16 18 Q14 44 17 72', 'M37 20 Q40 46 36 73'];
      for (var r = 0; r < rings.length; r++) svgEl('path', { d: rings[r], fill: 'none', stroke: r < 4 ? 'rgba(38,16,6,0.52)' : 'rgba(42,18,7,0.34)', 'stroke-width': r < 4 ? '1.8' : '1.3', 'stroke-linecap': 'round' }, trunkSvg);
      el('div', 'tree-trunk-grain', '', trunk);

      var TIERS = [
        { apexY: 386, baseY: 554, hw: 184, sag: 18, lean: -2.0 },
        { apexY: 326, baseY: 490, hw: 160, sag: 16, lean: 1.8 },
        { apexY: 270, baseY: 426, hw: 137, sag: 15, lean: -1.4 },
        { apexY: 218, baseY: 364, hw: 114, sag: 14, lean: 1.4 },
        { apexY: 168, baseY: 302, hw: 92, sag: 13, lean: -1.0 },
        { apexY: 122, baseY: 242, hw: 71, sag: 11, lean: 0.9 },
        { apexY: 62, baseY: 182, hw: 49, sag: 9, lean: -0.5 }
      ];
      var foliage = el('div', 'tree-foliage', '', root);
      for (var ti = 0; ti < TIERS.length; ti++) foliage.appendChild(buildTier(TIERS[ti], ti, rnd));

      var decorSvg = svgEl('svg', { viewBox: '0 0 450 640', class: 'tree-lighting-svg' }, root);
      var dDefs = svgEl('defs', {}, decorSvg);
      addStops(svgEl('linearGradient', { id: 'tree-moon-rim', x1: '0%', y1: '18%', x2: '68%', y2: '52%' }, dDefs), [['0%', '#c7e8ff', '0.26'], ['42%', '#8ed0e8', '0.08'], ['100%', '#0b1d36', '0.24']]);
      addStops(svgEl('radialGradient', { id: 'tree-pop', cx: '35%', cy: '32%', r: '68%' }, dDefs), [['0%', '#fffef5'], ['55%', '#f3d98b'], ['100%', '#b88936']]);
      addStops(svgEl('radialGradient', { id: 'tree-cran', cx: '35%', cy: '30%', r: '68%' }, dDefs), [['0%', '#ff9aa8'], ['50%', '#cf1b31'], ['100%', '#630714']]);
      svgEl('polygon', { points: '228,62 42,560 414,560', fill: 'url(#tree-moon-rim)' }, decorSvg);

      var popSwags = [[88, 500, 228, 516, 368, 502, 31], [108, 438, 228, 452, 346, 440, 27], [128, 376, 228, 389, 326, 378, 23], [150, 314, 228, 326, 304, 316, 19], [170, 252, 228, 262, 284, 254, 15]];
      for (var ps = 0; ps < popSwags.length; ps++) {
        var sw = popSwags[ps];
        for (var bi = 0; bi < sw[6]; bi++) {
          var u = bi / (sw[6] - 1), half = u <= 0.5 ? u * 2 : (u - 0.5) * 2;
          var bx = u <= 0.5 ? sw[0] + (sw[2] - sw[0]) * half : sw[2] + (sw[4] - sw[2]) * half;
          var by = (u <= 0.5 ? sw[1] + (sw[3] - sw[1]) * half : sw[3] + (sw[5] - sw[3]) * half) + Math.sin(half * Math.PI) * 9.5;
          var isCran = (bi % 5 === 2);
          svgEl('circle', { cx: bx.toFixed(1), cy: (by + (rnd() - 0.5) * 0.9).toFixed(1), r: isCran ? '2.0' : (2.1 + (bi % 2) * 0.35).toFixed(2), fill: isCran ? 'url(#tree-cran)' : 'url(#tree-pop)' }, decorSvg);
        }
      }

      var PASSES = [[364, 526, 92, 506, 16, 10], [104, 462, 346, 444, 15, 9], [328, 398, 124, 382, 13, 8], [140, 336, 310, 320, 12, 7], [294, 274, 160, 260, 10, 6], [174, 214, 278, 200, 8, 5], [262, 156, 202, 122, 6, 3]];
      var ornLayer = el('div', 'tree-ornaments', '', root);
      var lightsLayer = el('div', 'tree-lights', '', root);
      var COLORS = ['gold', 'mint', 'red'], flares = [], wirePts = [];
      for (var p = 0; p < PASSES.length; p++) {
        var gp = PASSES[p];
        for (var j = 0; j < gp[5]; j++) {
          var tN = gp[5] === 1 ? 0.5 : j / (gp[5] - 1);
          var lx = gp[0] + (gp[2] - gp[0]) * tN, ly = gp[1] + (gp[3] - gp[1]) * tN + Math.sin(tN * Math.PI) * gp[4];
          wirePts.push([lx, ly - 3]);
          var bulb = el('span', 'tree-bulb tree-bulb--' + COLORS[flares.length % 3], 'left:' + lx.toFixed(1) + 'px;top:' + ly.toFixed(1) + 'px;', lightsLayer);
          el('span', 'tree-bulb-socket', '', bulb);
          el('span', 'tree-bulb-core', 'animation-duration:' + (2.0 + rnd() * 1.9).toFixed(2) + 's;animation-delay:-' + (0.12 + rnd() * 4.1).toFixed(2) + 's;', bulb);
          flares.push(el('span', 'tree-bulb-flare', '', bulb));
        }
      }

      var wireD = 'M ' + wirePts[0][0].toFixed(1) + ' ' + wirePts[0][1].toFixed(1);
      for (var wIdx = 1; wIdx < wirePts.length; wIdx++) {
        var prv = wirePts[wIdx - 1], cur = wirePts[wIdx];
        wireD += ' Q ' + ((prv[0] + cur[0]) * 0.5).toFixed(1) + ' ' + ((prv[1] + cur[1]) * 0.5 + (Math.abs(cur[0] - prv[0]) > 45 ? -4 : 2.6)).toFixed(1) + ' ' + cur[0].toFixed(1) + ' ' + cur[1].toFixed(1);
      }
      svgEl('path', { d: wireD, fill: 'none', stroke: '#071711', 'stroke-width': '1.55', 'stroke-linecap': 'round' }, decorSvg);
      svgEl('path', { d: wireD, fill: 'none', stroke: 'rgba(182,226,232,0.22)', 'stroke-width': '0.55', transform: 'translate(0,-0.5)' }, decorSvg);

      var BALLS = [
        [72, 544, 20, 'red'], [152, 544, 22, 'gold'], [284, 506, 19, 'pearl'], [382, 542, 21, 'mint'],
        [90, 480, 19, 'pearl'], [184, 444, 20, 'red'], [308, 476, 18, 'gold'], [142, 416, 18, 'mint'],
        [268, 380, 19, 'red'], [350, 416, 17, 'pearl'], [124, 354, 17, 'gold'], [270, 350, 16, 'mint'],
        [188, 256, 16, 'red'], [306, 294, 15, 'gold'], [248, 176, 14, 'pearl']
      ];
      for (var ob = 0; ob < BALLS.length; ob++) {
        var bd = BALLS[ob];
        el('span', 'tree-ball-cap', '', el('div', 'tree-ball tree-ball--' + bd[3], 'left:' + bd[0] + 'px;top:' + bd[1] + 'px;width:' + bd[2] + 'px;height:' + bd[2] + 'px;', ornLayer));
      }
      var MINTS = [[214, 512, 18, 14], [352, 472, 17, -22], [210, 384, 17, 32], [252, 266, 15, -12]];
      for (var pm = 0; pm < MINTS.length; pm++) makePeppermint(MINTS[pm][0], MINTS[pm][1], MINTS[pm][2], MINTS[pm][3], ornLayer);
      makeCandyCane(128, 456, -12, false, ornLayer);
      makeCandyCane(294, 330, 13, true, ornLayer);

      var baseLayer = el('div', 'tree-base', '', root);
      var GIFTS = [
        { x: 92, y: 566, w: 54, h: 60, rot: -3.5, bg: 'linear-gradient(115deg,#d82a3e 0%,#a81829 58%,#6e0c18 100%)', rib: 'linear-gradient(90deg,#ffe596,#ebae2a)', bow: '#f5be3d', snow: true },
        { x: 294, y: 572, w: 66, h: 54, rot: 2.5, bg: 'linear-gradient(115deg,#2c8c68 0%,#196147 58%,#0d382a 100%)', rib: 'linear-gradient(90deg,#fff9e6,#e4cfa4)', bow: '#f7ebd0', snow: true },
        { x: 136, y: 585, w: 48, h: 44, rot: 1.8, bg: 'linear-gradient(115deg,#8c3674 0%,#632050 60%,#3e1132 100%)', rib: 'linear-gradient(90deg,#aefce0,#4cd6a5)', bow: '#66e3b5', snow: false },
        { x: 266, y: 588, w: 46, h: 42, rot: -2.2, bg: 'repeating-linear-gradient(135deg,#3b6e9e 0px,#3b6e9e 6px,#2b537c 6px,#2b537c 12px)', rib: 'linear-gradient(90deg,#ffe596,#e5a624)', bow: '#f4bc3c', snow: false },
        { x: 108, y: 604, w: 42, h: 31, rot: -1.5, bg: 'linear-gradient(115deg,#f0b643 0%,#c9881c 62%,#8c580a 100%)', rib: 'linear-gradient(90deg,#ff6a7a,#c91d32)', bow: '#db253b', snow: true }
      ];
      for (var gi = 0; gi < GIFTS.length; gi++) {
        var gc = GIFTS[gi];
        var gBox = el('div', 'tree-gift', 'left:' + gc.x + 'px;top:' + gc.y + 'px;width:' + gc.w + 'px;height:' + gc.h + 'px;transform:rotate(' + gc.rot + 'deg);background:' + gc.bg + ';', baseLayer);
        el('div', 'tree-gift-rib-h', 'background:' + gc.rib + ';', gBox);
        el('div', 'tree-gift-lid', '', gBox);
        el('div', 'tree-gift-rib-v', 'background:' + gc.rib + ';', gBox);
        el('div', 'tree-gift-bow', 'background:' + gc.rib + ';color:' + gc.bow + ';', gBox);
        if (gc.snow) el('div', 'tree-gift-snow', '', gBox);
      }
      makeDrumAndReindeer(baseLayer);

      var frontSnow = svgEl('svg', { viewBox: '0 0 450 650', class: 'tree-snow-front' }, root);
      svgEl('path', { d: 'M72 634 Q106 624 144 632 Q182 627 216 634 Q256 625 298 633 Q338 622 378 634 Q320 644 226 644 Q134 644 72 634 Z', fill: '#e6f0fd', opacity: '0.95' }, frontSnow);
      svgEl('path', { d: 'M78 633 Q108 625 142 631 M224 633 Q258 626 294 632', fill: 'none', stroke: '#ffffff', 'stroke-width': '2', 'stroke-linecap': 'round' }, frontSnow);

      var topper = el('div', 'tree-topper', '', root);
      el('div', 'tree-star-cast', '', topper);
      el('div', 'tree-star-halo', '', topper);
      var starBurst = el('div', 'tree-star-burst', '', topper);
      var raysEl = el('div', 'tree-rays', '', topper);
      var rCls = ['v', 'h', 'd1', 'd2'];
      for (var rc = 0; rc < 4; rc++) el('div', 'tree-ray tree-ray--' + rCls[rc], '', raysEl);
      var starBtn = el('div', 'tree-star', '', topper);
      makeStarSvg(starBtn);
      el('div', 'tree-star-core', '', starBtn);

      var fastSpin = false;
      starBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        fastSpin = !fastSpin;
        raysEl.classList.toggle('tree-rays--fast', fastSpin);
        if (raysEl.getAnimations) {
          var anims = raysEl.getAnimations();
          for (var a = 0; a < anims.length; a++) {
            try { anims[a].playbackRate = fastSpin ? 5.5 : 1; } catch (e) {}
          }
        }
        try {
          if (ctx && ctx.audio) {
            ctx.audio.chord(fastSpin ? [1046.5, 1318.51, 1567.98, 2093.0] : [1567.98, 1318.51, 1046.5], 0.38, { type: 'sine', gain: 0.058, spread: 0.065 });
          }
        } catch (e) {}
      });

      var chaseMs = -1, CHASE_DUR = 2500;
      root.addEventListener('click', function () {
        chaseMs = 0;
        try {
          if (ctx && ctx.audio) {
            var arp = [523.25, 659.25, 783.99, 987.77, 1046.5, 1174.66, 1318.51, 1567.98];
            ctx.audio.noise(0.14, { freq: 2400, gain: 0.025 });
            for (var n = 0; n < arp.length; n++) ctx.audio.note(arp[n], 0.30, { type: 'triangle', gain: 0.07, delay: n * 0.135 });
            ctx.audio.chord([523.25, 659.25, 783.99, 1174.66, 1567.98], 0.92, { type: 'sine', gain: 0.05, delay: 1.12, spread: 0.055 });
          }
        } catch (e) {}
      });

      if (ctx && typeof ctx.onTick === 'function') {
        ctx.onTick(function (dtMs) {
          if (chaseMs < 0) return;
          chaseMs += dtMs;
          var p = chaseMs / CHASE_DUR;
          if (p >= 1) {
            chaseMs = -1;
            for (var z = 0; z < flares.length; z++) {
              flares[z].style.opacity = '0';
              flares[z].style.transform = 'scale(0.6)';
            }
            starBurst.style.opacity = '0';
            starBurst.style.transform = 'scale(0.7)';
            return;
          }
          var fadeOut = p > 0.78 ? (1 - (p - 0.78) / 0.22) : 1;
          if (ctx.reducedMotion) {
            var calm = Math.sin(p * Math.PI) * 0.75;
            for (var m = 0; m < flares.length; m++) flares[m].style.opacity = calm.toFixed(3);
            starBurst.style.opacity = (calm * 0.8).toFixed(3);
            return;
          }
          var front = -0.10 + (p / 0.84) * 1.24, total = flares.length - 1;
          for (var i = 0; i <= total; i++) {
            var diff = front - (i / total);
            var wave = Math.exp(-(diff * diff) / (diff < 0 ? 0.0048 : 0.029)) * fadeOut;
            if (wave < 0.008) {
              flares[i].style.opacity = '0';
            } else {
              flares[i].style.opacity = wave.toFixed(3);
              flares[i].style.transform = 'scale(' + (0.65 + wave * 1.45).toFixed(3) + ')';
            }
          }
          var sDiff = front - 1.02, sBurst = Math.exp(-(sDiff * sDiff) / 0.022) * fadeOut;
          starBurst.style.opacity = sBurst < 0.01 ? '0' : sBurst.toFixed(3);
          starBurst.style.transform = 'scale(' + (0.72 + sBurst * 0.62).toFixed(3) + ')';
        });
      }

      return root;
    }
  });
})();
