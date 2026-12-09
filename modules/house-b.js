(function () {
  'use strict';

  var STYLE_ID = 'house-b-styles';
  var GRAIN_URI = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'%3E%3Cfilter id='house-b-n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.92' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0.35 0 0 0 0.12 0 0.22 0 0 0.05 0 0 0.12 0 0.01 0 0 0 0.55 0'/%3E%3C/filter%3E%3Crect width='96' height='96' filter='url(%23house-b-n)'/%3E%3C/svg%3E\")";

  var CSS = [
    '.house-b-root { position: absolute; left: 560px; bottom: 140px; width: 380px; height: 300px; z-index: 10; pointer-events: auto; overflow: visible; user-select: none; -webkit-user-select: none; }',
    '.house-b-svg { display: block; width: 100%; height: 100%; overflow: visible; }',

    /* Ground cast shadows & warm snow bounce */
    '.house-b-ground-fx { position: absolute; left: 0; bottom: -16px; width: 380px; height: 36px; pointer-events: none; z-index: 1; }',
    '.house-b-ao { position: absolute; border-radius: 50%; background: radial-gradient(50% 50% at 50% 50%, rgba(34, 48, 86, 0.46) 0%, rgba(56, 78, 126, 0.22) 58%, transparent 100%); }',
    '.house-b-ao--c1 { left: 4px; bottom: 8px; width: 210px; height: 22px; }',
    '.house-b-ao--c2 { left: 214px; bottom: 10px; width: 162px; height: 20px; }',
    '.house-b-snow-glow { position: absolute; border-radius: 50%; mix-blend-mode: screen; will-change: opacity; }',
    '.house-b-snow-glow--c1 { left: 12px; bottom: 0; width: 152px; height: 30px; background: radial-gradient(50% 50% at 46% 50%, rgba(255, 194, 108, 0.55), rgba(255, 152, 72, 0.18) 62%, transparent 100%); }',
    '.house-b-snow-glow--c2 { left: 226px; bottom: 2px; width: 148px; height: 26px; background: radial-gradient(50% 50% at 42% 50%, rgba(255, 198, 118, 0.42), rgba(182, 224, 255, 0.18) 65%, transparent 100%); }',

    /* Cottage 1: left (~200x240), single-storey, warm ivory #FFF6E8, flat-ish licorice roof */
    '.house-b-c1 { position: absolute; left: 10px; bottom: 4px; width: 200px; height: 240px; z-index: 3; cursor: pointer; }',
    '.house-b-c1-chimney {',
    '  position: absolute; left: 36px; bottom: 174px; width: 28px; height: 42px;',
    '  transform: rotate(-8.5deg); transform-origin: 50% 100%; border-radius: 3px 3px 0 0;',
    '  background: linear-gradient(90deg, rgba(255, 214, 168, 0.16) 0%, transparent 28%, rgba(32, 12, 4, 0.42) 100%),',
    '    repeating-linear-gradient(0deg, #6d3618 0px, #6d3618 8px, #cfa982 8px, #cfa982 9.5px), linear-gradient(180deg, #5a2b12, #7b3f1d);',
    '  box-shadow: inset 0 3px 5px rgba(24, 8, 2, 0.55), 2px 3px 6px rgba(14, 10, 24, 0.38);',
    '}',
    '.house-b-c1-chimney-cap {',
    '  position: absolute; left: -4px; top: -6px; width: 36px; height: 12px; border-radius: 8px 9px 5px 6px;',
    '  background: linear-gradient(180deg, #ffffff 0%, #fff6e8 58%, #dfd0c0 100%);',
    '  box-shadow: 0 2px 3px rgba(38, 16, 6, 0.35), inset 0 -2px 3px rgba(168, 152, 142, 0.45);',
    '}',
    '.house-b-smoke { position: absolute; left: 26px; bottom: 210px; width: 58px; height: 82px; pointer-events: none; }',
    '.house-b-smoke-curl { position: absolute; inset: 0; transform-origin: 35% 95%; will-change: transform, opacity; }',
    '.house-b-smoke-wisp {',
    '  position: absolute; left: 16px; bottom: 4px; width: 14px; height: 14px; border-radius: 50%;',
    '  background: radial-gradient(circle at 40% 40%, rgba(255, 246, 236, 0.52), rgba(214, 218, 242, 0.18) 58%, transparent 76%);',
    '  will-change: transform, opacity;',
    '}',
    '.house-b-c1-wall {',
    '  position: absolute; left: 11px; bottom: 0; width: 178px; height: 132px; border-radius: 4px 4px 2px 2px;',
    '  background-color: #844520;',
    '  background-image: ' + GRAIN_URI + ',',
    '    radial-gradient(95px 85px at 34% 52%, rgba(255, 184, 98, 0.28), transparent 72%),',
    '    linear-gradient(90deg, #9c572c 0%, #8b4922 18%, #7b3e1b 76%, #5c2b10 100%),',
    '    linear-gradient(180deg, #54250c 0%, transparent 16%, transparent 84%, #471e09 100%);',
    '  background-blend-mode: soft-light, screen, normal, normal;',
    '  box-shadow: inset 0 8px 12px rgba(34, 12, 3, 0.55), inset 2px 0 0 rgba(255, 212, 162, 0.22),',
    '    inset -5px 0 10px rgba(32, 11, 3, 0.45), 0 4px 12px rgba(8, 10, 26, 0.45);',
    '}',
    '.house-b-c1-piping {',
    '  position: absolute; top: 8px; bottom: 6px; width: 4px; border-radius: 3px;',
    '  background: repeating-linear-gradient(180deg, #fff6e8 0px, #fff6e8 5px, rgba(255, 246, 232, 0.25) 5px, rgba(255, 246, 232, 0.25) 8px);',
    '  box-shadow: 1px 1px 2px rgba(40, 16, 4, 0.35);',
    '}',
    '.house-b-c1-piping--l { left: 5px; }',
    '.house-b-c1-piping--r { right: 13px; }',
    '.house-b-crumbs-wall { position: absolute; inset: 0; pointer-events: none; }',
    '.house-b-c1-roof { position: absolute; left: 0; bottom: 120px; width: 200px; height: 66px; pointer-events: none; }',
    '.house-b-c1-drips { position: absolute; left: 8px; bottom: 112px; width: 184px; height: 18px; pointer-events: none; }',
    '.house-b-c1-halo {',
    '  position: absolute; left: 6px; bottom: 20px; width: 108px; height: 108px; border-radius: 50%;',
    '  background: radial-gradient(circle, rgba(255, 198, 104, 0.46) 0%, rgba(255, 148, 62, 0.18) 48%, transparent 72%);',
    '  pointer-events: none; will-change: opacity, transform;',
    '}',
    '.house-b-c1-win {',
    '  position: absolute; left: 26px; bottom: 38px; width: 68px; height: 68px; border-radius: 50%; background: #3d1908;',
    '  box-shadow: 0 0 0 4.5px #fff6e8, 0 0 0 6px rgba(68, 28, 8, 0.45), 0 3px 6px rgba(32, 12, 4, 0.5), 0 0 22px rgba(255, 182, 84, 0.55);',
    '}',
    '.house-b-c1-win-glow {',
    '  position: absolute; inset: 2px; border-radius: 50%; overflow: hidden;',
    '  background: radial-gradient(circle at 46% 42%, #fffef0 0%, #ffe699 30%, #f9ab40 66%, #c45414 100%);',
    '  box-shadow: inset 0 2px 8px rgba(120, 38, 4, 0.45); will-change: opacity, transform;',
    '}',
    '.house-b-c1-win-sill-snow {',
    '  position: absolute; left: 34px; bottom: 31px; width: 52px; height: 11px; border-radius: 6px 6px 8px 8px;',
    '  background: linear-gradient(180deg, #ffffff 0%, #fff6e8 55%, #ccd9ef 100%);',
    '  box-shadow: 0 2px 3px rgba(36, 14, 4, 0.35); pointer-events: none;',
    '}',
    '.house-b-c1-door {',
    '  position: absolute; left: 116px; bottom: 0; width: 44px; height: 72px; border-radius: 22px 22px 2px 2px;',
    '  background: linear-gradient(180deg, rgba(255, 206, 118, 0) 86%, rgba(255, 204, 112, 0.55) 100%),',
    '    repeating-linear-gradient(90deg, #4b2310 0px, #4b2310 9px, #351608 9px, #351608 10.5px);',
    '  box-shadow: 0 0 0 4px #fff6e8, 0 2px 6px rgba(30, 10, 3, 0.52), inset 0 4px 8px rgba(18, 6, 2, 0.65);',
    '}',
    '.house-b-c1-knob {',
    '  position: absolute; right: 7px; top: 38px; width: 6px; height: 6px; border-radius: 50%;',
    '  background: radial-gradient(circle at 35% 35%, #fff8d6, #f0b23a 65%, #9c6210 100%); box-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);',
    '}',
    '.house-b-c1-door-snow { position: absolute; left: 112px; bottom: 69px; width: 52px; height: 12px; pointer-events: none; }',
    '.house-b-c1-star { position: absolute; left: 126px; bottom: 84px; width: 24px; height: 24px; transform: rotate(-7deg); pointer-events: none; filter: drop-shadow(0 2px 2px rgba(40, 16, 4, 0.45)); }',
    '.house-b-c1-pipe { position: absolute; left: 173px; bottom: 1px; width: 20px; height: 126px; transform: rotate(2.7deg); transform-origin: 50% 0%; pointer-events: none; }',

    /* Cottage 2: right (~152x206), taller/narrower A-frame, cooler #F2F6FF frosting, lean-to sugar-glass greenhouse */
    '.house-b-c2 { position: absolute; left: 220px; bottom: 6px; width: 152px; height: 206px; z-index: 2; cursor: pointer; }',
    '.house-b-c2-body {',
    '  position: absolute; left: 10px; bottom: 0; width: 92px; height: 192px;',
    '  clip-path: polygon(50% 0%, 100% 54%, 100% 100%, 0% 100%, 0% 54%);',
    '  background-color: #703b21;',
    '  background-image: ' + GRAIN_URI + ',',
    '    radial-gradient(64px 64px at 50% 34%, rgba(255, 192, 108, 0.28), transparent 72%),',
    '    linear-gradient(90deg, #86492a 0%, #713c21 45%, #552a15 100%);',
    '  background-blend-mode: soft-light, screen, normal;',
    '  box-shadow: inset 0 -10px 18px rgba(26, 10, 4, 0.5);',
    '}',
    '.house-b-c2-belt-drips { position: absolute; left: 12px; bottom: 78px; width: 88px; height: 12px; pointer-events: none; }',
    '.house-b-c2-halo {',
    '  position: absolute; left: 18px; bottom: 92px; width: 76px; height: 76px; border-radius: 50%;',
    '  background: radial-gradient(circle, rgba(255, 196, 108, 0.46) 0%, rgba(255, 152, 72, 0.16) 52%, transparent 74%);',
    '  pointer-events: none; will-change: opacity, transform;',
    '}',
    '.house-b-c2-gable-win {',
    '  position: absolute; left: 38px; bottom: 110px; width: 36px; height: 36px; border-radius: 50%; background: #351608;',
    '  box-shadow: 0 0 0 3.5px #f2f6ff, 0 2px 5px rgba(24, 10, 6, 0.5), 0 0 18px rgba(255, 188, 92, 0.55);',
    '}',
    '.house-b-c2-win-glow {',
    '  position: absolute; inset: 2px; border-radius: 50%; overflow: hidden;',
    '  background: radial-gradient(circle at 48% 42%, #fffef2 0%, #ffe28c 34%, #f49b34 70%, #b84910 100%);',
    '  will-change: opacity, transform;',
    '}',
    '.house-b-c2-win-snow {',
    '  position: absolute; left: 41px; bottom: 105px; width: 30px; height: 8px; border-radius: 5px 5px 7px 7px;',
    '  background: linear-gradient(180deg, #ffffff, #f2f6ff 55%, #bfd2ee 100%); box-shadow: 0 2px 2px rgba(24, 12, 8, 0.32); pointer-events: none;',
    '}',
    '.house-b-c2-door {',
    '  position: absolute; left: 22px; bottom: 0; width: 30px; height: 56px; border-radius: 15px 15px 2px 2px;',
    '  background: linear-gradient(180deg, transparent 84%, rgba(255, 206, 122, 0.5) 100%),',
    '    repeating-linear-gradient(90deg, #432013 0px, #432013 7px, #2f140b 7px, #2f140b 8.5px);',
    '  box-shadow: 0 0 0 3.2px #f2f6ff, 0 2px 5px rgba(20, 8, 4, 0.5), inset 0 3px 6px rgba(12, 4, 2, 0.65);',
    '}',
    '.house-b-c2-peep {',
    '  position: absolute; left: 10px; top: 12px; width: 10px; height: 10px; transform: rotate(45deg); border-radius: 1.5px;',
    '  background: radial-gradient(circle, #fff7d4, #f5a638 75%); box-shadow: 0 0 0 1.8px #f2f6ff, 0 0 8px rgba(255, 190, 96, 0.7); will-change: opacity;',
    '}',
    '.house-b-c2-knob { position: absolute; right: 5px; top: 31px; width: 5px; height: 5px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #ffffff, #cbd9f2 65%, #7589ad 100%); }',
    '.house-b-c2-door-snow { position: absolute; left: 19px; bottom: 53px; width: 36px; height: 10px; border-radius: 8px 8px 4px 4px; background: linear-gradient(180deg, #ffffff, #f2f6ff 58%, #c2d4f0 100%); pointer-events: none; }',
    '.house-b-c2-plaque { position: absolute; left: 63px; bottom: 24px; width: 24px; height: 30px; border-radius: 4px; background: rgba(54, 24, 12, 0.45); border: 2px solid #f2f6ff; box-shadow: 0 2px 3px rgba(22, 10, 6, 0.35); }',
    '.house-b-c2-plaque-snow { position: absolute; left: -3px; top: -5px; width: 26px; height: 6px; border-radius: 4px; background: linear-gradient(180deg, #ffffff, #dce8fb); }',

    /* Lean-to greenhouse */
    '.house-b-gh { position: absolute; left: 98px; bottom: 0; width: 52px; height: 92px; }',
    '.house-b-gh-base { position: absolute; left: 0; bottom: 0; width: 50px; height: 22px; border-radius: 0 2px 2px 0; background: linear-gradient(90deg, #6b371e, #522713); box-shadow: inset 0 2px 4px rgba(20, 8, 2, 0.5); }',
    '.house-b-gh-glow {',
    '  position: absolute; left: 2px; bottom: 20px; width: 46px; height: 64px; clip-path: polygon(0% 0%, 100% 34%, 100% 100%, 0% 100%);',
    '  background: radial-gradient(28px 34px at 42% 68%, rgba(255, 224, 146, 0.56), rgba(180, 232, 224, 0.20) 62%, rgba(140, 190, 240, 0.08) 100%); will-change: opacity;',
    '}',
    '.house-b-gh-glass {',
    '  position: absolute; left: 0; bottom: 20px; width: 50px; height: 68px; clip-path: polygon(0% 0%, 100% 34%, 100% 100%, 0% 100%);',
    '  background: linear-gradient(135deg, rgba(242, 246, 255, 0.44) 0%, rgba(196, 224, 255, 0.20) 42%, rgba(242, 246, 255, 0.36) 54%, rgba(156, 198, 246, 0.16) 100%);',
    '  box-shadow: inset 0 0 10px rgba(232, 244, 255, 0.38);',
    '}',
    '.house-b-gh-frame { position: absolute; inset: 0; pointer-events: none; }',
    '.house-b-c2-roof { position: absolute; left: -4px; bottom: 52px; width: 120px; height: 156px; pointer-events: none; }',

    /* Foreground drifts, shared path, tiny gingerbread person, wafer-stick fence */
    '.house-b-drifts { position: absolute; left: -4px; bottom: -6px; width: 388px; height: 36px; z-index: 4; pointer-events: none; }',
    '.house-b-path { position: absolute; left: 108px; bottom: -14px; width: 178px; height: 34px; z-index: 5; pointer-events: none; }',
    '.house-b-person { position: absolute; left: 94px; bottom: 2px; width: 28px; height: 32px; padding: 4px 3px 0 3px; z-index: 6; cursor: pointer; transform-origin: 50% 100%; will-change: transform; }',
    '.house-b-person-shadow { position: absolute; left: 98px; bottom: 0; width: 20px; height: 5px; border-radius: 50%; background: rgba(38, 52, 92, 0.38); z-index: 5; pointer-events: none; }',
    '.house-b-fence { position: absolute; left: 12px; bottom: -10px; width: 254px; height: 44px; z-index: 7; pointer-events: none; }',

    /* Candle flicker & hop easter-egg keyframes */
    '@keyframes house-b-candle-a {',
    '  0% { opacity: 1; transform: scale(1); } 7% { opacity: 0.42; transform: scale(0.97); } 14% { opacity: 0.96; transform: scale(1.02); }',
    '  22% { opacity: 0.34; transform: scale(0.96); } 31% { opacity: 1; transform: scale(1.03); } 41% { opacity: 0.58; transform: scale(0.98); }',
    '  50% { opacity: 0.88; transform: scale(1.01); } 61% { opacity: 0.39; transform: scale(0.97); } 73% { opacity: 0.98; transform: scale(1.02); }',
    '  84% { opacity: 0.68; transform: scale(0.99); } 93% { opacity: 1.03; transform: scale(1.01); } 100% { opacity: 1; transform: scale(1); }',
    '}',
    '@keyframes house-b-candle-b {',
    '  0% { opacity: 1; transform: scale(1); } 8% { opacity: 0.38; transform: scale(0.97); } 16% { opacity: 0.94; transform: scale(1.02); }',
    '  25% { opacity: 0.31; transform: scale(0.96); } 35% { opacity: 1; transform: scale(1.03); } 45% { opacity: 0.52; transform: scale(0.98); }',
    '  56% { opacity: 0.91; transform: scale(1.01); } 66% { opacity: 0.41; transform: scale(0.97); } 77% { opacity: 0.97; transform: scale(1.02); }',
    '  88% { opacity: 0.72; transform: scale(0.99); } 100% { opacity: 1; transform: scale(1); }',
    '}',
    '.house-b-c1.house-b-flicker-a .house-b-c1-win-glow, .house-b-c1.house-b-flicker-a .house-b-c1-halo, .house-b-snow-glow--c1.house-b-flicker-a { animation: house-b-candle-a 1.5s linear 1; }',
    '.house-b-c1.house-b-flicker-b .house-b-c1-win-glow, .house-b-c1.house-b-flicker-b .house-b-c1-halo, .house-b-snow-glow--c1.house-b-flicker-b { animation: house-b-candle-b 1.5s linear 1; }',
    '.house-b-c2.house-b-flicker-a .house-b-c2-win-glow, .house-b-c2.house-b-flicker-a .house-b-c2-halo, .house-b-c2.house-b-flicker-a .house-b-c2-peep, .house-b-c2.house-b-flicker-a .house-b-gh-glow, .house-b-snow-glow--c2.house-b-flicker-a { animation: house-b-candle-a 1.5s linear 1; }',
    '.house-b-c2.house-b-flicker-b .house-b-c2-win-glow, .house-b-c2.house-b-flicker-b .house-b-c2-halo, .house-b-c2.house-b-flicker-b .house-b-c2-peep, .house-b-c2.house-b-flicker-b .house-b-gh-glow, .house-b-snow-glow--c2.house-b-flicker-b { animation: house-b-candle-b 1.5s linear 1; }',
    '@keyframes house-b-hop-a { 0% { transform: translateY(0); } 15% { transform: translateY(1.5px); } 48% { transform: translateY(-13px); } 80% { transform: translateY(0.8px); } 100% { transform: translateY(0); } }',
    '@keyframes house-b-hop-b { 0% { transform: translateY(0); } 15% { transform: translateY(1.5px); } 48% { transform: translateY(-13px); } 80% { transform: translateY(0.8px); } 100% { transform: translateY(0); } }',
    '.house-b-person.house-b-hop-a { animation: house-b-hop-a 380ms cubic-bezier(0.28, 0.84, 0.42, 1) 1; }',
    '.house-b-person.house-b-hop-b { animation: house-b-hop-b 380ms cubic-bezier(0.28, 0.84, 0.42, 1) 1; }'
  ].join('\n');

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  function buildLicoriceRoofSVG() {
    var rows = [
      { y: 12, x1: 15, x2: 185, h: 15, n: 10 },
      { y: 24, x1: 10, x2: 190, h: 15, n: 11 },
      { y: 36, x1: 5,  x2: 195, h: 15, n: 11 },
      { y: 48, x1: 0,  x2: 200, h: 16, n: 12 }
    ];
    var parts = [
      '<svg class="house-b-svg" viewBox="0 0 200 66" aria-hidden="true"><defs>',
      '<linearGradient id="house-b-lic" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#141018"/><stop offset="38%" stop-color="#312638"/><stop offset="78%" stop-color="#18121d"/><stop offset="100%" stop-color="#0e0a12"/></linearGradient>',
      '<linearGradient id="house-b-snow1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="56%" stop-color="#fff6e8"/><stop offset="100%" stop-color="#cfdcf2"/></linearGradient>',
      '</defs><polygon points="16,13 184,13 200,62 0,62" fill="#120d16"/>'
    ];
    for (var r = 0; r < rows.length; r++) {
      var row = rows[r];
      var w = row.x2 - row.x1;
      var tw = w / row.n;
      parts.push('<rect x="' + row.x1 + '" y="' + (row.y + 2) + '" width="' + w + '" height="' + row.h + '" rx="2" fill="rgba(0,0,0,0.42)"/>');
      for (var i = 0; i < row.n; i++) {
        var tx = (row.x1 + i * tw).toFixed(1);
        var ty = (row.y + (((i * 7 + r * 3) % 3) * 0.45 - 0.3)).toFixed(1);
        var rw = (tw - 0.8).toFixed(1);
        parts.push(
          '<rect x="' + tx + '" y="' + ty + '" width="' + rw + '" height="' + row.h + '" rx="2.2" fill="url(#house-b-lic)"/>',
          '<rect x="' + (parseFloat(tx) + 1.5).toFixed(1) + '" y="' + (parseFloat(ty) + 2.2).toFixed(1) + '" width="' + (tw - 4).toFixed(1) + '" height="1.5" rx="0.7" fill="rgba(255,235,245,0.18)"/>',
          '<rect x="' + tx + '" y="' + (parseFloat(ty) + row.h - 2.6).toFixed(1) + '" width="' + rw + '" height="2.6" rx="1.1" fill="#de343b"/>',
          '<rect x="' + (parseFloat(tx) + 1).toFixed(1) + '" y="' + (parseFloat(ty) + row.h - 2.4).toFixed(1) + '" width="' + (tw - 3).toFixed(1) + '" height="0.9" rx="0.4" fill="#ff8589" opacity="0.75"/>'
        );
      }
    }
    parts.push(
      '<path d="M12,15 C12,7 24,5 40,6 C58,7 74,4 98,5 C122,6 144,4 164,6 C179,7 189,9 189,15 C189,19 181,20 171,19 C158,18 148,22 135,19 C118,16 104,21 86,18 C68,16 52,21 36,18 C24,16 12,19 12,15 Z" fill="url(#house-b-snow1)"/>',
      '<path d="M2,59 C2,53 9,52 17,54 C22,55 26,58 24,61 C18,62 6,62 2,59 Z" fill="url(#house-b-snow1)"/>',
      '<path d="M174,59 C176,54 185,52 197,55 C199,57 199,61 195,62 C186,62 176,62 174,59 Z" fill="url(#house-b-snow1)"/>',
      '<polygon points="4,61 8,61 6.2,74" fill="rgba(232,244,255,0.88)"/>',
      '<polygon points="9,61 12,61 10.6,69" fill="rgba(210,232,255,0.78)"/>',
      '</svg>'
    );
    return parts.join('');
  }

  function buildFenceSVG() {
    var pickets = [
      { x: 4, rot: -4.5, h: 33 }, { x: 18, rot: -1.8, h: 35 }, { x: 32, rot: 2.4, h: 34 },
      { x: 46, rot: -3.2, h: 32 }, { x: 60, rot: 4.8, h: 35 }, { x: 75, rot: 1.2, h: 33 },
      { x: 89, rot: -5.5, h: 34 }, { x: 103, rot: -1.4, h: 35 }, { x: 117, rot: 3.6, h: 33 },
      { x: 131, rot: -2.2, h: 34 }, { x: 146, rot: 5.8, h: 32 },
      { x: 190, rot: -6.4, h: 34 }, { x: 205, rot: -2.0, h: 35 }, { x: 219, rot: 3.1, h: 33 },
      { x: 233, rot: -3.8, h: 34 }, { x: 246, rot: 4.5, h: 32 }
    ];
    var s = [
      '<svg class="house-b-svg" viewBox="0 0 258 44" aria-hidden="true"><defs>',
      '<linearGradient id="house-b-wafer" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ecc38c"/><stop offset="48%" stop-color="#cf9655"/><stop offset="100%" stop-color="#9e6930"/></linearGradient>',
      '<pattern id="house-b-wgrid" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="5" stroke="rgba(110,62,18,0.42)" stroke-width="1"/><line x1="0" y1="0" x2="5" y2="0" stroke="rgba(255,236,204,0.35)" stroke-width="0.8"/></pattern>',
      '</defs>',
      '<ellipse cx="80" cy="40" rx="76" ry="3.5" fill="rgba(42,58,102,0.28)"/>',
      '<ellipse cx="222" cy="40" rx="34" ry="3.2" fill="rgba(42,58,102,0.26)"/>',
      '<path d="M4,18 Q78,22 152,17 M191,19 Q222,16 252,19" stroke="#4f2612" stroke-width="3.2" stroke-linecap="round" fill="none"/>',
      '<path d="M4,29 Q78,32 152,28 M191,30 Q222,28 252,30" stroke="#4f2612" stroke-width="3.2" stroke-linecap="round" fill="none"/>',
      '<path d="M4,17.2 Q78,21.2 152,16.2 M191,18.2 Q222,15.2 252,18.2" stroke="#fff6e8" stroke-width="1.1" stroke-linecap="round" fill="none" opacity="0.85"/>'
    ];
    for (var i = 0; i < pickets.length; i++) {
      var p = pickets[i], y = 39 - p.h, cx = p.x + 4;
      s.push(
        '<g transform="rotate(' + p.rot + ' ' + cx + ' 38)">',
        '<rect x="' + p.x + '" y="' + y + '" width="8" height="' + p.h + '" rx="3.2" fill="url(#house-b-wafer)"/>',
        '<rect x="' + p.x + '" y="' + y + '" width="8" height="' + p.h + '" rx="3.2" fill="url(#house-b-wgrid)"/>',
        '<ellipse cx="' + cx + '" cy="' + (y + 2) + '" rx="3.6" ry="1.8" fill="#fff3dc"/>',
        '<path d="M' + (p.x - 0.8) + ',' + (y + 2.5) + ' Q' + cx + ',' + (y - 3.2) + ' ' + (p.x + 8.8) + ',' + (y + 2.5) + ' Q' + cx + ',' + (y + 4.8) + ' ' + (p.x - 0.8) + ',' + (y + 2.5) + ' Z" fill="#f7faff"/></g>'
      );
    }
    s.push('</svg>');
    return s.join('');
  }

  window.VILLAGE.register({
    id: 'house-b',
    mount: function (ctx) {
      injectStyles();

      var root = document.createElement('div');
      root.className = 'house-b-root';

      root.innerHTML = [
        '<div class="house-b-ground-fx">',
        '  <div class="house-b-ao house-b-ao--c1"></div><div class="house-b-ao house-b-ao--c2"></div>',
        '  <div class="house-b-snow-glow house-b-snow-glow--c1"></div><div class="house-b-snow-glow house-b-snow-glow--c2"></div>',
        '</div>',

        /* Cottage 1 (Left: single-storey, warm ivory #FFF6E8, flat-ish licorice roof, round window, arched door, star, crooked candy-cane pipe) */
        '<div class="house-b-c1" title="Cozy licorice-roof cottage">',
        '  <div class="house-b-smoke">',
        '    <div class="house-b-smoke-curl">',
        '      <svg class="house-b-svg" viewBox="0 0 58 82" aria-hidden="true"><defs>',
        '        <linearGradient id="house-b-smk" x1="0" y1="1" x2="0.3" y2="0"><stop offset="0%" stop-color="#fff4e6" stop-opacity="0.58"/><stop offset="52%" stop-color="#dce2f7" stop-opacity="0.30"/><stop offset="100%" stop-color="#cfd8f6" stop-opacity="0"/></linearGradient>',
        '      </defs>',
        '      <path d="M22,78 C14,66 30,54 21,40 C13,27 33,17 26,3" stroke="url(#house-b-smk)" stroke-width="5.5" stroke-linecap="round" fill="none"/>',
        '      <path d="M24,76 C19,63 34,52 25,36 C19,24 36,14 31,2" stroke="url(#house-b-smk)" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.7"/></svg>',
        '    </div>',
        '    <div class="house-b-smoke-wisp"></div><div class="house-b-smoke-wisp"></div><div class="house-b-smoke-wisp"></div>',
        '  </div>',
        '  <div class="house-b-c1-chimney"><div class="house-b-c1-chimney-cap"></div></div>',
        '  <div class="house-b-c1-wall">',
        '    <div class="house-b-c1-piping house-b-c1-piping--l"></div><div class="house-b-c1-piping house-b-c1-piping--r"></div>',
        '    <div class="house-b-crumbs-wall"><svg class="house-b-svg" viewBox="0 0 178 132" aria-hidden="true">',
        '      <circle cx="18" cy="28" r="1.4" fill="#4f2209" opacity="0.55"/><circle cx="96" cy="42" r="1.8" fill="#4f2209" opacity="0.45"/>',
        '      <circle cx="102" cy="96" r="1.5" fill="#b87343" opacity="0.45"/><circle cx="16" cy="108" r="1.7" fill="#4f2209" opacity="0.5"/>',
        '      <circle cx="158" cy="48" r="1.5" fill="#4f2209" opacity="0.48"/><circle cx="92" cy="72" r="1.2" fill="#cfa072" opacity="0.38"/>',
        '    </svg></div>',
        '  </div>',
        '  <div class="house-b-c1-drips"><svg class="house-b-svg" viewBox="0 0 184 18" aria-hidden="true">',
        '    <path d="M0,2 L184,2 L184,6 C178,6 176,14 171,14 C166,14 164,7 159,7 C154,7 152,16 147,16 C142,16 140,6 134,6 C128,6 126,13 121,13 C116,13 114,7 108,7 C102,7 100,15 95,15 C90,15 88,6 82,6 C76,6 74,13 69,13 C64,13 62,6 56,6 C50,6 48,16 43,16 C38,16 36,7 30,7 C24,7 22,14 17,14 C12,14 10,6 4,6 L0,6 Z" fill="rgba(42,16,4,0.34)" transform="translate(0,2)"/>',
        '    <path d="M0,0 L184,0 L184,5 C178,5 176,13 171,13 C166,13 164,6 159,6 C154,6 152,15 147,15 C142,15 140,5 134,5 C128,5 126,12 121,12 C116,12 114,6 108,6 C102,6 100,14 95,14 C90,14 88,5 82,5 C76,5 74,12 69,12 C64,12 62,5 56,5 C50,5 48,15 43,15 C38,15 36,6 30,6 C24,6 22,13 17,13 C12,13 10,5 4,5 L0,5 Z" fill="#fff6e8"/>',
        '  </svg></div>',
        '  <div class="house-b-c1-roof">' + buildLicoriceRoofSVG() + '</div>',
        '  <div class="house-b-c1-halo"></div>',
        '  <div class="house-b-c1-win"><div class="house-b-c1-win-glow"><svg class="house-b-svg" viewBox="0 0 64 64" aria-hidden="true">',
        '    <path d="M8,16 Q20,28 32,20 Q44,28 56,16 L58,6 L6,6 Z" fill="rgba(168,62,14,0.34)"/>',
        '    <polygon points="14,18 28,10 22,28" fill="rgba(255,255,255,0.28)"/><polygon points="38,38 52,30 46,50" fill="rgba(255,255,255,0.18)"/>',
        '    <line x1="32" y1="0" x2="32" y2="64" stroke="#fff6e8" stroke-width="3"/><line x1="0" y1="32" x2="64" y2="32" stroke="#fff6e8" stroke-width="3"/>',
        '    <line x1="9" y1="9" x2="55" y2="55" stroke="#fff6e8" stroke-width="2" opacity="0.85"/><line x1="55" y1="9" x2="9" y2="55" stroke="#fff6e8" stroke-width="2" opacity="0.85"/>',
        '    <circle cx="32" cy="32" r="7" fill="none" stroke="#fff6e8" stroke-width="2.4"/>',
        '  </svg></div></div>',
        '  <div class="house-b-c1-win-sill-snow"></div>',
        '  <div class="house-b-c1-door"><div class="house-b-c1-knob"></div></div>',
        '  <div class="house-b-c1-door-snow"><svg class="house-b-svg" viewBox="0 0 52 14" aria-hidden="true">',
        '    <path d="M3,12 C5,4 16,1 26,1 C36,1 47,4 49,12 C44,13 36,9 26,9 C16,9 8,13 3,12 Z" fill="#fff6e8"/>',
        '    <path d="M6,10 C9,4 17,2 26,2 C35,2 43,4 46,9 C39,7 33,6 26,6 C19,6 12,7 6,10 Z" fill="#ffffff"/>',
        '  </svg></div>',
        '  <div class="house-b-c1-star"><svg class="house-b-svg" viewBox="0 0 24 24" aria-hidden="true">',
        '    <polygon points="12,1.5 14.9,8.4 22.4,9.1 16.7,14 18.4,21.4 12,17.5 5.6,21.4 7.3,14 1.6,9.1 9.1,8.4" fill="#f5be4f" stroke="#fff6e8" stroke-width="2" stroke-linejoin="round"/>',
        '    <circle cx="12" cy="12.2" r="2.1" fill="#fff6e8"/>',
        '  </svg></div>',
        '  <div class="house-b-c1-pipe"><svg class="house-b-svg" viewBox="0 0 22 128" aria-hidden="true"><defs>',
        '    <pattern id="house-b-cane" width="10" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><rect width="10" height="12" fill="#fff6e8"/><rect width="5" height="12" fill="#d92f38"/></pattern>',
        '  </defs>',
        '  <path d="M4,11 C4,3 14,3 14,10 L14,112 C14,118 17,120 20,122" stroke="rgba(34,12,4,0.42)" stroke-width="7.5" stroke-linecap="round" fill="none" transform="translate(1.2,1.8)"/>',
        '  <path d="M4,11 C4,3 14,3 14,10 L14,112 C14,118 17,120 20,122" stroke="url(#house-b-cane)" stroke-width="6.8" stroke-linecap="round" fill="none"/>',
        '  <path d="M12.5,10 L12.5,111" stroke="rgba(255,255,255,0.45)" stroke-width="1.4" stroke-linecap="round"/>',
        '  <rect x="9" y="34" width="10" height="3.5" rx="1.6" fill="#fff6e8"/><rect x="9" y="84" width="10" height="3.5" rx="1.6" fill="#fff6e8"/>',
        '  <polygon points="18,123 21,123 19.6,132" fill="rgba(224,242,255,0.9)"/></svg></div>',
        '</div>',

        /* Cottage 2 (Right: taller/narrower A-frame, cooler #F2F6FF frosting, thick snow cap & long icicles, gable window, lean-to sugar-glass greenhouse) */
        '<div class="house-b-c2" title="A-frame cottage with sugar-glass greenhouse">',
        '  <div class="house-b-gh">',
        '    <div class="house-b-gh-base"></div><div class="house-b-gh-glow"></div>',
        '    <div class="house-b-gh-frame"><svg class="house-b-svg" viewBox="0 0 52 92" aria-hidden="true">',
        '      <rect x="4" y="64" width="40" height="2.6" rx="1" fill="rgba(72,38,24,0.72)"/>',
        '      <polygon points="15,64 25,64 23.5,55 16.5,55" fill="#7a3b26"/>',
        '      <path d="M20,55 C20,46 15,41 11,39 C15,43 17,48 19,55 Z" fill="#285943"/>',
        '      <path d="M20,55 C21,44 26,38 32,36 C27,41 23,47 21,55 Z" fill="#2f6b4f"/>',
        '      <path d="M20,54 C19,45 21,36 20,31 C22,37 22,45 20.5,54 Z" fill="#3a7d5c"/>',
        '      <ellipse cx="14" cy="43" rx="3.2" ry="1.8" transform="rotate(-28 14 43)" fill="#357556"/>',
        '      <ellipse cx="27" cy="41" rx="3.4" ry="1.8" transform="rotate(26 27 41)" fill="#357556"/>',
        '      <circle cx="20.5" cy="31" r="1.8" fill="#e2464f"/><circle cx="24" cy="39" r="1.4" fill="#e2464f"/>',
        '      <polygon points="31,64 38,64 37,58 32,58" fill="#6b3320"/>',
        '      <path d="M34.5,58 C33,53 30,51 28,50 C31,52 33,55 34,58 Z" fill="#2d664b"/>',
        '      <path d="M34.5,58 C36,52 39,50 42,49 C39,52 36,55 35,58 Z" fill="#397c5c"/>',
        '    </svg></div>',
        '    <div class="house-b-gh-glass"></div>',
        '    <div class="house-b-gh-frame"><svg class="house-b-svg" viewBox="0 0 54 92" aria-hidden="true">',
        '      <polygon points="1,24 49,47 49,70 1,70" fill="none" stroke="#f2f6ff" stroke-width="2.4" stroke-linejoin="round"/>',
        '      <line x1="17" y1="31.5" x2="17" y2="70" stroke="#f2f6ff" stroke-width="1.8"/><line x1="33" y1="39.2" x2="33" y2="70" stroke="#f2f6ff" stroke-width="1.8"/>',
        '      <line x1="1" y1="53" x2="49" y2="53" stroke="rgba(242,246,255,0.75)" stroke-width="1.4"/>',
        '      <line x1="6" y1="33" x2="13" y2="48" stroke="rgba(255,255,255,0.45)" stroke-width="1.4" stroke-linecap="round"/>',
        '      <line x1="22" y1="41" x2="29" y2="56" stroke="rgba(255,255,255,0.38)" stroke-width="1.3" stroke-linecap="round"/>',
        '      <path d="M0,23 C4,18 14,22 25,28 C36,34 46,39 52,45 C53,48 49,50 45,48 C34,42 16,33 0,26 Z" fill="#f2f6ff"/>',
        '      <path d="M1,22 C6,19 16,23 27,29 C38,35 46,40 51,45 C42,41 22,31 1,24 Z" fill="#ffffff"/>',
        '      <polygon points="45,48 48.5,49 46.8,63" fill="rgba(226,242,255,0.92)"/><polygon points="49,48.5 52,49.5 50.6,68" fill="rgba(210,234,255,0.88)"/>',
        '      <polygon points="40,45.5 42.8,46.8 41.4,56" fill="rgba(226,242,255,0.82)"/>',
        '    </svg></div>',
        '  </div>',
        '  <div class="house-b-c2-body"></div>',
        '  <div class="house-b-c2-belt-drips"><svg class="house-b-svg" viewBox="0 0 88 12" aria-hidden="true">',
        '    <path d="M0,0 L88,0 L88,4 C83,4 81,10 77,10 C73,10 71,4 66,4 C61,4 59,11 55,11 C51,11 49,4 44,4 C39,4 37,10 33,10 C29,10 27,4 22,4 C17,4 15,11 11,11 C7,11 5,4 0,4 Z" fill="#f2f6ff"/>',
        '  </svg></div>',
        '  <div class="house-b-c2-halo"></div>',
        '  <div class="house-b-c2-gable-win"><div class="house-b-c2-win-glow"><svg class="house-b-svg" viewBox="0 0 32 32" aria-hidden="true">',
        '    <polygon points="6,10 15,5 12,16" fill="rgba(255,255,255,0.3)"/>',
        '    <line x1="16" y1="0" x2="16" y2="32" stroke="#f2f6ff" stroke-width="2.4"/><line x1="0" y1="16" x2="32" y2="16" stroke="#f2f6ff" stroke-width="2.4"/>',
        '    <polygon points="16,5 27,16 16,27 5,16" fill="none" stroke="#f2f6ff" stroke-width="1.6"/>',
        '  </svg></div></div>',
        '  <div class="house-b-c2-win-snow"></div>',
        '  <div class="house-b-c2-door"><div class="house-b-c2-peep"></div><div class="house-b-c2-knob"></div></div>',
        '  <div class="house-b-c2-door-snow"></div>',
        '  <div class="house-b-c2-plaque"><div class="house-b-c2-plaque-snow"></div><svg class="house-b-svg" viewBox="0 0 20 26" aria-hidden="true">',
        '    <line x1="10" y1="4" x2="10" y2="22" stroke="#f2f6ff" stroke-width="1.4" stroke-linecap="round"/><line x1="3" y1="13" x2="17" y2="13" stroke="#f2f6ff" stroke-width="1.4" stroke-linecap="round"/>',
        '    <line x1="5" y1="8" x2="15" y2="18" stroke="#f2f6ff" stroke-width="1.2" stroke-linecap="round"/><line x1="15" y1="8" x2="5" y2="18" stroke="#f2f6ff" stroke-width="1.2" stroke-linecap="round"/>',
        '  </svg></div>',
        '  <div class="house-b-c2-roof"><svg class="house-b-svg" viewBox="0 0 120 156" aria-hidden="true"><defs>',
        '    <linearGradient id="house-b-snow2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="52%" stop-color="#f2f6ff"/><stop offset="85%" stop-color="#cfe0fa"/><stop offset="100%" stop-color="#a8c2ea"/></linearGradient>',
        '    <linearGradient id="house-b-ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f2f8ff" stop-opacity="0.96"/><stop offset="55%" stop-color="#bde0ff" stop-opacity="0.82"/><stop offset="100%" stop-color="#dff2ff" stop-opacity="0.28"/></linearGradient>',
        '  </defs>',
        '  <path d="M60,18 L112,118 L104,122 L60,36 L16,122 L8,118 Z" fill="rgba(26,10,6,0.48)"/>',
        '  <path d="M60,12 L114,115 L105,119 L60,31 L15,119 L6,115 Z" fill="#361c18"/>',
        '  <path d="M60,23 L106,116 M60,23 L14,116" stroke="#f2f6ff" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="1 6.5"/>',
        '  <polygon points="5,115 9.5,115 7.2,147" fill="url(#house-b-ice)"/><polygon points="10,116 13.8,116 11.9,138" fill="url(#house-b-ice)"/>',
        '  <polygon points="14.5,117 17.5,117 16,144" fill="url(#house-b-ice)"/><polygon points="18.5,116 21,116 19.7,131" fill="url(#house-b-ice)"/>',
        '  <polygon points="99,116 102,116 100.5,133" fill="url(#house-b-ice)"/><polygon points="103,117 106.5,117 104.8,146" fill="url(#house-b-ice)"/>',
        '  <polygon points="107.5,116 111,116 109.2,137" fill="url(#house-b-ice)"/><polygon points="111.5,115 115.5,115 113.5,149" fill="url(#house-b-ice)"/>',
        '  <path d="M60,2 C68,2 75,14 84,32 C94,52 106,78 117,108 C119,114 115,120 109,118 C103,116 101,109 96,99 C85,78 73,52 60,27 C47,52 35,78 24,99 C19,109 17,116 11,118 C5,120 1,114 3,108 C14,78 26,52 36,32 C45,14 52,2 60,2 Z" fill="url(#house-b-snow2)"/>',
        '  <path d="M60,3 C67,3 74,15 83,33 C93,53 105,79 115,107 C109,98 96,74 82,46 C72,27 65,15 60,15 C55,15 48,27 38,46 C24,74 11,98 5,107 C15,79 27,53 37,33 C46,15 53,3 60,3 Z" fill="#ffffff" opacity="0.82"/>',
        '  </svg></div>',
        '</div>',

        /* Snow drifts against walls */
        '<div class="house-b-drifts"><svg class="house-b-svg" viewBox="0 0 388 36" aria-hidden="true"><defs>',
        '  <linearGradient id="house-b-drift" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="54%" stop-color="#e8f1fd"/><stop offset="100%" stop-color="#bdcfe9"/></linearGradient>',
        '</defs>',
        '<path d="M6,29 C12,16 34,13 58,18 C78,22 96,17 116,24 L116,31 L6,31 Z" fill="url(#house-b-drift)"/>',
        '<path d="M168,28 C182,15 205,11 224,16 C236,19 242,23 248,28 L168,30 Z" fill="url(#house-b-drift)"/>',
        '<path d="M276,28 C294,16 318,14 342,18 C360,21 374,17 384,27 L384,31 L276,31 Z" fill="url(#house-b-drift)"/>',
        '</svg></div>',

        /* Shared front path of gumdrop stepping stones & cookie crumbs */
        '<div class="house-b-path"><svg class="house-b-svg" viewBox="0 0 178 34" aria-hidden="true">',
        '  <path d="M36,4 Q58,20 76,28 M140,4 Q112,19 84,28" stroke="rgba(136,162,206,0.34)" stroke-width="14" stroke-linecap="round" fill="none"/>',
        '  <ellipse cx="40" cy="8" rx="6.5" ry="3.2" fill="rgba(54,70,112,0.3)"/><path d="M34,8 C34,2.5 46,2.5 46,8 Z" fill="#e04450"/><circle cx="38" cy="5.5" r="0.8" fill="#ffffff" opacity="0.85"/><circle cx="42" cy="6" r="0.7" fill="#ffffff" opacity="0.75"/>',
        '  <ellipse cx="55" cy="15" rx="7" ry="3.4" fill="rgba(54,70,112,0.3)"/><path d="M48.5,15 C48.5,9 61.5,9 61.5,15 Z" fill="#47b37a"/><circle cx="53" cy="12" r="0.8" fill="#ffffff" opacity="0.85"/><circle cx="57.5" cy="12.5" r="0.7" fill="#ffffff" opacity="0.8"/>',
        '  <ellipse cx="72" cy="23" rx="7.5" ry="3.6" fill="rgba(54,70,112,0.32)"/><path d="M65,23 C65,16.5 79,16.5 79,23 Z" fill="#f0b63a"/><circle cx="70" cy="19.5" r="0.9" fill="#ffffff" opacity="0.85"/><circle cx="74.5" cy="20" r="0.7" fill="#ffffff" opacity="0.8"/>',
        '  <ellipse cx="136" cy="7" rx="6.2" ry="3" fill="rgba(54,70,112,0.3)"/><path d="M130.2,7 C130.2,1.8 141.8,1.8 141.8,7 Z" fill="#9256d9"/><circle cx="134.5" cy="4.6" r="0.8" fill="#ffffff" opacity="0.85"/><circle cx="138" cy="5" r="0.7" fill="#ffffff" opacity="0.75"/>',
        '  <ellipse cx="116" cy="15" rx="6.8" ry="3.3" fill="rgba(54,70,112,0.3)"/><path d="M109.5,15 C109.5,9.2 122.5,9.2 122.5,15 Z" fill="#ec7d34"/><circle cx="114" cy="12" r="0.8" fill="#ffffff" opacity="0.85"/><circle cx="118.5" cy="12.6" r="0.7" fill="#ffffff" opacity="0.75"/>',
        '  <ellipse cx="94" cy="22" rx="7.2" ry="3.5" fill="rgba(54,70,112,0.32)"/><path d="M87.2,22 C87.2,15.8 100.8,15.8 100.8,22 Z" fill="#de4352"/><circle cx="92" cy="18.8" r="0.8" fill="#ffffff" opacity="0.85"/><circle cx="96.5" cy="19.2" r="0.8" fill="#ffffff" opacity="0.8"/>',
        '  <ellipse cx="81" cy="29" rx="8" ry="3.8" fill="rgba(54,70,112,0.34)"/><path d="M73.5,29 C73.5,22 88.5,22 88.5,29 Z" fill="#48b47c"/><circle cx="79" cy="25.5" r="0.9" fill="#ffffff" opacity="0.88"/><circle cx="83.5" cy="26" r="0.8" fill="#ffffff" opacity="0.8"/>',
        '  <g fill="#7d3f1b"><circle cx="47" cy="11" r="1.5"/><circle cx="50" cy="9.5" r="1"/><circle cx="63" cy="19" r="1.7"/><circle cx="66" cy="17.2" r="1.1"/><circle cx="84" cy="25" r="1.4"/><circle cx="105" cy="19" r="1.6"/><circle cx="126" cy="11" r="1.5"/><circle cx="129" cy="12.5" r="1"/><circle cx="76" cy="15" r="1.2" fill="#9c562b"/><circle cx="102" cy="14" r="1.2" fill="#9c562b"/><circle cx="68" cy="28" r="1.3"/><circle cx="92" cy="28.5" r="1.5" fill="#9c562b"/></g>',
        '</svg></div>',

        /* Tiny gingerbread person (~26px tall) at Cottage 1's door */
        '<div class="house-b-person-shadow"></div>',
        '<div class="house-b-person" title="Little gingerbread neighbour"><svg class="house-b-svg" viewBox="0 0 22 27" aria-hidden="true"><defs>',
        '  <radialGradient id="house-b-gbp" cx="42%" cy="35%" r="65%"><stop offset="0%" stop-color="#b56735"/><stop offset="68%" stop-color="#8b471e"/><stop offset="100%" stop-color="#612d0e"/></radialGradient>',
        '</defs>',
        '<path d="M11,9 L3,11.5 M11,9 L19,10.2 M9.5,17 L7,25 M12.5,17 L15,25" stroke="url(#house-b-gbp)" stroke-width="4.2" stroke-linecap="round"/>',
        '<ellipse cx="11" cy="14" rx="4.6" ry="5.2" fill="url(#house-b-gbp)"/><circle cx="11" cy="5.6" r="4.8" fill="url(#house-b-gbp)"/>',
        '<circle cx="9.3" cy="5.1" r="0.95" fill="#1e0d07"/><circle cx="12.7" cy="5.1" r="0.95" fill="#1e0d07"/>',
        '<path d="M9.4,7.3 Q11,8.6 12.6,7.3" stroke="#fff6e8" stroke-width="1" stroke-linecap="round" fill="none"/>',
        '<circle cx="11" cy="12.3" r="1.15" fill="#fff6e8"/><circle cx="11" cy="15.5" r="1.15" fill="#e24650"/>',
        '<path d="M3.6,10.2 L4.4,12.4 M17.8,9.1 L18.4,11.4 M6,23.8 L8.4,24.3 M13.6,24.3 L16,23.8" stroke="#fff6e8" stroke-width="1.2" stroke-linecap="round"/>',
        '</svg></div>',

        /* Leaning wafer-stick picket fence (2/3 of 380px width = 254px) */
        '<div class="house-b-fence">' + buildFenceSVG() + '</div>'
      ].join('');

      var c1 = root.querySelector('.house-b-c1');
      var c2 = root.querySelector('.house-b-c2');
      var person = root.querySelector('.house-b-person');
      var smokeCurl = root.querySelector('.house-b-smoke-curl');
      var wisps = root.querySelectorAll('.house-b-smoke-wisp');
      var c1Halo = root.querySelector('.house-b-c1-halo');
      var c2Halo = root.querySelector('.house-b-c2-halo');
      var snowGlow1 = root.querySelector('.house-b-snow-glow--c1');
      var snowGlow2 = root.querySelector('.house-b-snow-glow--c2');

      var st1 = { t: false, tm: null, on: false, freq: 523.25, type: 'triangle' };
      var st2 = { t: false, tm: null, on: false, freq: 659.25, type: 'sine' };
      var hopToggle = false;

      function triggerFlicker(el, snowEl, st) {
        st.on = true;
        st.t = !st.t;
        var cls = st.t ? 'house-b-flicker-a' : 'house-b-flicker-b';
        el.classList.remove('house-b-flicker-a', 'house-b-flicker-b');
        snowEl.classList.remove('house-b-flicker-a', 'house-b-flicker-b');
        el.classList.add(cls);
        snowEl.classList.add(cls);
        if (st.tm) clearTimeout(st.tm);
        st.tm = setTimeout(function () {
          el.classList.remove('house-b-flicker-a', 'house-b-flicker-b');
          snowEl.classList.remove('house-b-flicker-a', 'house-b-flicker-b');
          st.on = false;
        }, 1520);
        try { ctx.audio.note(st.freq, 0.36, { type: st.type, gain: 0.085 }); } catch (e) { /* audio optional */ }
      }

      c1.addEventListener('click', function () { triggerFlicker(c1, snowGlow1, st1); });
      c2.addEventListener('click', function () { triggerFlicker(c2, snowGlow2, st2); });

      person.addEventListener('click', function (ev) {
        ev.stopPropagation();
        hopToggle = !hopToggle;
        person.classList.remove('house-b-hop-a', 'house-b-hop-b');
        person.classList.add(hopToggle ? 'house-b-hop-a' : 'house-b-hop-b');
        try {
          ctx.audio.note(1046.5, 0.075, { type: 'sine', gain: 0.085 });
          ctx.audio.note(1396.9, 0.11, { type: 'triangle', gain: 0.08, delay: 0.055 });
        } catch (e) { /* audio optional */ }
      });

      function renderSmoke(tSec) {
        for (var i = 0; i < wisps.length; i++) {
          var phase = (tSec * 0.28 + i / wisps.length) % 1;
          var y = -phase * 64;
          var x = Math.sin(phase * 6.283 + i * 1.4) * (4.5 + phase * 4);
          var sc = 0.55 + phase * 1.15;
          var op = Math.sin(phase * 3.14159) * 0.55;
          wisps[i].style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) scale(' + sc.toFixed(2) + ')';
          wisps[i].style.opacity = op.toFixed(3);
        }
      }
      renderSmoke(0.35);

      if (!ctx.reducedMotion && typeof ctx.onTick === 'function') {
        ctx.onTick(function (dt, now) {
          var t = now * 0.001;
          var sway = Math.sin(t * 1.35) * 2.2;
          var stretch = 1 + Math.sin(t * 0.9) * 0.03;
          smokeCurl.style.transform = 'rotate(' + sway.toFixed(2) + 'deg) scaleY(' + stretch.toFixed(3) + ')';
          renderSmoke(t);
          if (!st1.on) c1Halo.style.opacity = (0.91 + Math.sin(t * 2.3) * 0.07).toFixed(3);
          if (!st2.on) c2Halo.style.opacity = (0.90 + Math.sin(t * 1.9 + 1.4) * 0.08).toFixed(3);
        });
      }

      return root;
    }
  });
})();
