(function () {
  'use strict';

  var STYLE_ID = 'house-a-styles';

  var CRUMB_SVG =
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'>" +
    "<filter id='c'><feTurbulence type='fractalNoise' baseFrequency='1.15' numOctaves='3' stitchTiles='stitch'/>" +
    "<feColorMatrix type='matrix' values='0.35 0 0 0 0.18 0 0.22 0 0 0.08 0 0 0.12 0 0.02 0 0 0 1 0'/></filter>" +
    "<rect width='120' height='120' filter='url(%23c)'/></svg>";

  var CSS = [
    '.house-a-root { position:absolute; left:90px; bottom:140px; width:440px; height:380px; z-index:14; pointer-events:auto; overflow:visible; user-select:none; -webkit-user-select:none; }',
    '.house-a-hit { position:absolute; left:24px; top:0; width:392px; height:392px; cursor:pointer; }',

    /* snow light pools & contact shadow */
    '.house-a-pools { position:absolute; inset:0; pointer-events:none; }',
    '.house-a-base-shadow { position:absolute; left:44px; top:365px; width:352px; height:24px; border-radius:50%; background:radial-gradient(50% 60% at 50% 45%, rgba(36,48,84,0.52), rgba(36,48,84,0) 100%); filter:blur(4px); }',
    '.house-a-pool-warm { position:absolute; border-radius:50%; mix-blend-mode:screen; filter:blur(12px); opacity:1; transition:opacity 0.85s cubic-bezier(0.22,1,0.36,1); }',
    '.house-a-pool-ambient { left:16px; top:358px; width:408px; height:68px; background:radial-gradient(50% 55% at 50% 42%, rgba(255,178,88,0.34), rgba(255,138,56,0.12) 58%, rgba(255,138,56,0) 100%); }',
    '.house-a-pool-door { left:128px; top:372px; width:184px; height:54px; background:radial-gradient(50% 55% at 50% 38%, rgba(255,206,118,0.46), rgba(255,154,66,0.18) 62%, rgba(255,154,66,0) 100%); }',
    '.house-a-pool-left { left:44px; top:364px; width:152px; height:44px; background:radial-gradient(50% 55% at 50% 45%, rgba(255,192,102,0.42), rgba(255,146,62,0) 100%); }',
    '.house-a-pool-right { left:244px; top:364px; width:152px; height:44px; background:radial-gradient(50% 55% at 50% 45%, rgba(255,192,102,0.42), rgba(255,146,62,0) 100%); }',
    '.house-a-pool-cool { position:absolute; left:36px; top:362px; width:368px; height:56px; border-radius:50%; mix-blend-mode:screen; filter:blur(12px); background:radial-gradient(50% 55% at 50% 45%, rgba(146,196,255,0.24), rgba(110,162,238,0) 100%); opacity:0; transition:opacity 0.85s cubic-bezier(0.22,1,0.36,1); }',
    '.house-a-is-cool .house-a-pool-warm { opacity:0.05; }',
    '.house-a-is-cool .house-a-pool-cool { opacity:1; }',

    /* chimney & animated smoke puffs */
    '.house-a-smoke-wrap { position:absolute; left:98px; top:-12px; width:1px; height:1px; pointer-events:none; }',
    '.house-a-smoke-puff { position:absolute; left:-18px; top:-18px; width:36px; height:32px; border-radius:50%; background:radial-gradient(circle at 42% 38%, rgba(255,240,226,0.68) 0%, rgba(218,214,236,0.38) 48%, rgba(176,184,218,0) 76%); filter:blur(4px); will-change:transform,opacity; }',
    '.house-a-is-cool .house-a-smoke-puff { background:radial-gradient(circle at 42% 38%, rgba(216,232,255,0.56) 0%, rgba(172,196,234,0.30) 48%, rgba(140,168,214,0) 76%); }',
    '.house-a-chimney { position:absolute; left:76px; top:-8px; width:44px; height:58px; transform:rotate(-2deg); border-radius:4px 4px 2px 2px; background:repeating-linear-gradient(to bottom, transparent 0 11px, rgba(255,246,232,0.52) 11px 13px), linear-gradient(90deg, #9A5B27 0%, #C9873F 28%, #E2A863 68%, #9A5B27 100%); box-shadow:inset 0 -10px 14px rgba(72,34,8,0.45), 3px 4px 10px rgba(18,10,24,0.42); }',
    '.house-a-chimney::before { content:""; position:absolute; left:-4px; top:4px; width:52px; height:9px; border-radius:4px; background:linear-gradient(90deg, #8f5020, #C9873F 40%, #E2A863 72%, #9A5B27); box-shadow:0 2px 4px rgba(56,24,6,0.45); }',
    '.house-a-chimney-snow { position:absolute; left:-7px; top:-6px; width:58px; height:15px; border-radius:12px 14px 8px 9px; background:linear-gradient(to bottom, #ffffff 0%, #eef4fe 58%, #ceddf4 100%); box-shadow:0 3px 5px rgba(42,22,10,0.28), inset 0 2px 3px #ffffff; }',
    '.house-a-chimney-snow::after { content:""; position:absolute; left:10px; top:11px; width:9px; height:9px; border-radius:0 0 6px 6px; background:linear-gradient(to bottom, #eef4fe, #ceddf4); box-shadow:18px -2px 0 -1px #dbe7f8, 30px 1px 0 -1px #d4e2f6; }',
    '.house-a-chimney-collar { position:absolute; left:70px; top:38px; width:56px; height:14px; border-radius:50%; background:radial-gradient(60% 80% at 50% 35%, #ffffff 0%, #e6f0fd 64%, #c4d6f0 100%); box-shadow:0 2px 4px rgba(96,122,168,0.35); }',

    /* cookie walls, crumb grain, corner vignette & plinth */
    '.house-a-wall { position:absolute; left:62px; top:128px; width:316px; height:245px; border-radius:4px; background:radial-gradient(circle at 18% 28%, rgba(255,228,186,0.15) 0 1.2px, transparent 1.6px), radial-gradient(circle at 74% 64%, rgba(92,42,12,0.18) 0 1.3px, transparent 1.8px), radial-gradient(circle at 44% 82%, rgba(255,232,196,0.13) 0 1px, transparent 1.5px), radial-gradient(85% 75% at 52% 44%, #E2A863 0%, #C9873F 56%, #9A5B27 100%); background-size:26px 26px, 31px 31px, 22px 22px, 100% 100%; box-shadow:inset 0 18px 22px rgba(74,34,8,0.45), inset 0 -18px 24px rgba(70,32,8,0.38), inset 24px 0 28px rgba(96,46,14,0.36), inset -24px 0 28px rgba(90,42,12,0.32), 0 8px 20px rgba(10,8,22,0.48); overflow:hidden; }',
    '.house-a-wall-crumb { position:absolute; inset:0; background-image:url("' + CRUMB_SVG + '"); background-size:110px 110px; opacity:0.065; mix-blend-mode:multiply; pointer-events:none; }',
    '.house-a-wall-seams { position:absolute; inset:0; background:linear-gradient(to bottom, transparent 109px, rgba(94,44,12,0.28) 110px, rgba(244,196,132,0.22) 111px, transparent 112px), repeating-linear-gradient(90deg, transparent 0 78px, rgba(102,48,14,0.12) 78px 79px, rgba(244,196,134,0.10) 79px 80px); pointer-events:none; }',
    '.house-a-plinth { position:absolute; left:56px; top:359px; width:328px; height:15px; border-radius:4px; background:linear-gradient(to bottom, #b56f2e 0%, #9A5B27 48%, #733e14 100%); box-shadow:inset 0 2px 2px rgba(246,198,138,0.35), 0 4px 8px rgba(16,12,28,0.42); }',
    '.house-a-plaque { position:absolute; left:203px; top:176px; width:34px; height:34px; transform:rotate(45deg); border-radius:5px; background:radial-gradient(circle at 38% 38%, #E2A863, #C9873F 62%, #9A5B27); border:2.5px solid #fff7ef; box-shadow:0 3px 6px rgba(64,28,8,0.38), inset 0 0 0 2px rgba(215,38,56,0.75); }',
    '.house-a-plaque::after { content:""; position:absolute; inset:7px; border-radius:50%; background:radial-gradient(circle at 35% 35%, #ff9ea8, #d72638 68%, #8c1120); }',

    /* candy-cane corner posts & gingerbread trims */
    '.house-a-post { position:absolute; top:132px; width:18px; height:241px; border-radius:9px; background:linear-gradient(90deg, rgba(64,14,18,0.34) 0%, rgba(255,255,255,0.55) 32%, rgba(255,255,255,0) 58%, rgba(44,12,18,0.40) 100%), repeating-linear-gradient(-38deg, #d72638 0 9px, #fff7ee 9px 18px); box-shadow:2px 4px 8px rgba(42,18,8,0.42), inset 0 0 0 1px rgba(255,255,255,0.22); }',
    '.house-a-post-left { left:52px; }',
    '.house-a-post-right { left:370px; }',
    '.house-a-post::before { content:""; position:absolute; left:-3px; top:102px; width:24px; height:12px; border-radius:999px; background:radial-gradient(circle at 35% 32%, #ffffff, #f0e4d8 62%, #bfa999 100%); box-shadow:0 2px 4px rgba(48,20,8,0.38); }',
    '.house-a-scallops { position:absolute; left:68px; top:134px; width:304px; height:18px; display:flex; pointer-events:none; }',
    '.house-a-scallop { flex:1; height:15px; border-radius:0 0 999px 999px; background:radial-gradient(circle at 50% 25%, #ffffff 0%, #f4f8ff 62%, #d4e1f4 100%); box-shadow:0 3px 4px rgba(74,34,8,0.36); position:relative; }',
    '.house-a-scallop::after { content:""; position:absolute; left:50%; top:5px; width:4px; height:4px; transform:translateX(-50%); border-radius:50%; background:radial-gradient(circle at 35% 35%, #fff5d6, #e69d45); }',
    '.house-a-string { position:absolute; left:68px; top:236px; width:304px; height:10px; border-radius:999px; background:linear-gradient(to bottom, #ffffff 0%, #f2f6fd 58%, #cedcf2 100%); box-shadow:0 3px 5px rgba(72,32,8,0.42), inset 0 1px 2px #ffffff; display:flex; align-items:center; justify-content:space-around; padding:0 6px; }',
    '.house-a-bead { width:6px; height:6px; border-radius:50%; box-shadow:0 1px 2px rgba(48,20,8,0.38), inset -1px -1px 2px rgba(0,0,0,0.22); }',
    '.house-a-bead-r { background:radial-gradient(circle at 35% 30%, #ff9aa6, #d92638 68%, #8f1220); }',
    '.house-a-bead-g { background:radial-gradient(circle at 35% 30%, #9bf2be, #259b58 68%, #135c32); }',
    '.house-a-bead-y { background:radial-gradient(circle at 35% 30%, #fff4b8, #eba828 68%, #9e6508); }',
    '.house-a-bead-w { background:radial-gradient(circle at 35% 30%, #ffffff, #dce7f8 72%, #9eb4d6); }',

    /* steep snow-covered roof, gumdrop ridge, dormer gable, icicles & dripping icing */
    '.house-a-roof-wrap { position:absolute; left:26px; top:26px; width:388px; height:112px; filter:drop-shadow(0 8px 10px rgba(38,16,8,0.46)); }',
    '.house-a-roof-slab { position:absolute; inset:0; clip-path:polygon(11% 0%, 89% 0%, 100% 100%, 0% 100%); border-radius:14px; background:radial-gradient(60% 36% at 72% 18%, rgba(255,255,255,0.96), rgba(255,255,255,0) 72%), radial-gradient(42% 24% at 32% 58%, rgba(196,214,244,0.55), transparent 72%), radial-gradient(48% 26% at 68% 72%, rgba(192,212,242,0.48), transparent 72%), linear-gradient(172deg, #ffffff 0%, #f5f9ff 36%, #e2ecfb 72%, #cbd9f2 100%); box-shadow:inset -12px 6px 18px rgba(255,255,255,0.85), inset 14px -10px 22px rgba(154,178,218,0.45); }',
    '.house-a-roof-slab::after { content:""; position:absolute; inset:0; background:repeating-linear-gradient(to bottom, transparent 0 24px, rgba(168,192,228,0.22) 24px 26px, rgba(255,255,255,0.6) 26px 28px), linear-gradient(to top, rgba(255,196,128,0.24), transparent 28%); transition:opacity 0.85s ease; }',
    '.house-a-is-cool .house-a-roof-slab::after { opacity:0.35; }',
    '.house-a-ridge-cap { position:absolute; left:64px; top:22px; width:312px; height:14px; border-radius:999px; background:linear-gradient(to bottom, #ffffff 0%, #eaf2fe 65%, #cddcf4 100%); box-shadow:0 3px 6px rgba(126,152,196,0.45); }',
    '.house-a-gumdrops { position:absolute; left:128px; top:9px; width:240px; height:20px; display:flex; justify-content:space-between; align-items:flex-end; }',
    '.house-a-gumdrop { width:18px; height:17px; border-radius:52% 52% 28% 28% / 70% 70% 26% 26%; position:relative; box-shadow:0 3px 4px rgba(72,88,126,0.38), inset -2px -3px 4px rgba(0,0,0,0.22); }',
    '.house-a-gumdrop-solo { position:absolute; left:58px; top:11px; }',
    '.house-a-gumdrop::after { content:""; position:absolute; left:4px; top:3px; width:5px; height:4px; border-radius:50%; background:rgba(255,255,255,0.85); transform:rotate(-18deg); }',
    '.house-a-gumdrop-r { background:radial-gradient(circle at 38% 32%, #ff9aa8 0%, #e52d42 54%, #9c1222 100%); }',
    '.house-a-gumdrop-g { background:radial-gradient(circle at 38% 32%, #9ef5c0 0%, #249e59 54%, #115c31 100%); }',
    '.house-a-gumdrop-w { background:radial-gradient(circle at 38% 32%, #ffffff 0%, #eef5ff 56%, #b8cbe8 100%); }',

    '.house-a-gable { position:absolute; left:166px; top:56px; width:108px; height:78px; }',
    '.house-a-gable-face { position:absolute; left:8px; top:8px; width:92px; height:68px; clip-path:polygon(50% 0%, 100% 100%, 0% 100%); background:radial-gradient(70% 75% at 50% 62%, #E2A863 0%, #C9873F 58%, #9A5B27 100%); box-shadow:inset 0 8px 14px rgba(72,32,8,0.45); }',
    '.house-a-gable-trim-l, .house-a-gable-trim-r { position:absolute; top:4px; width:86px; height:12px; border-radius:999px; background:linear-gradient(to bottom, #ffffff 0%, #eaf2fe 62%, #c9daf2 100%); box-shadow:0 4px 6px rgba(58,26,8,0.36); }',
    '.house-a-gable-trim-l { right:50px; transform-origin:calc(100% - 4px) 50%; transform:rotate(-55.8deg); }',
    '.house-a-gable-trim-r { left:50px; transform-origin:4px 50%; transform:rotate(55.8deg); }',
    '.house-a-gable-finial { position:absolute; left:46px; top:-6px; }',
    '.house-a-gable-rosette { position:absolute; left:41px; top:38px; width:26px; height:26px; border-radius:50%; background:repeating-conic-gradient(from 0deg, #d72638 0deg 30deg, #fff8f0 30deg 60deg); border:3px solid #fff9f2; box-shadow:0 2px 5px rgba(64,28,8,0.42), inset 0 1px 3px rgba(255,255,255,0.7); }',

    '.house-a-icicles { position:absolute; left:34px; top:132px; width:372px; height:40px; pointer-events:none; }',
    '.house-a-icicle { position:absolute; top:0; clip-path:polygon(0% 0%, 100% 0%, 54% 100%); background:linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(196,228,255,0.78) 52%, rgba(138,184,242,0.42) 100%); filter:drop-shadow(0 2px 3px rgba(20,32,66,0.28)); }',
    '.house-a-eave-bar { position:absolute; left:24px; top:122px; width:392px; height:16px; border-radius:10px; background:linear-gradient(to bottom, #ffffff 0%, #f1f7ff 58%, #d2e0f5 100%); box-shadow:0 3px 6px rgba(58,26,8,0.34), inset 0 2px 3px #ffffff; }',
    '.house-a-drips { position:absolute; left:28px; top:131px; width:384px; height:42px; pointer-events:none; }',
    '.house-a-drip { position:absolute; top:0; border-radius:0 0 999px 999px; background:linear-gradient(90deg, #eef5ff 0%, #ffffff 36%, #e4eefc 78%, #cad9f2 100%); box-shadow:0 3px 4px rgba(62,28,8,0.30); }',
    '.house-a-drip::after { content:""; position:absolute; left:26%; bottom:3px; width:34%; height:5px; border-radius:50%; background:rgba(255,255,255,0.92); }',

    /* 4 glowing windows, candy-cane frames, peppermint arches & licorice shutters */
    '.house-a-win { position:absolute; width:52px; height:64px; }',
    '.house-a-win-ul { left:96px; top:162px; }',
    '.house-a-win-ur { left:292px; top:162px; }',
    '.house-a-win-ll { left:94px; top:266px; width:54px; height:68px; }',
    '.house-a-win-lr { left:292px; top:266px; width:54px; height:68px; }',
    '.house-a-win-bloom { position:absolute; inset:-18px -20px; border-radius:50%; background:radial-gradient(circle, rgba(255,194,96,0.62) 0%, rgba(255,142,48,0.24) 48%, rgba(255,132,40,0) 74%); filter:blur(6px); pointer-events:none; animation:house-a-pulse 3.8s ease-in-out infinite; transition:opacity 0.8s ease; }',
    '.house-a-win-bloom-cool { position:absolute; inset:-12px -14px; border-radius:50%; background:radial-gradient(circle, rgba(142,198,255,0.34) 0%, rgba(102,158,236,0) 72%); filter:blur(5px); pointer-events:none; opacity:0; transition:opacity 0.8s ease; }',
    '.house-a-is-cool .house-a-win-bloom { opacity:0; animation-play-state:paused; }',
    '.house-a-is-cool .house-a-win-bloom-cool { opacity:1; }',
    '.house-a-win-arch { position:absolute; left:-3px; top:-15px; right:-3px; height:22px; border-radius:999px 999px 4px 4px; background:repeating-conic-gradient(from -90deg at 50% 100%, #d72638 0deg 22.5deg, #fff7ef 22.5deg 45deg); border:2.5px solid #fffaf4; box-shadow:0 2px 5px rgba(64,28,8,0.42); }',
    '.house-a-win-frame { position:absolute; inset:0; padding:5px; border-radius:6px 6px 3px 3px; background:repeating-linear-gradient(42deg, #d72638 0 6px, #fff7ef 6px 12px); box-shadow:0 3px 7px rgba(58,24,6,0.48), inset 0 1px 2px rgba(255,255,255,0.65); }',
    '.house-a-win-glass { position:relative; width:100%; height:100%; border-radius:3px; overflow:hidden; box-shadow:inset 0 2px 6px rgba(62,22,4,0.55); }',
    '.house-a-pane-warm { position:absolute; inset:0; background:linear-gradient(125deg, rgba(255,255,255,0.34) 0%, transparent 38%), radial-gradient(circle at 50% 58%, #fffef0 0%, #ffe07d 34%, #f79623 70%, #be4908 100%); box-shadow:0 0 18px rgba(255,178,72,0.75); opacity:1; transition:opacity 0.8s cubic-bezier(0.22,1,0.36,1); }',
    '.house-a-pane-flicker { position:absolute; inset:0; background:radial-gradient(circle at 50% 65%, rgba(255,252,224,0.55), rgba(255,166,48,0) 70%); animation:house-a-pulse 3.8s ease-in-out infinite; }',
    '.house-a-pane-cool { position:absolute; inset:0; background:linear-gradient(128deg, rgba(232,246,255,0.44) 0%, rgba(232,246,255,0.08) 34%, transparent 36%), radial-gradient(circle at 62% 30%, #d8ecff 0%, #7eaad9 42%, #355785 78%, #1c3152 100%); opacity:0; transition:opacity 0.8s cubic-bezier(0.22,1,0.36,1); }',
    '.house-a-is-cool .house-a-pane-warm { opacity:0; }',
    '.house-a-is-cool .house-a-pane-cool { opacity:1; }',
    '.house-a-mullion-v, .house-a-mullion-h { position:absolute; background:linear-gradient(to right, #6b3812, #9A5B27 50%, #5c2e0c); box-shadow:0 0 3px rgba(42,16,4,0.55); }',
    '.house-a-mullion-v { left:50%; top:0; bottom:0; width:4px; transform:translateX(-50%); }',
    '.house-a-mullion-h { top:48%; left:0; right:0; height:4px; transform:translateY(-50%); }',
    '.house-a-win-sill { position:absolute; left:-5px; right:-5px; bottom:-6px; height:8px; border-radius:5px; background:linear-gradient(to bottom, #ffffff 0%, #e7f0fc 65%, #c4d5ef 100%); box-shadow:0 3px 4px rgba(58,26,8,0.38); }',
    '.house-a-shutter { position:absolute; top:3px; bottom:2px; width:13px; border-radius:3px; background:repeating-linear-gradient(90deg, #16111a 0 3px, #35293d 3px 4.5px, #0d0910 4.5px 6px); box-shadow:2px 3px 5px rgba(38,16,6,0.48), inset 0 1px 1px rgba(255,255,255,0.22); }',
    '.house-a-shutter-l { left:-15px; }',
    '.house-a-shutter-r { right:-15px; }',
    '.house-a-shutter-tilt { transform:rotate(2.6deg); }',
    '.house-a-shutter::before, .house-a-shutter::after { content:""; position:absolute; left:1px; right:1px; height:3px; border-radius:2px; background:linear-gradient(to bottom, #3e3147, #17111c); }',
    '.house-a-shutter::before { top:10px; }',
    '.house-a-shutter::after { bottom:10px; }',
    '@keyframes house-a-pulse { 0%, 100% { opacity:0.76; transform:scale(0.97); } 50% { opacity:1; transform:scale(1.03); } }',

    /* front door, frosting wreath, brass knob, graham steps, mat, shovel & boots */
    '.house-a-door-arch { position:absolute; left:180px; top:252px; width:80px; height:114px; border-radius:42px 42px 4px 4px; background:linear-gradient(to bottom, #ffffff 0%, #eef4fd 55%, #cfddf2 100%); box-shadow:0 4px 10px rgba(58,24,6,0.46), inset 0 2px 3px #ffffff; padding:6px 6px 0 6px; }',
    '.house-a-door { position:relative; width:100%; height:100%; border-radius:36px 36px 2px 2px; overflow:hidden; background:radial-gradient(circle at 50% 48%, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0) 56%), repeating-conic-gradient(from 14deg at 50% 48%, #d62839 0deg 22.5deg, #fff6ec 22.5deg 45deg); box-shadow:inset 0 4px 10px rgba(68,16,20,0.52), inset 0 -6px 12px rgba(52,14,14,0.42); }',
    '.house-a-door::before { content:""; position:absolute; inset:4px; border-radius:32px 32px 2px 2px; border:1.5px solid rgba(255,244,230,0.55); pointer-events:none; }',
    '.house-a-knob-plate { position:absolute; right:7px; top:56px; width:9px; height:20px; border-radius:5px; background:linear-gradient(to bottom, #ffe89c, #c98b22 58%, #7a4b08); box-shadow:0 2px 3px rgba(38,12,8,0.5); }',
    '.house-a-knob { position:absolute; left:-1px; top:4px; width:11px; height:11px; border-radius:50%; background:radial-gradient(circle at 34% 30%, #fffbe0 0%, #f5c249 48%, #9c620c 100%); box-shadow:1px 2px 4px rgba(32,10,6,0.55); }',
    '.house-a-wreath { position:absolute; left:14px; top:14px; width:40px; height:40px; border-radius:50%; background:radial-gradient(circle, transparent 34%, #165930 36%, #2ea35c 52%, #1d7540 66%, transparent 69%); filter:drop-shadow(0 3px 4px rgba(36,12,12,0.52)); }',
    '.house-a-wreath::before { content:""; position:absolute; inset:2px; border-radius:50%; border:4px dotted #48c778; opacity:0.72; }',
    '.house-a-berry { position:absolute; width:6px; height:6px; border-radius:50%; background:radial-gradient(circle at 35% 30%, #ff9ea8, #e01e37 64%, #800e1c); box-shadow:0 1px 2px rgba(20,8,8,0.5); }',
    '.house-a-wreath-bow { position:absolute; left:13px; bottom:-2px; width:14px; height:9px; border-radius:3px; background:linear-gradient(90deg, #c9182b, #ff5c6c 50%, #b81424); box-shadow:0 2px 3px rgba(24,8,8,0.45); }',

    '.house-a-step { position:absolute; border-radius:3px; background:radial-gradient(circle, rgba(108,58,16,0.45) 0 1.1px, transparent 1.5px) 0 0 / 10px 6px, linear-gradient(to bottom, #eab36e 0%, #d29248 44%, #9e5f22 100%); box-shadow:inset 0 2px 1px rgba(255,232,192,0.55), 0 3px 6px rgba(22,26,52,0.42); }',
    '.house-a-step-top { left:172px; top:364px; width:96px; height:10px; }',
    '.house-a-step-bot { left:158px; top:373px; width:124px; height:11px; }',
    '.house-a-step::after { content:""; position:absolute; left:2px; top:-2px; width:18px; height:5px; border-radius:6px; background:#f3f8ff; box-shadow:74px 1px 0 1px #eaf2fe; }',
    '.house-a-mat { position:absolute; left:184px; top:382px; width:72px; height:11px; border-radius:5px; background:repeating-linear-gradient(90deg, #d72638 0 7px, #fff6ec 7px 13px, #299d5a 13px 19px, #fff6ec 19px 25px); border:2px solid #fff8f0; box-shadow:0 2px 5px rgba(36,52,92,0.36); }',

    '.house-a-shovel { position:absolute; left:294px; top:318px; width:22px; height:66px; transform:rotate(9.5deg); pointer-events:none; }',
    '.house-a-shovel-shaft { position:absolute; left:9px; top:6px; width:4px; height:44px; border-radius:2px; background:linear-gradient(90deg, #8b5424, #d99d5b 45%, #75441a); box-shadow:1px 2px 4px rgba(24,16,28,0.42); }',
    '.house-a-shovel-grip { position:absolute; left:5px; top:0; width:12px; height:8px; border:2.5px solid #b82535; border-radius:3px 3px 5px 5px; }',
    '.house-a-shovel-blade { position:absolute; left:1px; bottom:0; width:20px; height:22px; border-radius:3px 3px 6px 6px; background:linear-gradient(135deg, #f04858 0%, #c41e30 58%, #7d101c 100%); box-shadow:inset 0 2px 3px rgba(255,204,208,0.45), 1px 3px 5px rgba(26,36,68,0.42); }',
    '.house-a-shovel-blade::after { content:""; position:absolute; left:1px; bottom:-2px; right:1px; height:7px; border-radius:6px; background:linear-gradient(to bottom, #ffffff, #d5e3f8); }',
    '.house-a-boots { position:absolute; left:132px; top:363px; width:28px; height:20px; pointer-events:none; }',
    '.house-a-boot { position:absolute; bottom:0; width:12px; height:16px; border-radius:3px 3px 4px 2px; background:linear-gradient(90deg, #4a2816, #7a4628 48%, #3b1e0f); box-shadow:0 2px 4px rgba(28,38,72,0.42); }',
    '.house-a-boot-l { left:0; transform:rotate(-4deg); }',
    '.house-a-boot-r { left:13px; height:15px; transform:rotate(5deg); }',
    '.house-a-boot::before { content:""; position:absolute; left:-1px; top:-3px; width:14px; height:5px; border-radius:4px; background:linear-gradient(to bottom, #ffffff, #dce7f7); }',
    '.house-a-boot::after { content:""; position:absolute; left:-4px; bottom:0; width:16px; height:6px; border-radius:5px 2px 3px 3px; background:linear-gradient(to bottom, #63371e, #2d160a); }',
    '.house-a-drift { position:absolute; border-radius:50% 50% 38% 38%; background:radial-gradient(65% 85% at 50% 24%, #ffffff 0%, #eaf2fe 58%, #c8d8f2 100%); box-shadow:0 3px 6px rgba(96,122,168,0.28); pointer-events:none; }',
    '.house-a-drift-l { left:30px; top:363px; width:102px; height:18px; }',
    '.house-a-drift-r { left:314px; top:363px; width:96px; height:18px; }',
    '.house-a-crumb { position:absolute; border-radius:45%; background:radial-gradient(circle at 35% 35%, #E2A863, #9A5B27); box-shadow:0 1px 1px rgba(48,62,98,0.35); pointer-events:none; }',
    '@media (prefers-reduced-motion: reduce) {',
    '  .house-a-win-bloom, .house-a-pane-flicker { animation:none; }',
    '}'
  ].join('\n');

  function mk(tag, cls) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    return e;
  }

  function buildWindow(modCls, delaySec, tiltShutter) {
    var w = mk('div', 'house-a-win ' + modCls);
    var bloom = mk('div', 'house-a-win-bloom');
    bloom.style.animationDelay = delaySec + 's';
    var bloomCool = mk('div', 'house-a-win-bloom-cool');
    var shL = mk('div', 'house-a-shutter house-a-shutter-l');
    var shR = mk('div', 'house-a-shutter house-a-shutter-r' + (tiltShutter ? ' house-a-shutter-tilt' : ''));
    var arch = mk('div', 'house-a-win-arch');
    var frame = mk('div', 'house-a-win-frame');
    var glass = mk('div', 'house-a-win-glass');
    var warm = mk('div', 'house-a-pane-warm');
    var flicker = mk('div', 'house-a-pane-flicker');
    flicker.style.animationDelay = (delaySec - 0.6) + 's';
    warm.appendChild(flicker);
    var cool = mk('div', 'house-a-pane-cool');
    glass.appendChild(warm);
    glass.appendChild(cool);
    glass.appendChild(mk('div', 'house-a-mullion-v'));
    glass.appendChild(mk('div', 'house-a-mullion-h'));
    frame.appendChild(glass);
    w.appendChild(bloom);
    w.appendChild(bloomCool);
    w.appendChild(shL);
    w.appendChild(shR);
    w.appendChild(frame);
    w.appendChild(arch);
    w.appendChild(mk('div', 'house-a-win-sill'));
    return w;
  }

  window.VILLAGE.register({
    id: 'house-a',
    mount: function (ctx) {
      if (!document.getElementById(STYLE_ID)) {
        var st = document.createElement('style');
        st.id = STYLE_ID;
        st.textContent = CSS;
        document.head.appendChild(st);
      }

      var root = mk('div', 'house-a-root');

      /* snow light pools & contact shadow */
      var pools = mk('div', 'house-a-pools');
      pools.appendChild(mk('div', 'house-a-base-shadow'));
      pools.appendChild(mk('div', 'house-a-pool-warm house-a-pool-ambient'));
      pools.appendChild(mk('div', 'house-a-pool-warm house-a-pool-left'));
      pools.appendChild(mk('div', 'house-a-pool-warm house-a-pool-right'));
      pools.appendChild(mk('div', 'house-a-pool-warm house-a-pool-door'));
      pools.appendChild(mk('div', 'house-a-pool-cool'));
      root.appendChild(pools);

      /* smoke puffs + chimney */
      var smokeWrap = mk('div', 'house-a-smoke-wrap');
      var puffs = [];
      for (var p = 0; p < 4; p++) {
        var pf = mk('div', 'house-a-smoke-puff');
        smokeWrap.appendChild(pf);
        puffs.push({ el: pf, offset: p * 0.25 });
      }
      root.appendChild(smokeWrap);

      var chimney = mk('div', 'house-a-chimney');
      chimney.appendChild(mk('div', 'house-a-chimney-snow'));
      root.appendChild(chimney);

      /* cookie walls & trims */
      var wall = mk('div', 'house-a-wall');
      wall.appendChild(mk('div', 'house-a-wall-crumb'));
      wall.appendChild(mk('div', 'house-a-wall-seams'));
      root.appendChild(wall);
      root.appendChild(mk('div', 'house-a-plinth'));
      root.appendChild(mk('div', 'house-a-plaque'));
      root.appendChild(mk('div', 'house-a-post house-a-post-left'));
      root.appendChild(mk('div', 'house-a-post house-a-post-right'));

      var scallops = mk('div', 'house-a-scallops');
      for (var s = 0; s < 16; s++) scallops.appendChild(mk('div', 'house-a-scallop'));
      root.appendChild(scallops);

      var string = mk('div', 'house-a-string');
      var beadKinds = ['r', 'g', 'w', 'y'];
      for (var b = 0; b < 17; b++) {
        string.appendChild(mk('div', 'house-a-bead house-a-bead-' + beadKinds[b % 4]));
      }
      root.appendChild(string);

      /* 4 windows */
      root.appendChild(buildWindow('house-a-win-ul', -0.2, false));
      root.appendChild(buildWindow('house-a-win-ur', -1.5, true));
      root.appendChild(buildWindow('house-a-win-ll', -2.7, false));
      root.appendChild(buildWindow('house-a-win-lr', -3.4, false));

      /* front door with peppermint swirl, wreath & knob */
      var doorArch = mk('div', 'house-a-door-arch');
      var door = mk('div', 'house-a-door');
      var wreath = mk('div', 'house-a-wreath');
      var berryCoords = [[17, 2], [30, 9], [31, 23], [22, 31], [9, 28], [4, 16], [8, 5]];
      for (var k = 0; k < berryCoords.length; k++) {
        var br = mk('div', 'house-a-berry');
        br.style.left = berryCoords[k][0] + 'px';
        br.style.top = berryCoords[k][1] + 'px';
        wreath.appendChild(br);
      }
      wreath.appendChild(mk('div', 'house-a-wreath-bow'));
      door.appendChild(wreath);
      var plate = mk('div', 'house-a-knob-plate');
      plate.appendChild(mk('div', 'house-a-knob'));
      door.appendChild(plate);
      doorArch.appendChild(door);
      root.appendChild(doorArch);

      /* roof, gumdrops, dormer gable, icicles & eave drips */
      var roofWrap = mk('div', 'house-a-roof-wrap');
      roofWrap.appendChild(mk('div', 'house-a-roof-slab'));
      root.appendChild(roofWrap);
      root.appendChild(mk('div', 'house-a-chimney-collar'));
      root.appendChild(mk('div', 'house-a-ridge-cap'));
      root.appendChild(mk('div', 'house-a-gumdrop house-a-gumdrop-g house-a-gumdrop-solo'));

      var gumdrops = mk('div', 'house-a-gumdrops');
      var gdKinds = ['r', 'g', 'w'];
      for (var g = 0; g < 10; g++) {
        gumdrops.appendChild(mk('div', 'house-a-gumdrop house-a-gumdrop-' + gdKinds[g % 3]));
      }
      root.appendChild(gumdrops);

      var icicles = mk('div', 'house-a-icicles');
      var iceSpec = [
        [6, 5, 22], [24, 4, 15], [46, 6, 30], [72, 5, 19], [96, 7, 34], [122, 4, 16],
        [142, 5, 24], [226, 5, 23], [248, 7, 33], [274, 4, 17], [298, 6, 28], [322, 5, 18],
        [344, 6, 31], [362, 4, 16]
      ];
      for (var ic = 0; ic < iceSpec.length; ic++) {
        var ice = mk('div', 'house-a-icicle');
        ice.style.left = iceSpec[ic][0] + 'px';
        ice.style.width = iceSpec[ic][1] + 'px';
        ice.style.height = iceSpec[ic][2] + 'px';
        icicles.appendChild(ice);
      }
      root.appendChild(icicles);

      root.appendChild(mk('div', 'house-a-eave-bar'));

      var drips = mk('div', 'house-a-drips');
      var dripSpec = [
        [2, 14, 18], [18, 11, 11], [31, 16, 28], [49, 10, 13], [61, 18, 22], [81, 12, 15],
        [95, 15, 31], [112, 11, 12], [125, 16, 20], [143, 12, 14], [161, 11, 13], [176, 13, 19],
        [194, 11, 11], [210, 14, 17], [231, 13, 15], [246, 17, 25], [265, 11, 12], [278, 16, 32],
        [296, 12, 16], [310, 18, 23], [330, 10, 12], [342, 15, 27], [359, 11, 14], [371, 13, 20]
      ];
      for (var d = 0; d < dripSpec.length; d++) {
        var dr = mk('div', 'house-a-drip');
        dr.style.left = dripSpec[d][0] + 'px';
        dr.style.width = dripSpec[d][1] + 'px';
        dr.style.height = dripSpec[d][2] + 'px';
        drips.appendChild(dr);
      }
      root.appendChild(drips);

      var gable = mk('div', 'house-a-gable');
      gable.appendChild(mk('div', 'house-a-gable-face'));
      gable.appendChild(mk('div', 'house-a-gable-rosette'));
      gable.appendChild(mk('div', 'house-a-gable-trim-l'));
      gable.appendChild(mk('div', 'house-a-gable-trim-r'));
      gable.appendChild(mk('div', 'house-a-gumdrop house-a-gumdrop-r house-a-gable-finial'));
      root.appendChild(gable);

      /* porch steps, candy mat, shovel, boots, snowdrifts & crumbs */
      root.appendChild(mk('div', 'house-a-drift house-a-drift-l'));
      root.appendChild(mk('div', 'house-a-drift house-a-drift-r'));
      root.appendChild(mk('div', 'house-a-step house-a-step-top'));
      root.appendChild(mk('div', 'house-a-step house-a-step-bot'));
      root.appendChild(mk('div', 'house-a-mat'));

      var shovel = mk('div', 'house-a-shovel');
      shovel.appendChild(mk('div', 'house-a-shovel-grip'));
      shovel.appendChild(mk('div', 'house-a-shovel-shaft'));
      shovel.appendChild(mk('div', 'house-a-shovel-blade'));
      root.appendChild(shovel);

      var boots = mk('div', 'house-a-boots');
      boots.appendChild(mk('div', 'house-a-boot house-a-boot-l'));
      boots.appendChild(mk('div', 'house-a-boot house-a-boot-r'));
      root.appendChild(boots);

      var crumbSpec = [[150, 386, 4], [156, 389, 3], [274, 387, 4], [283, 384, 2.5], [176, 392, 3]];
      for (var c = 0; c < crumbSpec.length; c++) {
        var cr = mk('div', 'house-a-crumb');
        cr.style.left = crumbSpec[c][0] + 'px';
        cr.style.top = crumbSpec[c][1] + 'px';
        cr.style.width = crumbSpec[c][2] + 'px';
        cr.style.height = crumbSpec[c][2] + 'px';
        root.appendChild(cr);
      }

      /* click overlay & easter-egg toggle */
      var hit = mk('div', 'house-a-hit');
      root.appendChild(hit);
      var isCool = false;
      hit.addEventListener('click', function () {
        isCool = !isCool;
        root.classList.toggle('house-a-is-cool', isCool);
        try {
          if (ctx && ctx.audio && typeof ctx.audio.note === 'function') {
            if (isCool) {
              ctx.audio.note(520, 0.09, { type: 'triangle', gain: 0.11 });
              ctx.audio.note(370, 0.14, { type: 'sine', gain: 0.08, delay: 0.04 });
            } else {
              ctx.audio.note(420, 0.08, { type: 'triangle', gain: 0.10 });
              ctx.audio.note(630, 0.15, { type: 'sine', gain: 0.11, delay: 0.04 });
            }
          }
        } catch (e) { /* audio may fail silently */ }
      });

      /* smoke animation via supervisor clock */
      function renderSmoke(tSec) {
        for (var i = 0; i < puffs.length; i++) {
          var phase = (tSec * 0.21 + puffs[i].offset) % 1;
          var y = -phase * 96;
          var x = phase * 26 + Math.sin(phase * 6.283 + i * 1.4) * (4 + phase * 6);
          var sc = 0.44 + phase * 1.45;
          var op = phase < 0.18 ? (phase / 0.18) * 0.56 : (1 - (phase - 0.18) / 0.82) * 0.56;
          puffs[i].el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ')';
          puffs[i].el.style.opacity = Math.max(0, op).toFixed(3);
        }
      }

      renderSmoke(1.2);
      if (ctx && !ctx.reducedMotion && typeof ctx.onTick === 'function') {
        ctx.onTick(function (_dt, elapsedMs) {
          renderSmoke((elapsedMs || 0) * 0.001);
        });
      }

      return root;
    }
  });
})();
