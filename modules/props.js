/* Gingerbread Village — props plot (street dressing, lampposts, candy canes, gifts, mailbox, wafer fence, pebbles). */
(function () {
  'use strict';

  var STYLE_ID = 'props-styles';
  var GRAIN_URI = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='96' height='96' filter='url(%23g)' opacity='0.35'/></svg>\")";

  var CSS = [
    '.props-root { position:absolute; left:0px; bottom:140px; width:1600px; height:330px; z-index:6; pointer-events:none; overflow:visible; }',
    '.props-shadow {',
    '  position:absolute; border-radius:50%; pointer-events:none; filter:blur(3.2px);',
    '  background:radial-gradient(ellipse at 40% 46%, rgba(16,28,62,0.28) 0%, rgba(20,36,76,0.21) 52%, rgba(20,36,76,0) 78%);',
    '  transform:rotate(15deg) skewX(12deg);',
    '}',
    '.props-contact {',
    '  position:absolute; border-radius:50%; pointer-events:none; filter:blur(1.4px);',
    '  background:radial-gradient(ellipse at 50% 50%, rgba(14,22,48,0.34) 0%, rgba(18,30,64,0.14) 58%, transparent 78%);',
    '}',
    '.props-snow-mound {',
    '  position:absolute; border-radius:60% 60% 45% 45%; pointer-events:none;',
    '  background:linear-gradient(180deg, #ffffff 0%, #eef5ff 58%, #cbdaf2 100%);',
    '  box-shadow:inset 0 2px 3px rgba(255,255,255,0.95), 0 2px 4px rgba(24,40,82,0.18);',
    '}',

    /* ---- Candy Canes ---- */
    '.props-cane-slot { position:absolute; bottom:7px; pointer-events:auto; cursor:pointer; outline:none; }',
    '.props-cane {',
    '  position:relative; width:100%; height:100%; transform-origin:50% 56%; will-change:transform;',
    '  transform:rotate(var(--props-lean, 0deg)); transition:filter 0.2s ease;',
    '  filter:drop-shadow(1px 3px 3px rgba(20,14,34,0.28));',
    '}',
    '.props-cane-slot:hover .props-cane { filter:drop-shadow(0 0 8px rgba(255,220,185,0.48)) drop-shadow(1px 3px 3px rgba(20,14,34,0.3)); }',
    '.props-cane.props-is-spinning { animation:props-cane-spin 0.76s cubic-bezier(0.24,0.82,0.32,1) forwards; }',
    '.props-cane.props-is-pulsing { animation:props-cane-pulse 0.42s ease-out forwards; }',
    '@keyframes props-cane-spin {',
    '  0% { transform:rotate(var(--props-lean, 0deg)) scale(1); }',
    '  16% { transform:rotate(calc(var(--props-lean, 0deg) - 14deg)) translateY(-5px) scale(1.04); }',
    '  70% { transform:rotate(calc(var(--props-lean, 0deg) + 378deg)) translateY(-3px) scale(1.03); }',
    '  86% { transform:rotate(calc(var(--props-lean, 0deg) + 355deg)) translateY(0px) scale(1); }',
    '  100% { transform:rotate(calc(var(--props-lean, 0deg) + 360deg)) scale(1); }',
    '}',
    '@keyframes props-cane-pulse {',
    '  0%, 100% { transform:rotate(var(--props-lean, 0deg)) scale(1); }',
    '  45% { transform:rotate(var(--props-lean, 0deg)) translateY(-4px) scale(1.06); }',
    '}',
    '.props-cane-arch { position:absolute; left:0; top:0; width:100%; overflow:hidden; }',
    '.props-cane-stem, .props-cane-tip { position:absolute; }',
    '.props-cane-svg { position:absolute; inset:0; width:100%; height:100%; overflow:visible; pointer-events:none; }',
    '.props-cane-cap {',
    '  position:absolute; top:-3px; height:8px; border-radius:9px 9px 5px 5px;',
    '  background:linear-gradient(180deg, #ffffff 0%, #eaf2ff 68%, #c6d7f2 100%);',
    '  box-shadow:0 1px 2px rgba(24,32,68,0.22);',
    '}',

    /* ---- Black Licorice Lampposts ---- */
    '.props-lamp-slot { position:absolute; bottom:7px; width:34px; pointer-events:auto; cursor:pointer; outline:none; }',
    '.props-lamp-cone {',
    '  position:absolute; left:-58px; top:26px; width:150px; pointer-events:none; mix-blend-mode:screen; filter:blur(9px);',
    '  background:linear-gradient(180deg, rgba(255,208,122,0.35) 0%, rgba(255,178,92,0.17) 54%, rgba(255,162,78,0) 100%);',
    '  clip-path:polygon(41% 0%, 59% 0%, 100% 100%, 0% 100%); transition:opacity 0.22s ease; will-change:opacity,transform;',
    '}',
    '.props-lamp-pool {',
    '  position:absolute; left:-46px; bottom:-18px; width:128px; height:34px; border-radius:50%; pointer-events:none;',
    '  background:radial-gradient(ellipse at 50% 50%, rgba(255,208,128,0.52) 0%, rgba(255,168,86,0.22) 52%, transparent 76%);',
    '  mix-blend-mode:screen; transition:opacity 0.22s ease; will-change:opacity;',
    '}',
    '.props-lamp-halo {',
    '  position:absolute; left:-58px; top:-50px; width:150px; height:150px; border-radius:50%; pointer-events:none;',
    '  background:radial-gradient(circle, rgba(255,224,148,0.66) 0%, rgba(255,172,84,0.30) 34%, rgba(255,128,54,0.10) 58%, transparent 75%);',
    '  filter:blur(4px); mix-blend-mode:screen; transition:opacity 0.22s ease; will-change:opacity,transform;',
    '}',
    '.props-lamp-post {',
    '  position:absolute; left:12px; bottom:0; width:10px; top:40px; border-radius:3px;',
    '  background:linear-gradient(90deg, rgba(10,8,16,0.72) 0%, rgba(255,255,255,0.24) 30%, rgba(92,76,118,0.18) 54%, rgba(6,5,10,0.85) 100%),',
    '    repeating-linear-gradient(-28deg, #0b0910 0 4px, #292238 4px 6.5px, #473c5e 6.5px 7.6px, #120f1c 7.6px 10px);',
    '  box-shadow:inset 1px 0 1px rgba(255,224,190,0.18), 1px 0 3px rgba(8,10,24,0.45);',
    '}',
    '.props-lamp-base {',
    '  position:absolute; left:6px; bottom:0; width:22px; height:24px; border-radius:5px 5px 3px 3px;',
    '  background:linear-gradient(90deg, #0c0a12 0%, #3a314c 30%, #1c1828 65%, #08070d 100%);',
    '  box-shadow:inset 0 2px 1px rgba(255,232,200,0.24), inset 0 9px 0 rgba(18,14,26,0.55);',
    '}',
    '.props-lamp-collar { position:absolute; left:9px; bottom:22px; width:16px; height:6px; border-radius:99px; background:linear-gradient(90deg, #120e1a, #4e4266 34%, #181322); }',
    '.props-lamp-bar { position:absolute; left:4px; top:43px; width:26px; height:4px; border-radius:3px; background:linear-gradient(180deg, #4b3f63 0%, #171321 60%, #09070e 100%); }',
    '.props-lamp-head { position:absolute; left:3px; top:6px; width:28px; height:36px; }',
    '.props-lamp-head::before {',
    '  content:""; position:absolute; left:-34px; top:-28px; width:96px; height:96px; border-radius:50%; pointer-events:none;',
    '  background:radial-gradient(circle, rgba(255,214,132,0.55) 0%, rgba(255,156,72,0.22) 42%, transparent 72%);',
    '  filter:blur(5px); mix-blend-mode:screen; transition:opacity 0.22s ease;',
    '}',
    '.props-lamp-glass {',
    '  position:absolute; left:3px; top:9px; width:22px; height:23px; clip-path:polygon(8% 0%, 92% 0%, 82% 100%, 18% 100%);',
    '  background:radial-gradient(circle at 50% 48%, #fffef4 0%, #ffe694 34%, #ffa23a 70%, #cf5314 100%);',
    '  box-shadow:0 0 18px 4px rgba(255,190,96,0.82), 0 0 44px 13px rgba(255,144,58,0.38);',
    '  transition:background 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;',
    '}',
    '.props-lamp-roof {',
    '  position:absolute; left:0; top:2px; width:28px; height:10px; clip-path:polygon(50% 0%, 100% 82%, 92% 100%, 8% 100%, 0% 82%);',
    '  background:linear-gradient(90deg, #14111e 0%, #483d60 36%, #1b1628 76%, #0a0810 100%);',
    '}',
    '.props-lamp-snow {',
    '  position:absolute; left:1px; top:-1px; width:26px; height:8px; border-radius:12px 12px 5px 5px;',
    '  background:linear-gradient(180deg, #ffffff 0%, #e7f0fd 68%, #c2d4ef 100%); box-shadow:0 1px 2px rgba(15,22,48,0.28);',
    '}',
    '.props-lamp-svg { position:absolute; left:-2px; top:-4px; width:38px; height:62px; overflow:visible; pointer-events:none; }',
    '.props-lamp-slot.props-is-off .props-lamp-halo, .props-lamp-slot.props-is-off .props-lamp-cone,',
    '.props-lamp-slot.props-is-off .props-lamp-pool, .props-lamp-slot.props-is-off .props-lamp-head::before { opacity:0 !important; }',
    '.props-lamp-slot.props-is-off .props-lamp-glass {',
    '  background:linear-gradient(160deg, #546288 0%, #2b324c 52%, #1d2036 100%);',
    '  box-shadow:inset 0 0 5px rgba(190,214,255,0.28);',
    '}',
    '.props-lamp-slot.props-is-flickering .props-lamp-glass, .props-lamp-slot.props-is-flickering .props-lamp-halo,',
    '.props-lamp-slot.props-is-flickering .props-lamp-cone { animation:props-lamp-flicker 0.26s steps(2, end); }',
    '@keyframes props-lamp-flicker { 0%{opacity:0.15;} 28%{opacity:0.95;} 56%{opacity:0.08;} 80%{opacity:0.85;} 100%{opacity:1;} }',

    /* ---- Gifts, Candy Bowl, Cookie Plate, Bundle ---- */
    '.props-gift {',
    '  position:absolute; border-radius:3px; background-image:' + GRAIN_URI + '; background-blend-mode:soft-light;',
    '  box-shadow:inset 2px 2px 3px rgba(255,255,255,0.36), inset -3px -3px 5px rgba(12,8,24,0.44), 0 2px 4px rgba(16,22,48,0.26);',
    '}',
    '.props-gift-lid {',
    '  position:absolute; left:-2px; right:-2px; top:-1px; height:7px; border-radius:3px; background:inherit;',
    '  box-shadow:0 2px 3px rgba(10,8,22,0.36), inset 0 1.5px 2px rgba(255,255,255,0.48);',
    '}',
    '.props-gift-rv { position:absolute; top:-1px; bottom:0; left:50%; width:6px; transform:translateX(-50%); box-shadow:inset 1px 0 1px rgba(255,255,255,0.55), 0 0 2px rgba(0,0,0,0.22); }',
    '.props-gift-rh { position:absolute; left:0; right:0; top:52%; height:5px; transform:translateY(-50%); box-shadow:inset 0 1px 1px rgba(255,255,255,0.5), 0 1px 2px rgba(0,0,0,0.2); }',
    '.props-gift-bow { position:absolute; left:50%; top:-9px; width:18px; height:10px; transform:translateX(-50%); }',
    '.props-gift-loop-l, .props-gift-loop-r { position:absolute; top:1px; width:9px; height:8px; border-radius:50% 50% 20% 50%; box-shadow:inset 1px 1px 2px rgba(255,255,255,0.68), 0 1px 2px rgba(14,10,24,0.32); }',
    '.props-gift-loop-l { left:0; transform:rotate(-18deg); }',
    '.props-gift-loop-r { right:0; border-radius:50% 50% 50% 20%; transform:rotate(18deg); }',
    '.props-gift-knot { position:absolute; left:50%; top:3px; width:5px; height:5px; border-radius:50%; transform:translateX(-50%); box-shadow:inset 1px 1px 1px rgba(255,255,255,0.7), 0 1px 2px rgba(0,0,0,0.35); }',
    '.props-bowl-wrap { position:absolute; width:38px; height:30px; }',
    '.props-bowl {',
    '  position:absolute; left:1px; bottom:0; width:36px; height:16px; border-radius:3px 3px 16px 16px;',
    '  background:radial-gradient(circle at 32% 28%, #ffffff 0%, #f5efe6 46%, #d2c6bc 82%, #a89992 100%);',
    '  box-shadow:inset 2px 2px 4px rgba(255,255,255,0.9), inset -3px -3px 5px rgba(62,52,74,0.34), 0 2px 3px rgba(14,22,48,0.26);',
    '}',
    '.props-bowl-stripe { position:absolute; left:2px; right:2px; top:3px; height:2.5px; border-radius:2px; background:linear-gradient(90deg, #b8293d, #e85066 42%, #8e1b2c); }',
    '.props-gumdrop {',
    '  position:absolute; width:11px; height:11px; border-radius:48% 48% 28% 28%;',
    '  box-shadow:inset 2px 2px 2px rgba(255,255,255,0.76), inset -2px -2px 3px rgba(20,8,30,0.35), 0 1px 1.5px rgba(18,12,30,0.25);',
    '}',
    '.props-gumdrop::after { content:""; position:absolute; left:3px; top:2px; width:2px; height:2px; border-radius:50%; background:rgba(255,255,255,0.88); box-shadow:4px 2px 0 rgba(255,255,255,0.55); }',
    '.props-plate-wrap { position:absolute; width:44px; height:22px; }',
    '.props-plate {',
    '  position:absolute; left:0; bottom:0; width:44px; height:14px; border-radius:50%;',
    '  background:radial-gradient(ellipse at 44% 38%, #fffdf9 0%, #f4ece2 54%, #cfc2b8 84%, #a59894 100%);',
    '  box-shadow:inset 0 1.5px 2px rgba(255,255,255,0.95), inset 0 -2px 3px rgba(74,62,78,0.35), 0 2px 3px rgba(16,24,52,0.26);',
    '}',
    '.props-cookie {',
    '  position:absolute; border-radius:50%;',
    '  background:radial-gradient(circle at 36% 32%, #d88b48 0%, #a95a24 62%, #723610 100%);',
    '  box-shadow:inset 1px 1.5px 2px rgba(255,224,176,0.55), 0 1.5px 2px rgba(32,16,8,0.38);',
    '}',
    '.props-crumb { position:absolute; border-radius:50%; background:#9a4e1e; }',
    '.props-bundle { position:absolute; width:34px; height:38px; }',
    '.props-peppermint {',
    '  position:absolute; width:13px; height:11px; border-radius:50%;',
    '  background:radial-gradient(circle at 35% 30%, rgba(255,255,255,0.8), transparent 44%), repeating-conic-gradient(#fff9f2 0deg 30deg, #dc1f2e 30deg 60deg);',
    '  box-shadow:inset -1px -2px 2px rgba(68,10,18,0.4), 0 1.5px 2px rgba(16,24,52,0.28);',
    '}',

    /* ---- Wafer-Stick Fence & Snow-Covered Mailbox ---- */
    '.props-fence { position:absolute; left:964px; bottom:7px; width:62px; height:52px; }',
    '.props-fence-rail {',
    '  position:absolute; left:1px; right:1px; height:6px; border-radius:3px;',
    '  background:linear-gradient(180deg, #cf7e3e 0%, #9b5120 62%, #6d3410 100%);',
    '  box-shadow:inset 0 1px 1px rgba(255,226,186,0.5), 0 1.5px 2px rgba(24,14,8,0.36);',
    '}',
    '.props-wafer {',
    '  position:absolute; bottom:0; width:8px; border-radius:4px 4px 2px 2px; box-shadow:1px 1px 2px rgba(20,16,36,0.3);',
    '  background:linear-gradient(90deg, rgba(84,42,14,0.45) 0%, rgba(255,246,224,0.5) 32%, transparent 58%, rgba(62,28,8,0.5) 100%),',
    '    repeating-linear-gradient(-32deg, #f4d3a4 0 4.5px, #d89d5b 4.5px 6px, #6e3715 6px 8.2px, #ecc088 8.2px 9.5px);',
    '}',
    '.props-wafer-snow { position:absolute; left:-1px; top:-3px; width:10px; height:6px; border-radius:6px 6px 3px 3px; background:linear-gradient(180deg, #ffffff 0%, #dde9fb 100%); }',
    '.props-icing-dab { position:absolute; width:6px; height:4px; border-radius:50%; background:radial-gradient(circle at 40% 35%, #ffffff, #dce8f8); }',
    '.props-mailbox { position:absolute; left:1084px; bottom:7px; width:34px; height:86px; transform:rotate(-1.4deg); transform-origin:50% 100%; }',
    '.props-mb-post {',
    '  position:absolute; left:13px; bottom:0; width:8px; height:58px; border-radius:2px;',
    '  background:linear-gradient(90deg, #4c2914 0%, #874c27 32%, #5e3318 70%, #381c0c 100%);',
    '  box-shadow:inset 1px 0 1px rgba(255,210,168,0.25), 1px 1px 3px rgba(14,18,40,0.35);',
    '}',
    '.props-mb-brace { position:absolute; left:7px; top:28px; width:10px; height:4px; border-radius:2px; background:#6a391b; transform:rotate(36deg); }',
    '.props-mb-box {',
    '  position:absolute; left:1px; top:6px; width:32px; height:23px; border-radius:11px 11px 3px 3px;',
    '  background:linear-gradient(180deg, #ff5d6a 0%, #d41e2e 45%, #8c101d 88%, #5e0912 100%);',
    '  box-shadow:inset 0 2px 3px rgba(255,214,214,0.45), 0 3px 4px rgba(16,16,38,0.36);',
    '}',
    '.props-mb-mouth { position:absolute; left:0; top:4px; width:9px; height:17px; border-radius:7px 3px 2px 2px; background:linear-gradient(180deg, #280812 0%, #4d1320 100%); box-shadow:inset 1px 1px 3px rgba(0,0,0,0.65); }',
    '.props-mb-door { position:absolute; left:-5px; top:15px; width:8px; height:12px; border-radius:4px 4px 2px 2px; background:linear-gradient(135deg, #e22838, #830f1b); transform-origin:100% 100%; transform:rotate(-52deg); box-shadow:0 1px 2px rgba(12,12,28,0.35); }',
    '.props-mb-letter {',
    '  position:absolute; left:-7px; top:12px; width:15px; height:10px; border-radius:1.5px; transform:rotate(-14deg);',
    '  background:linear-gradient(155deg, #fffdf7 0%, #f4e6cf 68%, #dec7a6 100%); box-shadow:0 1.5px 2px rgba(18,12,28,0.38);',
    '}',
    '.props-mb-letter::before { content:""; position:absolute; inset:0; background:linear-gradient(32deg, transparent 47%, rgba(168,132,96,0.5) 49%, transparent 52%), linear-gradient(-32deg, transparent 47%, rgba(168,132,96,0.5) 49%, transparent 52%); }',
    '.props-mb-snow {',
    '  position:absolute; left:0; top:2px; width:33px; height:10px; border-radius:12px 12px 5px 6px;',
    '  background:linear-gradient(180deg, #ffffff 0%, #eaf2ff 66%, #c6d7f0 100%); box-shadow:0 1.5px 2px rgba(18,28,60,0.24);',
    '}',
    '.props-mb-snow::after { content:""; position:absolute; right:5px; bottom:-4px; width:3px; height:5px; border-radius:0 0 2px 2px; background:linear-gradient(180deg, #e8f2ff, #bcd2f2); box-shadow:-11px -1px 0 -0.5px #d7e6fb; }',
    '.props-mb-flag { position:absolute; left:22px; top:0; width:3px; height:17px; border-radius:2px; background:linear-gradient(90deg, #ffe38e, #d48c28); }',
    '.props-mb-flag-pennant { position:absolute; left:24px; top:0; width:7px; height:5px; border-radius:1px 2px 2px 1px; background:linear-gradient(135deg, #ffb940, #df5c1e); }',

    /* ---- Rounded Path Pebbles ---- */
    '.props-pebble {',
    '  position:absolute; border-radius:52% 48% 46% 54% / 58% 56% 44% 42%;',
    '  box-shadow:inset 1.5px 1.5px 2px rgba(255,255,255,0.6), inset -1.5px -2px 2.5px rgba(14,18,38,0.48);',
    '}',
    '.props-pebble::before {',
    '  content:""; position:absolute; left:3px; bottom:-3px; width:108%; height:75%; border-radius:50%; z-index:-1;',
    '  background:rgba(18,30,64,0.25); filter:blur(1.8px); transform:rotate(14deg);',
    '}'
  ].join('\n');

  function el(tag, cls, cssText) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (cssText) node.style.cssText = cssText;
    return node;
  }

  function addShadow(host, left, bottom, w, h, contactW) {
    host.appendChild(el('div', 'props-shadow',
      'left:' + left + 'px;bottom:' + bottom + 'px;width:' + w + 'px;height:' + h + 'px;'));
    if (contactW) {
      host.appendChild(el('div', 'props-contact',
        'left:' + (left - 3) + 'px;bottom:' + (bottom + 2) + 'px;width:' + contactW + 'px;height:' + Math.max(5, Math.round(h * 0.45)) + 'px;'));
    }
  }

  function makeCandyCane(cfg, ctx) {
    var slot = el('div', 'props-cane-slot',
      'left:' + cfg.x + 'px;width:' + cfg.w + 'px;height:' + cfg.h + 'px;');
    slot.setAttribute('role', 'button');
    slot.setAttribute('tabindex', '0');
    slot.setAttribute('aria-label', 'Candy cane');

    addShadow(slot, Math.round(cfg.stemX - 2), -6, Math.round(cfg.w * 1.18), 11, cfg.t + 8);

    var cane = el('div', 'props-cane');
    cane.style.setProperty('--props-lean', cfg.lean + 'deg');

    var R = cfg.w / 2;
    var r = R - cfg.t;
    var maskGrad = 'radial-gradient(circle at 50% 100%, transparent 0 ' + (r - 0.5).toFixed(1) + 'px, #000 ' + (r + 0.4).toFixed(1) + 'px ' + (R - 0.4).toFixed(1) + 'px, transparent ' + (R + 0.4).toFixed(1) + 'px)';
    var archShade = 'radial-gradient(circle at 50% 100%, transparent ' + r.toFixed(1) + 'px, rgba(68,8,18,0.45) ' + (r + 1.4).toFixed(1) + 'px, rgba(255,255,255,0.12) ' + (r + cfg.t * 0.42).toFixed(1) + 'px, rgba(255,255,255,0.82) ' + (r + cfg.t * 0.68).toFixed(1) + 'px, rgba(72,10,20,0.42) ' + (R - 0.4).toFixed(1) + 'px)';
    var archStripes = 'repeating-conic-gradient(from -98deg at 50% 100%, #fffaf2 0deg 19deg, #ecd8c8 19deg 21.5deg, #df1e2c 21.5deg 39deg, #960d18 39deg 43deg)';

    var arch = el('div', 'props-cane-arch',
      'height:' + (R + 0.6).toFixed(1) + 'px;background:' + archShade + ',' + archStripes + ';-webkit-mask-image:' + maskGrad + ';mask-image:' + maskGrad + ';');

    var tubeShadeRight = 'linear-gradient(90deg, rgba(68,8,18,0.46) 0%, rgba(255,210,195,0.08) 32%, rgba(255,255,255,0.84) 68%, rgba(74,10,20,0.42) 100%)';
    var tubeShadeLeft = 'linear-gradient(90deg, rgba(74,10,20,0.42) 0%, rgba(255,255,255,0.82) 30%, rgba(255,210,195,0.08) 66%, rgba(68,8,18,0.46) 100%)';
    var diagStripes = 'repeating-linear-gradient(-34deg, #fffaf2 0 7px, #ecd8c8 7px 8.3px, #df1e2c 8.3px 15.6px, #960d18 15.6px 17.2px)';

    var stemLeft = cfg.hookLeft ? (cfg.w - cfg.t) : 0;
    var tipLeft = cfg.hookLeft ? 0 : (cfg.w - cfg.t);
    var stemShade = cfg.hookLeft ? tubeShadeRight : tubeShadeLeft;
    var tipShade = cfg.hookLeft ? tubeShadeLeft : tubeShadeRight;

    var stem = el('div', 'props-cane-stem',
      'left:' + stemLeft + 'px;top:' + R.toFixed(1) + 'px;width:' + cfg.t + 'px;height:' + (cfg.h - R).toFixed(1) + 'px;border-radius:0 0 5px 5px;background:' + stemShade + ',' + diagStripes + ';');
    var tip = el('div', 'props-cane-tip',
      'left:' + tipLeft + 'px;top:' + R.toFixed(1) + 'px;width:' + cfg.t + 'px;height:' + cfg.tipH + 'px;border-radius:0 0 ' + (cfg.t / 2).toFixed(1) + 'px ' + (cfg.t / 2).toFixed(1) + 'px;background:' + tipShade + ',' + diagStripes + ';');
    var cap = el('div', 'props-cane-cap',
      'left:' + Math.round(cfg.w * 0.22) + 'px;width:' + Math.round(cfg.w * 0.56) + 'px;');

    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'props-cane-svg');
    svg.setAttribute('viewBox', '0 0 ' + cfg.w + ' ' + cfg.h);
    var hx1 = cfg.hookLeft ? (cfg.t * 0.32) : (cfg.w - cfg.t * 0.32);
    var hx2 = cfg.hookLeft ? (cfg.w - cfg.t * 0.32) : (cfg.t * 0.32);
    var sweep = cfg.hookLeft ? 1 : 0;
    var hr = Math.abs(hx2 - hx1) / 2;
    var spec = document.createElementNS(svgNS, 'path');
    spec.setAttribute('d', 'M ' + hx1.toFixed(1) + ' ' + (R + cfg.tipH - 4).toFixed(1) + ' L ' + hx1.toFixed(1) + ' ' + R.toFixed(1) + ' A ' + hr.toFixed(1) + ' ' + hr.toFixed(1) + ' 0 0 ' + sweep + ' ' + hx2.toFixed(1) + ' ' + R.toFixed(1) + ' L ' + hx2.toFixed(1) + ' ' + (cfg.h - 5).toFixed(1));
    spec.setAttribute('fill', 'none');
    spec.setAttribute('stroke', 'rgba(255,255,255,0.68)');
    spec.setAttribute('stroke-width', '1.9');
    spec.setAttribute('stroke-linecap', 'round');
    svg.appendChild(spec);

    if (cfg.bow) {
      var bx = stemLeft + cfg.t / 2;
      var by = R + 22;
      var bow = document.createElementNS(svgNS, 'path');
      bow.setAttribute('d', 'M ' + bx + ' ' + by + ' C ' + (bx - 11) + ' ' + (by - 7) + ', ' + (bx - 11) + ' ' + (by + 7) + ', ' + bx + ' ' + by + ' C ' + (bx + 11) + ' ' + (by - 7) + ', ' + (bx + 11) + ' ' + (by + 7) + ', ' + bx + ' ' + by + ' M ' + (bx - 2) + ' ' + (by + 1) + ' L ' + (bx - 6) + ' ' + (by + 11) + ' M ' + (bx + 2) + ' ' + (by + 1) + ' L ' + (bx + 6) + ' ' + (by + 10));
      bow.setAttribute('fill', cfg.bow);
      bow.setAttribute('stroke', cfg.bow);
      bow.setAttribute('stroke-width', '2.2');
      bow.setAttribute('stroke-linecap', 'round');
      svg.appendChild(bow);
    }

    cane.appendChild(arch);
    cane.appendChild(stem);
    cane.appendChild(tip);
    cane.appendChild(svg);
    cane.appendChild(cap);
    slot.appendChild(cane);
    slot.appendChild(el('div', 'props-snow-mound',
      'left:' + (stemLeft - 4) + 'px;bottom:-3px;width:' + (cfg.t + 8) + 'px;height:7px;'));

    function triggerSpin(ev) {
      if (ev.type === 'keydown' && ev.key !== 'Enter' && ev.key !== ' ') return;
      if (ev.type === 'keydown') ev.preventDefault();
      var cls = (ctx && ctx.reducedMotion) ? 'props-is-pulsing' : 'props-is-spinning';
      cane.classList.remove('props-is-spinning', 'props-is-pulsing');
      void cane.offsetWidth;
      cane.classList.add(cls);
      try {
        if (ctx && ctx.audio && ctx.audio.note) {
          ctx.audio.note(cfg.notes[0], 0.20, { type: 'triangle', gain: 0.11, delay: 0 });
          ctx.audio.note(cfg.notes[1], 0.32, { type: 'triangle', gain: 0.12, delay: 0.11 });
        }
      } catch (e) { /* audio must never throw */ }
    }
    cane.addEventListener('animationend', function () {
      cane.classList.remove('props-is-spinning', 'props-is-pulsing');
    });
    slot.addEventListener('click', triggerSpin);
    slot.addEventListener('keydown', triggerSpin);
    return slot;
  }

  function makeLamppost(cfg, ctx, lampStates) {
    var slot = el('div', 'props-lamp-slot', 'left:' + cfg.x + 'px;height:' + cfg.h + 'px;');
    slot.setAttribute('role', 'button');
    slot.setAttribute('tabindex', '0');
    slot.setAttribute('aria-label', 'Licorice lamppost');

    addShadow(slot, 12, -8, 48, 12, 26);
    var pool = el('div', 'props-lamp-pool');
    var cone = el('div', 'props-lamp-cone', 'height:' + (cfg.h - 14) + 'px;');
    var halo = el('div', 'props-lamp-halo');
    var post = el('div', 'props-lamp-post');
    var base = el('div', 'props-lamp-base');
    var collar = el('div', 'props-lamp-collar');
    var bar = el('div', 'props-lamp-bar');
    var head = el('div', 'props-lamp-head');
    var glass = el('div', 'props-lamp-glass');
    var roof = el('div', 'props-lamp-roof');
    var snow = el('div', 'props-lamp-snow');

    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'props-lamp-svg');
    svg.setAttribute('viewBox', '0 0 38 62');
    svg.innerHTML =
      '<path d="M19 1 L19 7 M8 14 L10 36 M29 14 L27 36 M18.5 14 L18.5 36 M9 36 L28 36" stroke="#161221" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M9 48 C9 54, 14 54, 15 50 M29 48 C29 54, 24 54, 23 50" fill="none" stroke="#2c243d" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M8 12 L9.5 18 L11 12 Z M26 12 L27.2 17 L28.5 12 Z" fill="#dceafa" opacity="0.9"/>';

    head.appendChild(glass);
    head.appendChild(roof);
    head.appendChild(snow);
    slot.appendChild(pool);
    slot.appendChild(cone);
    slot.appendChild(halo);
    slot.appendChild(post);
    slot.appendChild(base);
    slot.appendChild(collar);
    slot.appendChild(bar);
    slot.appendChild(head);
    slot.appendChild(svg);
    slot.appendChild(el('div', 'props-snow-mound', 'left:3px;bottom:-3px;width:28px;height:8px;'));

    var state = { on: true, phase: cfg.phase, halo: halo, cone: cone, pool: pool, glass: glass };
    lampStates.push(state);

    function toggleLamp(ev) {
      if (ev.type === 'keydown' && ev.key !== 'Enter' && ev.key !== ' ') return;
      if (ev.type === 'keydown') ev.preventDefault();
      state.on = !state.on;
      slot.classList.remove('props-is-flickering');
      void slot.offsetWidth;
      slot.classList.add('props-is-flickering');
      slot.classList.toggle('props-is-off', !state.on);
      try {
        if (ctx && ctx.audio) {
          if (ctx.audio.noise) ctx.audio.noise(0.06, { freq: state.on ? 1950 : 920, gain: 0.045 });
          if (ctx.audio.note) ctx.audio.note(state.on ? 587.3 : 329.6, 0.15, { type: 'sine', gain: 0.07, delay: 0.03 });
        }
      } catch (e) { /* audio must never throw */ }
    }
    slot.addEventListener('animationend', function () {
      slot.classList.remove('props-is-flickering');
    });
    slot.addEventListener('click', toggleLamp);
    slot.addEventListener('keydown', toggleLamp);
    return slot;
  }

  function addGift(host, x, bottom, w, h, wrapGrad, ribGrad, bowColor) {
    addShadow(host, x + 4, bottom - 4, w + 10, 9, w + 2);
    var box = el('div', 'props-gift',
      'left:' + x + 'px;bottom:' + bottom + 'px;width:' + w + 'px;height:' + h + 'px;background-color:#a02030;background-image:' + GRAIN_URI + ',' + wrapGrad + ';');
    var lid = el('div', 'props-gift-lid', 'background:' + wrapGrad + ';');
    var rv = el('div', 'props-gift-rv', 'background:' + ribGrad + ';');
    var rh = el('div', 'props-gift-rh', 'background:' + ribGrad + ';');
    var bow = el('div', 'props-gift-bow');
    bow.appendChild(el('div', 'props-gift-loop-l', 'background:' + bowColor + ';'));
    bow.appendChild(el('div', 'props-gift-loop-r', 'background:' + bowColor + ';'));
    bow.appendChild(el('div', 'props-gift-knot', 'background:' + bowColor + ';'));
    box.appendChild(rh);
    box.appendChild(lid);
    box.appendChild(rv);
    box.appendChild(bow);
    host.appendChild(box);
  }

  function addGumdropBowl(host, x, bottom) {
    addShadow(host, x + 5, bottom - 4, 42, 10, 34);
    var wrap = el('div', 'props-bowl-wrap', 'left:' + x + 'px;bottom:' + bottom + 'px;');
    var drops = [
      { l: 5, b: 12, c: 'radial-gradient(circle at 35% 30%, #ff8ca0, #e01e42 68%, #8f0c24)' },
      { l: 14, b: 14, c: 'radial-gradient(circle at 35% 30%, #98f7a8, #2cb84b 68%, #146b28)' },
      { l: 22, b: 12, c: 'radial-gradient(circle at 35% 30%, #ffe680, #f09b18 68%, #9e5408)' },
      { l: 9, b: 18, c: 'radial-gradient(circle at 35% 30%, #dab0ff, #8838d8 68%, #4b1882)' },
      { l: 18, b: 18, c: 'radial-gradient(circle at 35% 30%, #ffb56b, #ef5a1a 68%, #962b08)' },
      { l: 13, b: 21, c: 'radial-gradient(circle at 35% 30%, #ff9ec6, #df2878 68%, #861046)' }
    ];
    drops.forEach(function (d) {
      wrap.appendChild(el('div', 'props-gumdrop', 'left:' + d.l + 'px;bottom:' + d.b + 'px;background:' + d.c + ';'));
    });
    var bowl = el('div', 'props-bowl');
    bowl.appendChild(el('div', 'props-bowl-stripe'));
    wrap.appendChild(bowl);
    host.appendChild(wrap);
  }

  function addCookiePlate(host, x, bottom) {
    addShadow(host, x + 5, bottom - 3, 46, 9, 38);
    var wrap = el('div', 'props-plate-wrap', 'left:' + x + 'px;bottom:' + bottom + 'px;');
    wrap.appendChild(el('div', 'props-plate'));
    wrap.appendChild(el('div', 'props-cookie', 'left:7px;bottom:5px;width:15px;height:11px;'));
    wrap.appendChild(el('div', 'props-cookie', 'left:19px;bottom:6px;width:16px;height:12px;background:radial-gradient(circle at 36% 30%, #eab268 0%, #bd7430 65%, #844816 100%);'));
    var topCookie = el('div', 'props-cookie', 'left:13px;bottom:9px;width:14px;height:10px;border-radius:46%;border:1.5px solid #fff8ee;');
    topCookie.appendChild(el('div', 'props-crumb', 'left:4.5px;top:2.5px;width:3px;height:3px;background:#e02438;'));
    wrap.appendChild(topCookie);
    wrap.appendChild(el('div', 'props-crumb', 'left:35px;bottom:5px;width:2.5px;height:2px;'));
    wrap.appendChild(el('div', 'props-crumb', 'left:41px;bottom:1px;width:3px;height:2px;'));
    wrap.appendChild(el('div', 'props-crumb', 'left:4px;bottom:1px;width:2px;height:2px;'));
    host.appendChild(wrap);
  }

  function addCaneBundle(host, x, bottom) {
    addShadow(host, x + 4, bottom - 3, 34, 9, 24);
    var wrap = el('div', 'props-bundle', 'left:' + x + 'px;bottom:' + bottom + 'px;');
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'props-cane-svg');
    svg.setAttribute('viewBox', '0 0 34 38');
    svg.innerHTML =
      '<defs><pattern id="props-mini-stripe" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">' +
      '<rect width="3" height="6" fill="#fffaf2"/><rect x="3" width="3" height="6" fill="#d91e2c"/></pattern></defs>' +
      '<g stroke="url(#props-mini-stripe)" stroke-width="5" fill="none" stroke-linecap="round">' +
      '<path d="M9 13 A4.5 4.5 0 0 1 18 13 L18 35" transform="rotate(-15 17 24)"/>' +
      '<path d="M16 11 A4.5 4.5 0 0 1 25 11 L25 35" transform="rotate(14 19 24)"/>' +
      '<path d="M12 9 A4.5 4.5 0 0 1 21 9 L21 36"/>' +
      '</g>' +
      '<ellipse cx="14" cy="23" rx="4.5" ry="2.5" fill="#1f7a44" transform="rotate(-24 14 23)"/>' +
      '<ellipse cx="22" cy="23" rx="4.5" ry="2.5" fill="#258f50" transform="rotate(24 22 23)"/>' +
      '<path d="M12 24 C8 20, 8 28, 17 24 C26 20, 26 28, 22 24" stroke="#d81b2c" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<circle cx="17" cy="24" r="2.6" fill="#ff4d5e"/>';
    wrap.appendChild(svg);
    host.appendChild(wrap);
  }

  function addFenceAndMailbox(host) {
    /* Short wafer-stick fence section (x: 964..1026, low in front of snowman) */
    var fence = el('div', 'props-fence');
    addShadow(fence, 4, -5, 64, 10, 56);
    fence.appendChild(el('div', 'props-fence-rail', 'bottom:13px;'));
    fence.appendChild(el('div', 'props-fence-rail', 'bottom:31px;'));
    var heights = [47, 50, 48, 51, 46, 49];
    var leans = [-0.8, 0.6, -0.4, 3.4, -1.0, 0.8];
    for (var i = 0; i < 6; i++) {
      var px = 2 + i * 10;
      var w = el('div', 'props-wafer',
        'left:' + px + 'px;height:' + heights[i] + 'px;transform:rotate(' + leans[i] + 'deg);transform-origin:50% 100%;');
      w.appendChild(el('div', 'props-wafer-snow'));
      fence.appendChild(w);
      fence.appendChild(el('div', 'props-icing-dab', 'left:' + (px + 1) + 'px;bottom:32px;'));
      fence.appendChild(el('div', 'props-icing-dab', 'left:' + (px + 1) + 'px;bottom:14px;'));
    }
    fence.appendChild(el('div', 'props-snow-mound', 'left:-2px;bottom:-3px;width:66px;height:6px;'));
    host.appendChild(fence);

    /* Snow-covered mailbox on a post with tiny letter sticking out (x: 1084..1118) */
    var mb = el('div', 'props-mailbox');
    addShadow(mb, 11, -7, 36, 10, 18);
    mb.appendChild(el('div', 'props-mb-post'));
    mb.appendChild(el('div', 'props-mb-brace'));
    var box = el('div', 'props-mb-box');
    box.appendChild(el('div', 'props-mb-mouth'));
    mb.appendChild(box);
    var letter = el('div', 'props-mb-letter');
    letter.appendChild(el('div', 'props-crumb', 'left:6px;top:4px;width:3.5px;height:3.5px;background:#c91d2e;'));
    mb.appendChild(letter);
    mb.appendChild(el('div', 'props-mb-door'));
    mb.appendChild(el('div', 'props-mb-snow'));
    mb.appendChild(el('div', 'props-mb-flag'));
    mb.appendChild(el('div', 'props-mb-flag-pennant'));
    mb.appendChild(el('div', 'props-snow-mound', 'left:8px;bottom:-3px;width:18px;height:7px;'));
    host.appendChild(mb);
  }

  function addPebbles(host) {
    var tones = [
      'radial-gradient(circle at 35% 28%, #c9d4e8 0%, #6d7b99 58%, #3c4660 100%)',
      'radial-gradient(circle at 35% 28%, #d7b9a2 0%, #7d5846 58%, #472e24 100%)',
      'radial-gradient(circle at 35% 28%, #dde6f5 0%, #8694b2 55%, #4a5572 100%)'
    ];
    var list = [
      [10, -14, 11, 7, 0], [26, -24, 13, 8, 1], [62, -22, 10, 6, 2], [77, -14, 12, 7, 0],
      [505, -15, 10, 6, 2], [524, -30, 13, 8, 0], [546, -14, 11, 7, 1],
      [945, -14, 12, 7, 0], [960, -21, 14, 8, 1], [977, -27, 11, 7, 2],
      [993, -32, 15, 9, 0], [1012, -35, 12, 7, 1], [1030, -37, 13, 8, 2],
      [1050, -36, 11, 7, 0], [1068, -33, 14, 8, 1], [1085, -28, 12, 7, 2],
      [1100, -22, 13, 8, 0], [1111, -15, 9, 6, 1],
      [1574, -18, 12, 7, 2], [1588, -12, 10, 6, 0]
    ];
    list.forEach(function (p) {
      host.appendChild(el('div', 'props-pebble',
        'left:' + p[0] + 'px;bottom:' + p[1] + 'px;width:' + p[2] + 'px;height:' + p[3] + 'px;background:' + tones[p[4]] + ';'));
    });
  }

  window.VILLAGE.register({
    id: 'props',
    mount: function (ctx) {
      if (!document.getElementById(STYLE_ID)) {
        var style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = CSS;
        document.head.appendChild(style);
      }

      var root = el('div', 'props-root');
      var lampStates = [];

      /* Rhythm across street gaps: tall candy cane, low gifts, tall lamppost, gap */
      root.appendChild(makeLamppost({ x: 54, h: 206, phase: 0.0 }, ctx, lampStates));
      root.appendChild(makeLamppost({ x: 501, h: 198, phase: 2.1 }, ctx, lampStates));

      /* 4 Candy Canes of varied height (94..166px), alternating lean (-, +, -, +) */
      root.appendChild(makeCandyCane({
        x: 16, w: 36, h: 158, t: 12, tipH: 17, stemX: 24, hookLeft: true, lean: -6.5,
        bow: '#228b52', notes: [1046.5, 1568.0]
      }, ctx));
      root.appendChild(makeCandyCane({
        x: 522, w: 32, h: 130, t: 11, tipH: 15, stemX: 0, hookLeft: false, lean: 5.5,
        bow: null, notes: [1174.7, 1760.0]
      }, ctx));
      root.appendChild(makeCandyCane({
        x: 948, w: 28, h: 94, t: 10, tipH: 13, stemX: 18, hookLeft: true, lean: -6.0,
        bow: '#e09f2d', notes: [1318.5, 1975.5]
      }, ctx));
      root.appendChild(makeCandyCane({
        x: 1571, w: 24, h: 166, t: 9, tipH: 15, stemX: 15, hookLeft: true, lean: 4.5,
        bow: '#228b52', notes: [1568.0, 2349.3]
      }, ctx));

      /* Wafer fence + Snow-covered mailbox (940-1120) */
      addFenceAndMailbox(root);

      /* Cluster 1 (0-90): glossy ruby & emerald wrapped gift boxes + peppermint */
      addGift(root, 18, 7, 32, 34,
        'linear-gradient(135deg, #ff5d6e 0%, #cf1b2e 52%, #7d0c19 100%)',
        'linear-gradient(90deg, #fff2b2, #e2a434, #9c6612)', '#f2b949');
      addGift(root, 36, -22, 24, 22,
        'linear-gradient(135deg, #48cf92 0%, #187d50 54%, #0c452b 100%)',
        'linear-gradient(90deg, #fffaf0, #e6d5bd, #b89e7e)', '#e0283c');
      addShadow(root, 17, -25, 16, 7, 12);
      root.appendChild(el('div', 'props-peppermint', 'left:15px;bottom:-22px;'));

      /* Cluster 2 (500-560): candy-cane bundle + royal plum wrapped gift */
      addCaneBundle(root, 502, -32);
      addGift(root, 533, -24, 24, 22,
        'linear-gradient(135deg, #c278eb 0%, #712b9c 55%, #3d125c 100%)',
        'linear-gradient(90deg, #fff3b8, #dfa234, #996410)', '#f4be4e');

      /* Cluster 3 (940-1120, low in front of snowman): teal gift + bowl of gumdrops + plate of cookies */
      addGift(root, 1052, 7, 28, 28,
        'linear-gradient(135deg, #52d6de 0%, #197f90 55%, #0c4654 100%)',
        'linear-gradient(90deg, #ffd6de, #e03c5c, #8e1630)', '#f04364');
      addGumdropBowl(root, 996, -28);
      addCookiePlate(root, 1036, -32);

      /* Winding path edge of small rounded pebbles */
      addPebbles(root);

      /* Subtle lantern flicker via supervisor frame clock */
      if (ctx && typeof ctx.onTick === 'function' && !ctx.reducedMotion) {
        ctx.onTick(function (dtMs, elapsedMs) {
          var t = elapsedMs * 0.001;
          for (var i = 0; i < lampStates.length; i++) {
            var s = lampStates[i];
            if (!s.on) continue;
            var p = s.phase;
            var w = Math.sin(t * 2.4 + p) * 0.032 + Math.sin(t * 6.3 + p * 1.7) * 0.018 + Math.sin(t * 13.1 + p) * 0.010;
            var op = (0.94 + w).toFixed(3);
            var sc = (1 + w * 0.45).toFixed(3);
            s.halo.style.opacity = op;
            s.halo.style.transform = 'scale(' + sc + ')';
            s.cone.style.opacity = (0.92 + w * 1.1).toFixed(3);
            s.pool.style.opacity = (0.92 + w).toFixed(3);
            s.glass.style.opacity = (0.97 + w * 0.4).toFixed(3);
          }
        });
      }

      return root;
    }
  });
})();
