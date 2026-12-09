/* Gingerbread Village — snowman plot (main easter egg) */
(function () {
  'use strict';

  var STYLE_ID = 'snowman-plot-styles';
  var GRAIN_URI = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.92' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='96' height='96' filter='url(%23g)' opacity='0.6'/%3E%3C/svg%3E\")";

  var CSS = [
    '.snowman-root {',
    '  position: absolute;',
    '  left: 950px;',
    '  bottom: 140px;',
    '  width: 210px;',
    '  height: 300px;',
    '  z-index: 16;',
    '  pointer-events: auto;',
    '  overflow: visible;',
    '  cursor: pointer;',
    '  user-select: none;',
    '  -webkit-user-select: none;',
    '  outline: none;',
    '}',
    '.snowman-root:focus-visible .snowman-bubble {',
    '  box-shadow: 0 0 0 2px #ffcf94, 0 10px 22px rgba(8, 12, 30, 0.42);',
    '}',
    '.snowman-svg {',
    '  display: block;',
    '  width: 100%;',
    '  height: 100%;',
    '  overflow: visible;',
    '}',
    /* Ground contact shadow & snow drift */
    '.snowman-ground-shadow {',
    '  position: absolute;',
    '  left: 6px;',
    '  bottom: -8px;',
    '  width: 198px;',
    '  height: 30px;',
    '  border-radius: 50%;',
    '  background:',
    '    radial-gradient(52% 62% at 50% 48%, rgba(82, 108, 154, 0.52) 0%, rgba(112, 138, 182, 0.28) 58%, rgba(112, 138, 182, 0) 100%);',
    '  pointer-events: none;',
    '}',
    '.snowman-drift-back {',
    '  position: absolute;',
    '  left: 16px;',
    '  bottom: 1px;',
    '  width: 178px;',
    '  height: 30px;',
    '  border-radius: 55% 45% 48% 52% / 72% 76% 28% 24%;',
    '  background:',
    '    radial-gradient(75% 95% at 28% 22%, #ffffff 0%, #edf4ff 42%, #c7d8ee 74%, #8FA6C4 100%);',
    '  box-shadow:',
    '    inset 2px 3px 6px rgba(255, 255, 255, 0.92),',
    '    inset -10px -4px 12px rgba(114, 140, 178, 0.45);',
    '  pointer-events: none;',
    '}',
    /* Breathing snowman figure */
    '.snowman-figure {',
    '  position: absolute;',
    '  inset: 0;',
    '  transform-origin: 105px 294px;',
    '  animation: snowman-breathe 4s ease-in-out infinite;',
    '  will-change: transform;',
    '  pointer-events: none;',
    '}',
    '.snowman-root--reduced .snowman-figure {',
    '  animation: none;',
    '}',
    '@keyframes snowman-breathe {',
    '  0%, 100% { transform: translateY(0px) scale(1, 1); }',
    '  50% { transform: translateY(-0.6px) scale(0.996, 1.007); }',
    '}',
    /* Three shaded snowballs with grain */
    '.snowman-ball {',
    '  position: absolute;',
    '  background:',
    '    radial-gradient(circle at 29% 25%, #ffffff 0%, #fbfdff 17%, #eaf2fc 42%, #c3d4ea 68%, #8FA6C4 89%, #7b93b4 100%);',
    '  box-shadow:',
    '    inset 4px 5px 11px rgba(255, 255, 255, 0.95),',
    '    inset -12px -9px 18px rgba(108, 134, 174, 0.52),',
    '    inset 9px -6px 15px rgba(255, 198, 140, 0.22),',
    '    0 6px 14px rgba(34, 52, 88, 0.22);',
    '  overflow: hidden;',
    '}',
    '.snowman-ball::after {',
    '  content: "";',
    '  position: absolute;',
    '  inset: 0;',
    '  border-radius: inherit;',
    '  background-image: ' + GRAIN_URI + ';',
    '  background-size: 84px 84px;',
    '  mix-blend-mode: soft-light;',
    '  opacity: 0.34;',
    '  pointer-events: none;',
    '}',
    '.snowman-ball--bottom {',
    '  left: 46px;',
    '  bottom: 6px;',
    '  width: 118px;',
    '  height: 104px;',
    '  border-radius: 50% 50% 47% 49% / 53% 52% 47% 47%;',
    '}',
    '.snowman-seam {',
    '  position: absolute;',
    '  border-radius: 50%;',
    '  background: radial-gradient(50% 55% at 50% 38%, rgba(76, 102, 146, 0.44) 0%, rgba(110, 136, 178, 0.16) 62%, rgba(110, 136, 178, 0) 100%);',
    '  pointer-events: none;',
    '}',
    '.snowman-seam--mid {',
    '  left: 65px;',
    '  bottom: 86px;',
    '  width: 80px;',
    '  height: 18px;',
    '}',
    '.snowman-ball--mid {',
    '  left: 60px;',
    '  bottom: 92px;',
    '  width: 90px;',
    '  height: 82px;',
    '  border-radius: 50% 49% 48% 49% / 52% 53% 47% 47%;',
    '}',
    '.snowman-seam--head {',
    '  left: 75px;',
    '  bottom: 156px;',
    '  width: 60px;',
    '  height: 15px;',
    '}',
    /* Coal tummy buttons */
    '.snowman-btn {',
    '  position: absolute;',
    '  width: 9px;',
    '  height: 8.5px;',
    '  background: radial-gradient(circle at 34% 30%, #4d5568 0%, #242936 52%, #11141d 100%);',
    '  box-shadow:',
    '    0 1.5px 2px rgba(92, 118, 160, 0.55),',
    '    inset 1px 1px 1.2px rgba(255, 255, 255, 0.42);',
    '}',
    '.snowman-btn--1 {',
    '  left: 100px;',
    '  bottom: 140px;',
    '  border-radius: 46% 54% 48% 52% / 52% 46% 54% 48%;',
    '  transform: rotate(-8deg);',
    '}',
    '.snowman-btn--2 {',
    '  left: 101px;',
    '  bottom: 123px;',
    '  width: 9.5px;',
    '  height: 9px;',
    '  border-radius: 52% 48% 53% 47% / 47% 53% 48% 52%;',
    '  transform: rotate(11deg);',
    '}',
    '.snowman-btn--3 {',
    '  left: 99.5px;',
    '  bottom: 106px;',
    '  border-radius: 48% 52% 45% 55% / 53% 48% 52% 47%;',
    '  transform: rotate(-4deg);',
    '}',
    /* Stick arms: separate elements with transform-origin at shoulder */
    '.snowman-arm {',
    '  position: absolute;',
    '  pointer-events: none;',
    '  will-change: transform;',
    '  filter: drop-shadow(0 3px 4px rgba(18, 28, 52, 0.34));',
    '}',
    '.snowman-arm--left {',
    '  left: -6px;',
    '  top: 138px;',
    '  width: 78px;',
    '  height: 64px;',
    '  transform-origin: 72px 12px;',
    '}',
    '.snowman-arm--right {',
    '  left: 138px;',
    '  top: 112px;',
    '  width: 82px;',
    '  height: 64px;',
    '  transform-origin: 6px 40px;',
    '}',
    /* Knotted red scarf with lighter stripes and fringes */
    '.snowman-scarf {',
    '  position: absolute;',
    '  left: 56px;',
    '  top: 120px;',
    '  width: 98px;',
    '  height: 66px;',
    '  pointer-events: none;',
    '}',
    '.snowman-scarf-collar {',
    '  position: absolute;',
    '  left: 13px;',
    '  top: 3px;',
    '  width: 72px;',
    '  height: 20px;',
    '  border-radius: 12px 12px 14px 14px / 9px 9px 12px 12px;',
    '  background:',
    '    repeating-linear-gradient(96deg, #9d1924 0px, #9d1924 9px, #e35b64 9px, #e35b64 12px, #f7dcc6 12px, #f7dcc6 14.5px, #9d1924 14.5px, #9d1924 22px);',
    '  box-shadow:',
    '    inset 0 3px 5px rgba(255, 224, 214, 0.38),',
    '    inset 0 -5px 7px rgba(68, 6, 14, 0.62),',
    '    0 4px 7px rgba(42, 18, 34, 0.34);',
    '}',
    '.snowman-scarf-collar::before {',
    '  content: "";',
    '  position: absolute;',
    '  left: 6px;',
    '  top: -1.5px;',
    '  width: 34px;',
    '  height: 4px;',
    '  border-radius: 99px;',
    '  background: linear-gradient(90deg, rgba(255,255,255,0.85), rgba(232,242,255,0.2));',
    '}',
    '.snowman-scarf-tail {',
    '  position: absolute;',
    '  border-radius: 5px 5px 3px 3px;',
    '  background:',
    '    linear-gradient(180deg, rgba(58, 6, 12, 0.32) 0%, rgba(255, 255, 255, 0) 22%),',
    '    linear-gradient(180deg,',
    '      #9b1823 0%, #9b1823 36%,',
    '      #f6dac4 36%, #f6dac4 44%,',
    '      #e0555f 44%, #e0555f 53%,',
    '      #9b1823 53%, #9b1823 73%,',
    '      #f6dac4 73%, #f6dac4 80%,',
    '      #8c141e 80%, #8c141e 100%);',
    '  box-shadow:',
    '    inset 2px 0 3px rgba(255, 214, 204, 0.28),',
    '    inset -3px 0 5px rgba(64, 6, 14, 0.48),',
    '    2px 5px 8px rgba(32, 18, 36, 0.30);',
    '}',
    '.snowman-scarf-tail--flap {',
    '  left: 4px;',
    '  top: 13px;',
    '  width: 21px;',
    '  height: 42px;',
    '  transform-origin: 17px 3px;',
    '  animation: snowman-scarf-sway 3.2s ease-in-out infinite;',
    '  will-change: transform;',
    '}',
    '.snowman-root--reduced .snowman-scarf-tail--flap {',
    '  animation: none;',
    '  transform: rotate(14deg);',
    '}',
    '@keyframes snowman-scarf-sway {',
    '  0%, 100% { transform: rotate(11deg) skewX(-1deg); }',
    '  50% { transform: rotate(21deg) skewX(2deg); }',
    '}',
    '.snowman-scarf-tail--front {',
    '  left: 22px;',
    '  top: 15px;',
    '  width: 20px;',
    '  height: 34px;',
    '  transform: rotate(-4deg);',
    '}',
    '.snowman-scarf-fringe {',
    '  position: absolute;',
    '  left: 0;',
    '  right: 0;',
    '  bottom: -7px;',
    '  height: 7px;',
    '  display: flex;',
    '  justify-content: space-between;',
    '  padding: 0 1px;',
    '}',
    '.snowman-scarf-tassel {',
    '  width: 3px;',
    '  height: 7px;',
    '  border-radius: 1px 1px 2px 2px;',
    '  background: linear-gradient(180deg, #e86b72 0%, #f6dac4 55%, #d9b49a 100%);',
    '  box-shadow: 0 1px 1px rgba(24, 12, 24, 0.32);',
    '}',
    '.snowman-scarf-knot {',
    '  position: absolute;',
    '  left: 15px;',
    '  top: 5px;',
    '  width: 23px;',
    '  height: 19px;',
    '  border-radius: 44% 48% 46% 42%;',
    '  background:',
    '    linear-gradient(132deg, #c22835 0%, #9e1924 44%, #f5d8c2 44%, #f5d8c2 53%, #df525c 53%, #df525c 63%, #780f18 63%, #680b13 100%);',
    '  box-shadow:',
    '    inset 2px 2px 4px rgba(255, 228, 218, 0.45),',
    '    inset -3px -3px 5px rgba(54, 4, 10, 0.6),',
    '    1px 3px 6px rgba(32, 12, 22, 0.42);',
    '}',
    /* Head, twigs, face, and crooked top hat */
    '.snowman-head-wrap {',
    '  position: absolute;',
    '  left: 71px;',
    '  top: 68px;',
    '  width: 68px;',
    '  height: 64px;',
    '  transform-origin: 34px 58px;',
    '  transform: rotate(-2deg);',
    '  will-change: transform;',
    '}',
    '.snowman-ball--head {',
    '  left: 0;',
    '  top: 0;',
    '  width: 68px;',
    '  height: 64px;',
    '  border-radius: 50% 50% 48% 48% / 52% 52% 48% 48%;',
    '}',
    '.snowman-twigs {',
    '  position: absolute;',
    '  left: 4px;',
    '  top: -14px;',
    '  width: 60px;',
    '  height: 24px;',
    '  pointer-events: none;',
    '}',
    '.snowman-brow {',
    '  position: absolute;',
    '  width: 11px;',
    '  height: 3.5px;',
    '  border-radius: 99px;',
    '  background: linear-gradient(180deg, #ffffff, rgba(164, 186, 218, 0.55));',
    '  opacity: 0.85;',
    '}',
    '.snowman-brow--left { left: 16px; top: 14.5px; transform: rotate(-10deg); }',
    '.snowman-brow--right { left: 41px; top: 14.5px; transform: rotate(10deg); }',
    '.snowman-eye {',
    '  position: absolute;',
    '  width: 8.5px;',
    '  height: 9px;',
    '  border-radius: 47% 53% 50% 50% / 52% 48% 52% 48%;',
    '  background: radial-gradient(circle at 38% 35%, #3a4256 0%, #1c212d 58%, #0c0f16 100%);',
    '  box-shadow:',
    '    0 1.2px 0 rgba(255, 255, 255, 0.85),',
    '    0 -1px 2px rgba(96, 122, 164, 0.55);',
    '}',
    '.snowman-eye::before {',
    '  content: "";',
    '  position: absolute;',
    '  left: 1.8px;',
    '  top: 1.6px;',
    '  width: 2.7px;',
    '  height: 2.7px;',
    '  border-radius: 50%;',
    '  background: #ffffff;',
    '}',
    '.snowman-eye::after {',
    '  content: "";',
    '  position: absolute;',
    '  right: 1.6px;',
    '  bottom: 1.7px;',
    '  width: 1.4px;',
    '  height: 1.4px;',
    '  border-radius: 50%;',
    '  background: #ffd9a8;',
    '  opacity: 0.9;',
    '}',
    '.snowman-eye--left { left: 18px; top: 19px; transform: rotate(-5deg); }',
    '.snowman-eye--right { left: 41.5px; top: 19px; transform: rotate(6deg); }',
    '.snowman-blush {',
    '  position: absolute;',
    '  width: 15px;',
    '  height: 9.5px;',
    '  border-radius: 50%;',
    '  background: radial-gradient(52% 54% at 50% 50%, rgba(244, 108, 126, 0.54) 0%, rgba(244, 128, 138, 0.22) 62%, rgba(244, 128, 138, 0) 100%);',
    '  transition: opacity 0.25s ease;',
    '  opacity: 0.88;',
    '}',
    '.snowman-root--singing .snowman-blush {',
    '  opacity: 1;',
    '}',
    '.snowman-blush--left { left: 7.5px; top: 29px; transform: rotate(-6deg); }',
    '.snowman-blush--right { left: 45.5px; top: 29px; transform: rotate(6deg); }',
    '.snowman-nose {',
    '  position: absolute;',
    '  left: 30px;',
    '  top: 25px;',
    '  width: 27px;',
    '  height: 14px;',
    '  filter: drop-shadow(0 2px 2px rgba(84, 98, 136, 0.42));',
    '  pointer-events: none;',
    '}',
    /* 5 coal-mouth dots */
    '.snowman-mouth-dot {',
    '  position: absolute;',
    '  background: radial-gradient(circle at 35% 32%, #4a5266 0%, #1f2431 60%, #0e1118 100%);',
    '  box-shadow:',
    '    0 1px 0 rgba(255, 255, 255, 0.72),',
    '    inset 0.7px 0.7px 0.8px rgba(255, 255, 255, 0.38);',
    '}',
    '.snowman-mouth-dot--1 { left: 17.5px; top: 38.5px; width: 4.6px; height: 4.5px; border-radius: 48% 52% 54% 46%; transform: rotate(-12deg); }',
    '.snowman-mouth-dot--2 { left: 24px; top: 43.2px; width: 5px; height: 4.8px; border-radius: 53% 47% 48% 52%; transform: rotate(8deg); }',
    '.snowman-mouth-dot--3 { left: 31.8px; top: 45px; width: 5.3px; height: 5px; border-radius: 47% 53% 52% 48%; transform: rotate(-4deg); }',
    '.snowman-mouth-dot--4 { left: 39.5px; top: 43px; width: 5px; height: 4.8px; border-radius: 52% 48% 46% 54%; transform: rotate(11deg); }',
    '.snowman-mouth-dot--5 { left: 45.8px; top: 38.2px; width: 4.6px; height: 4.5px; border-radius: 46% 54% 50% 50%; transform: rotate(-9deg); }',
    /* Small crooked top hat with holly sprig */
    '.snowman-hat {',
    '  position: absolute;',
    '  left: 7px;',
    '  top: -31px;',
    '  width: 58px;',
    '  height: 43px;',
    '  transform-origin: 28px 38px;',
    '  transform: rotate(9.5deg);',
    '  transition: transform 0.28s cubic-bezier(0.24, 1.3, 0.4, 1);',
    '}',
    '.snowman-root:hover .snowman-hat {',
    '  transform: rotate(12deg) translateY(-1.5px);',
    '}',
    '.snowman-root--reduced:hover .snowman-hat {',
    '  transform: rotate(9.5deg);',
    '}',
    '.snowman-hat-crown {',
    '  position: absolute;',
    '  left: 11px;',
    '  top: 3px;',
    '  width: 36px;',
    '  height: 30px;',
    '  border-radius: 5px 5px 3px 3px / 4px 4px 2px 2px;',
    '  background:',
    '    linear-gradient(94deg, #273048 0%, #445173 22%, #232b40 48%, #151a29 78%, #0d101b 100%);',
    '  box-shadow:',
    '    inset 0 2px 3px rgba(214, 228, 255, 0.34),',
    '    inset 0 -3px 5px rgba(5, 7, 14, 0.65);',
    '  clip-path: polygon(0% 0%, 100% 0%, 94% 100%, 6% 100%);',
    '}',
    '.snowman-hat-snow-top {',
    '  position: absolute;',
    '  left: 10px;',
    '  top: 0.5px;',
    '  width: 25px;',
    '  height: 7px;',
    '  border-radius: 60% 45% 50% 40% / 75% 75% 35% 35%;',
    '  background: linear-gradient(180deg, #ffffff 0%, #dce8fa 72%, #9eb4d2 100%);',
    '  box-shadow: 0 1px 2px rgba(12, 16, 28, 0.35);',
    '}',
    '.snowman-hat-band {',
    '  position: absolute;',
    '  left: 12.5px;',
    '  bottom: 9px;',
    '  width: 33px;',
    '  height: 6.5px;',
    '  border-radius: 2px;',
    '  background: linear-gradient(90deg, #8b1b24 0%, #c8333f 28%, #981d27 64%, #5e0e16 100%);',
    '  box-shadow: inset 0 1px 1px rgba(255, 214, 200, 0.35);',
    '}',
    '.snowman-hat-buckle {',
    '  position: absolute;',
    '  left: 20px;',
    '  bottom: 8.5px;',
    '  width: 7px;',
    '  height: 7.5px;',
    '  border-radius: 1.5px;',
    '  border: 1.6px solid #f3c66f;',
    '  box-shadow: 0 1px 2px rgba(10, 12, 22, 0.5), inset 0 0 1px rgba(255, 248, 220, 0.8);',
    '}',
    '.snowman-hat-brim {',
    '  position: absolute;',
    '  left: 1px;',
    '  bottom: 3px;',
    '  width: 56px;',
    '  height: 10px;',
    '  border-radius: 50% 50% 46% 46% / 58% 58% 44% 44%;',
    '  background:',
    '    linear-gradient(180deg, #3e4b6b 0%, #20273b 48%, #0e121f 100%);',
    '  box-shadow:',
    '    inset 0 1.5px 2px rgba(220, 234, 255, 0.42),',
    '    0 4px 6px rgba(24, 34, 62, 0.46);',
    '}',
    '.snowman-hat-snow-brim {',
    '  position: absolute;',
    '  left: 3px;',
    '  bottom: 8px;',
    '  width: 16px;',
    '  height: 5px;',
    '  border-radius: 60% 50% 40% 50%;',
    '  background: linear-gradient(180deg, #ffffff 0%, #cfe0f6 100%);',
    '}',
    '.snowman-holly {',
    '  position: absolute;',
    '  left: 30px;',
    '  bottom: 6px;',
    '  width: 25px;',
    '  height: 20px;',
    '  filter: drop-shadow(0 1.5px 2px rgba(8, 12, 24, 0.48));',
    '  pointer-events: none;',
    '}',
    /* Front snow drift lip & two small snow heaps */
    '.snowman-drift-front {',
    '  position: absolute;',
    '  left: 26px;',
    '  bottom: -4px;',
    '  width: 158px;',
    '  height: 22px;',
    '  border-radius: 52% 48% 46% 54% / 74% 68% 32% 26%;',
    '  background:',
    '    radial-gradient(68% 95% at 32% 24%, #ffffff 0%, #eef5ff 46%, #c6d7ee 78%, #8FA6C4 100%);',
    '  box-shadow:',
    '    inset 2px 3px 5px rgba(255, 255, 255, 0.95),',
    '    inset -8px -3px 9px rgba(114, 140, 178, 0.42),',
    '    0 2px 5px rgba(78, 104, 150, 0.25);',
    '  pointer-events: none;',
    '}',
    '.snowman-heap {',
    '  position: absolute;',
    '  background:',
    '    radial-gradient(circle at 30% 28%, #ffffff 0%, #eff5ff 40%, #c4d5ec 72%, #8FA6C4 95%, #7d95b6 100%);',
    '  box-shadow:',
    '    inset 2px 3px 5px rgba(255, 255, 255, 0.94),',
    '    inset -6px -4px 9px rgba(108, 134, 174, 0.48),',
    '    0 3px 6px rgba(68, 94, 140, 0.28);',
    '  overflow: hidden;',
    '  pointer-events: none;',
    '}',
    '.snowman-heap::after {',
    '  content: "";',
    '  position: absolute;',
    '  inset: 0;',
    '  border-radius: inherit;',
    '  background-image: ' + GRAIN_URI + ';',
    '  background-size: 64px 64px;',
    '  mix-blend-mode: soft-light;',
    '  opacity: 0.30;',
    '}',
    '.snowman-heap--left {',
    '  left: 4px;',
    '  bottom: 0px;',
    '  width: 48px;',
    '  height: 25px;',
    '  border-radius: 54% 46% 44% 56% / 74% 72% 28% 26%;',
    '}',
    '.snowman-heap--left-sm {',
    '  left: 38px;',
    '  bottom: -4px;',
    '  width: 22px;',
    '  height: 13px;',
    '  border-radius: 52% 48% 45% 55% / 72% 70% 30% 28%;',
    '}',
    '.snowman-heap--right {',
    '  right: 5px;',
    '  bottom: -2px;',
    '  width: 54px;',
    '  height: 28px;',
    '  border-radius: 47% 53% 50% 50% / 72% 76% 24% 28%;',
    '}',
    '.snowman-sparkle {',
    '  position: absolute;',
    '  width: 3px;',
    '  height: 3px;',
    '  border-radius: 50%;',
    '  background: #ffffff;',
    '  box-shadow: 0 0 5px rgba(255, 255, 255, 0.95);',
    '  pointer-events: none;',
    '}',
    '.snowman-sparkle--1 { left: 24px; bottom: 13px; opacity: 0.85; }',
    '.snowman-sparkle--2 { left: 82px; bottom: 8px; width: 2.5px; height: 2.5px; opacity: 0.75; }',
    '.snowman-sparkle--3 { right: 28px; bottom: 14px; opacity: 0.8; }',
    /* Floating music notes */
    '.snowman-notes {',
    '  position: absolute;',
    '  inset: 0;',
    '  pointer-events: none;',
    '  overflow: visible;',
    '}',
    '.snowman-note {',
    '  position: absolute;',
    '  left: 0;',
    '  top: 0;',
    '  font-size: 20px;',
    '  font-weight: 700;',
    '  line-height: 1;',
    '  opacity: 0;',
    '  transform: translate3d(0, 0, 0) scale(0.6);',
    '  text-shadow: 0 2px 6px rgba(8, 12, 28, 0.68), 0 0 12px rgba(255, 214, 148, 0.55);',
    '  will-change: transform, opacity;',
    '  pointer-events: none;',
    '}',
    /* Speech bubble: readable at 17px and inside top of box + 40px above it */
    '.snowman-bubble {',
    '  position: absolute;',
    '  left: 17px;',
    '  top: -34px;',
    '  width: 176px;',
    '  height: 38px;',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: center;',
    '  border-radius: 20px 18px 19px 17px;',
    '  background: linear-gradient(180deg, #ffffff 0%, #fffaf0 100%);',
    '  border: 1.5px solid rgba(196, 162, 142, 0.45);',
    '  box-shadow:',
    '    0 9px 22px rgba(7, 11, 28, 0.40),',
    '    0 2px 6px rgba(7, 11, 28, 0.22),',
    '    inset 0 2px 0 rgba(255, 255, 255, 0.95);',
    '  transform-origin: 88px 44px;',
    '  transform: rotate(-2.5deg) scale(0.75);',
    '  opacity: 0;',
    '  pointer-events: none;',
    '  will-change: transform, opacity;',
    '}',
    '.snowman-bubble::before {',
    '  content: "";',
    '  position: absolute;',
    '  left: 80px;',
    '  bottom: -9px;',
    '  width: 15px;',
    '  height: 10px;',
    '  background: #fffaf0;',
    '  clip-path: polygon(10% 0%, 92% 0%, 58% 100%);',
    '  filter: drop-shadow(0 2px 2px rgba(10, 14, 32, 0.22));',
    '}',
    '.snowman-bubble-text {',
    '  font-family: "Segoe Print", "Bradley Hand", "Chalkboard SE", "Marker Felt", ui-rounded, "SF Pro Rounded", cursive, sans-serif;',
    '  font-size: 17px;',
    '  font-weight: 700;',
    '  font-style: italic;',
    '  letter-spacing: 0.045em;',
    '  line-height: 1;',
    '  color: #341c29;',
    '  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.8);',
    '  white-space: nowrap;',
    '}',
    '@media (prefers-reduced-motion: reduce) {',
    '  .snowman-figure, .snowman-scarf-tail--flap { animation: none; }',
    '}'
  ].join('\n');

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CSS;
    document.head.appendChild(style);
  }

  function makeEl(tag, cls) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    return el;
  }

  function buildFringe() {
    var wrap = makeEl('div', 'snowman-scarf-fringe');
    for (var i = 0; i < 4; i++) {
      wrap.appendChild(makeEl('span', 'snowman-scarf-tassel'));
    }
    return wrap;
  }

  window.VILLAGE.register({
    id: 'snowman',
    mount: function (ctx) {
      injectStyles();

      var reduced = !!(ctx && ctx.reducedMotion);
      var root = makeEl('div', 'snowman-root' + (reduced ? ' snowman-root--reduced' : ''));
      root.setAttribute('role', 'button');
      root.setAttribute('tabindex', '0');
      root.setAttribute('aria-label', 'Friendly village snowman');

      root.appendChild(makeEl('div', 'snowman-ground-shadow'));
      root.appendChild(makeEl('div', 'snowman-drift-back'));

      var figure = makeEl('div', 'snowman-figure');

      /* Bottom & middle snowballs + contact shadows + coal buttons */
      figure.appendChild(makeEl('div', 'snowman-ball snowman-ball--bottom'));
      figure.appendChild(makeEl('div', 'snowman-seam snowman-seam--mid'));

      /* Left resting twig arm (2 twig fingers, shoulder at 72,12) */
      var armLeft = makeEl('div', 'snowman-arm snowman-arm--left');
      armLeft.innerHTML =
        '<svg class="snowman-svg" viewBox="0 0 78 64" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="snowman-bark-l" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#8b5d3b"/>' +
              '<stop offset="48%" stop-color="#5a3821"/>' +
              '<stop offset="100%" stop-color="#331d10"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<ellipse cx="71" cy="12.5" rx="4.2" ry="5.2" fill="#9db4d2" opacity="0.65"/>' +
          '<path d="M72 12 Q47 22 20 39" fill="none" stroke="url(#snowman-bark-l)" stroke-width="5.2" stroke-linecap="round"/>' +
          '<path d="M26 35 L6 34" fill="none" stroke="url(#snowman-bark-l)" stroke-width="3.4" stroke-linecap="round"/>' +
          '<path d="M23 37 L11 52" fill="none" stroke="url(#snowman-bark-l)" stroke-width="3.2" stroke-linecap="round"/>' +
          '<path d="M70 10.5 Q46 20 21 36.5" fill="none" stroke="#b98a63" stroke-width="1.1" stroke-linecap="round" opacity="0.65"/>' +
          '<path d="M62 14.5 Q51 19 41 24.5" fill="none" stroke="#eef5ff" stroke-width="1.8" stroke-linecap="round" opacity="0.8"/>' +
        '</svg>';
      figure.appendChild(armLeft);

      /* Right waving twig arm (2 twig fingers, shoulder at 6,40) */
      var armRight = makeEl('div', 'snowman-arm snowman-arm--right');
      armRight.innerHTML =
        '<svg class="snowman-svg" viewBox="0 0 82 64" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="snowman-bark-r" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#926340"/>' +
              '<stop offset="50%" stop-color="#5d3a22"/>' +
              '<stop offset="100%" stop-color="#341e10"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<ellipse cx="7" cy="40.5" rx="4.2" ry="5.2" fill="#7c94b6" opacity="0.7"/>' +
          '<path d="M6 40 Q33 32 58 20" fill="none" stroke="url(#snowman-bark-r)" stroke-width="5.2" stroke-linecap="round"/>' +
          '<path d="M53 22.5 L73 10" fill="none" stroke="url(#snowman-bark-r)" stroke-width="3.4" stroke-linecap="round"/>' +
          '<path d="M55 21.5 L75 26" fill="none" stroke="url(#snowman-bark-r)" stroke-width="3.2" stroke-linecap="round"/>' +
          '<path d="M8 38.4 Q33 30.5 57 18.6" fill="none" stroke="#c3936b" stroke-width="1.1" stroke-linecap="round" opacity="0.68"/>' +
        '</svg>';
      figure.appendChild(armRight);

      figure.appendChild(makeEl('div', 'snowman-ball snowman-ball--mid'));
      figure.appendChild(makeEl('div', 'snowman-seam snowman-seam--head'));
      figure.appendChild(makeEl('div', 'snowman-btn snowman-btn--1'));
      figure.appendChild(makeEl('div', 'snowman-btn snowman-btn--2'));
      figure.appendChild(makeEl('div', 'snowman-btn snowman-btn--3'));

      /* Knotted scarf with stripes and fringed ends */
      var scarf = makeEl('div', 'snowman-scarf');
      var tailFlap = makeEl('div', 'snowman-scarf-tail snowman-scarf-tail--flap');
      tailFlap.appendChild(buildFringe());
      var tailFront = makeEl('div', 'snowman-scarf-tail snowman-scarf-tail--front');
      tailFront.appendChild(buildFringe());
      scarf.appendChild(tailFlap);
      scarf.appendChild(tailFront);
      scarf.appendChild(makeEl('div', 'snowman-scarf-collar'));
      scarf.appendChild(makeEl('div', 'snowman-scarf-knot'));
      figure.appendChild(scarf);

      /* Head, face, twig hair & crooked top hat */
      var headWrap = makeEl('div', 'snowman-head-wrap');
      headWrap.appendChild(makeEl('div', 'snowman-ball snowman-ball--head'));

      var twigs = makeEl('div', 'snowman-twigs');
      twigs.innerHTML =
        '<svg class="snowman-svg" viewBox="0 0 60 24" aria-hidden="true">' +
          '<path d="M13 20 Q7 12 3 8 M8 14 L3 14 M19 17 Q15 9 12 4 M45 18 Q50 11 56 8 M50 13 L56 13" ' +
          'fill="none" stroke="#5a3923" stroke-width="2.1" stroke-linecap="round"/>' +
        '</svg>';
      headWrap.appendChild(twigs);

      headWrap.appendChild(makeEl('div', 'snowman-brow snowman-brow--left'));
      headWrap.appendChild(makeEl('div', 'snowman-brow snowman-brow--right'));
      headWrap.appendChild(makeEl('div', 'snowman-eye snowman-eye--left'));
      headWrap.appendChild(makeEl('div', 'snowman-eye snowman-eye--right'));
      headWrap.appendChild(makeEl('div', 'snowman-blush snowman-blush--left'));
      headWrap.appendChild(makeEl('div', 'snowman-blush snowman-blush--right'));

      for (var m = 1; m <= 5; m++) {
        headWrap.appendChild(makeEl('div', 'snowman-mouth-dot snowman-mouth-dot--' + m));
      }

      /* Tapered orange carrot nose with slight bend */
      var nose = makeEl('div', 'snowman-nose');
      nose.innerHTML =
        '<svg class="snowman-svg" viewBox="0 0 27 14" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="snowman-carrot-g" x1="0" y1="0" x2="0.2" y2="1">' +
              '<stop offset="0%" stop-color="#ffc05c"/>' +
              '<stop offset="46%" stop-color="#f37820"/>' +
              '<stop offset="100%" stop-color="#b83e08"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<ellipse cx="4.2" cy="6.8" rx="3.2" ry="4.6" fill="#8ea5c5" opacity="0.65"/>' +
          '<path d="M4 2.5 C11 2.4, 18 4.2, 25.2 3.3 C26.3 3.2, 26.6 4.7, 25.3 5.3 C18.8 8.4, 11.4 10.6, 4.2 11.1 C2.2 11.2, 1.8 2.6, 4 2.5 Z" fill="url(#snowman-carrot-g)"/>' +
          '<path d="M8.5 3.6 Q9.4 6.5 8.2 9.6 M13.5 4.1 Q14.3 6.3 13.3 8.4 M18.5 4.2 Q19.1 5.6 18.4 6.9" fill="none" stroke="#9e3104" stroke-width="0.85" stroke-linecap="round" opacity="0.55"/>' +
          '<path d="M5 3.6 C11 3.5, 17 4.6, 23.5 4.0" fill="none" stroke="#ffe1a6" stroke-width="0.9" stroke-linecap="round" opacity="0.72"/>' +
        '</svg>';
      headWrap.appendChild(nose);

      /* Crooked top hat with holly sprig */
      var hat = makeEl('div', 'snowman-hat');
      hat.appendChild(makeEl('div', 'snowman-hat-crown'));
      hat.appendChild(makeEl('div', 'snowman-hat-snow-top'));
      hat.appendChild(makeEl('div', 'snowman-hat-band'));
      hat.appendChild(makeEl('div', 'snowman-hat-buckle'));
      hat.appendChild(makeEl('div', 'snowman-hat-brim'));
      hat.appendChild(makeEl('div', 'snowman-hat-snow-brim'));

      var holly = makeEl('div', 'snowman-holly');
      holly.innerHTML =
        '<svg class="snowman-svg" viewBox="0 0 25 20" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="snowman-leaf-g" x1="0" y1="0" x2="1" y2="1">' +
              '<stop offset="0%" stop-color="#3da35d"/>' +
              '<stop offset="55%" stop-color="#1e6b38"/>' +
              '<stop offset="100%" stop-color="#0e3c1d"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<path d="M8 13 C5 9, 6 4, 11 2 C11 5, 14 5, 16 3 C16 7, 19 8, 21 6 C20 10, 16 14, 8 13 Z" fill="url(#snowman-leaf-g)" stroke="#0b2c15" stroke-width="0.7"/>' +
          '<path d="M9 13 C13 11, 18 10, 23 13 C20 15, 20 17, 22 18.5 C17 18.5, 12 17, 9 13 Z" fill="url(#snowman-leaf-g)" stroke="#0b2c15" stroke-width="0.7"/>' +
          '<path d="M8.5 12.5 L17 6.5 M9.5 13.2 L19 14.8" fill="none" stroke="#7be098" stroke-width="0.7" stroke-linecap="round" opacity="0.7"/>' +
          '<circle cx="7.5" cy="13.5" r="2.7" fill="#e12836"/>' +
          '<circle cx="11.2" cy="15.2" r="2.5" fill="#c91d2b"/>' +
          '<circle cx="10.4" cy="11.4" r="2.5" fill="#ef3947"/>' +
          '<circle cx="6.7" cy="12.6" r="0.8" fill="#ffb8bf"/>' +
          '<circle cx="9.6" cy="10.6" r="0.8" fill="#ffb8bf"/>' +
          '<circle cx="10.5" cy="14.4" r="0.7" fill="#ffb8bf"/>' +
        '</svg>';
      hat.appendChild(holly);

      headWrap.appendChild(hat);
      figure.appendChild(headWrap);
      root.appendChild(figure);

      /* Foreground snow drift lip + two small snow heaps + ice glints */
      root.appendChild(makeEl('div', 'snowman-drift-front'));
      root.appendChild(makeEl('div', 'snowman-heap snowman-heap--left'));
      root.appendChild(makeEl('div', 'snowman-heap snowman-heap--left-sm'));
      root.appendChild(makeEl('div', 'snowman-heap snowman-heap--right'));
      root.appendChild(makeEl('div', 'snowman-sparkle snowman-sparkle--1'));
      root.appendChild(makeEl('div', 'snowman-sparkle snowman-sparkle--2'));
      root.appendChild(makeEl('div', 'snowman-sparkle snowman-sparkle--3'));

      /* 5 floating music notes */
      var notesLayer = makeEl('div', 'snowman-notes');
      var NOTE_SPECS = [
        { glyph: '\u266A', color: '#ffd57e', x: 38, y: 66, dx: -10, dy: -42, rot: -14 },
        { glyph: '\u266B', color: '#ff96ab', x: 158, y: 62, dx: 12, dy: -44, rot: 15 },
        { glyph: '\u2669', color: '#b7f3e8', x: 24, y: 48, dx: -8, dy: -36, rot: -10 },
        { glyph: '\u266C', color: '#ffe8a3', x: 168, y: 44, dx: 9, dy: -34, rot: 12 },
        { glyph: '\u266A', color: '#ffb482', x: 54, y: 38, dx: -6, dy: -30, rot: 9 }
      ];
      var notePool = NOTE_SPECS.map(function (spec) {
        var n = makeEl('span', 'snowman-note');
        n.textContent = spec.glyph;
        n.style.color = spec.color;
        notesLayer.appendChild(n);
        return { el: n, spec: spec, active: false, age: 0, dur: 1750 };
      });
      root.appendChild(notesLayer);

      /* Speech bubble */
      var bubble = makeEl('div', 'snowman-bubble');
      var bubbleText = makeEl('span', 'snowman-bubble-text');
      bubbleText.textContent = 'Fa la la la la~';
      bubble.appendChild(bubbleText);
      root.appendChild(bubble);

      /* Re-entrant easter egg animation & fa-la-la audio sequence */
      var MELODY = [
        { f: 523.25, d: 0.13 }, /* C5 */
        { f: 587.33, d: 0.13 }, /* D5 */
        { f: 659.25, d: 0.13 }, /* E5 */
        { f: 698.46, d: 0.13 }, /* F5 */
        { f: 783.99, d: 0.30 }  /* G5 */
      ];
      var BEAT_MS = 140;
      var HIDE_MS = 4000;

      var playing = false;
      var elapsed = 0;
      var nextBeat = 0;
      var pulse = 0;

      function playNote(idx) {
        var beat = MELODY[idx];
        if (!beat) return;
        try {
          if (ctx && ctx.audio && typeof ctx.audio.note === 'function') {
            ctx.audio.note(beat.f, beat.d, { type: 'triangle', gain: 0.13 });
          }
        } catch (e) { /* audio must never throw */ }
        pulse = 1;
        var item = notePool[idx];
        if (item) {
          item.active = true;
          item.age = 0;
        }
      }

      function resetVisuals() {
        armRight.style.transform = 'rotate(0deg)';
        headWrap.style.transform = 'rotate(-2deg)';
        bubble.style.opacity = '0';
        bubble.style.transform = 'rotate(-2.5deg) scale(0.75)';
        root.classList.remove('snowman-root--singing');
        for (var i = 0; i < notePool.length; i++) {
          notePool[i].active = false;
          notePool[i].age = 0;
          notePool[i].el.style.opacity = '0';
        }
      }

      function triggerReaction() {
        playing = true;
        elapsed = 0;
        nextBeat = 1;
        pulse = 1;
        root.classList.add('snowman-root--singing');
        for (var i = 0; i < notePool.length; i++) {
          notePool[i].active = false;
          notePool[i].age = 0;
          notePool[i].el.style.opacity = '0';
        }
        playNote(0);
        updateFrame(0);
      }

      function updateFrame(dt) {
        if (!playing) return;
        elapsed += dt;

        while (nextBeat < MELODY.length && elapsed >= nextBeat * BEAT_MS) {
          playNote(nextBeat);
          nextBeat++;
        }

        pulse = Math.max(0, pulse - dt / 135);

        /* Bubble pop-in, per-note pulse, and ~4s auto-hide */
        var bOpacity = 1;
        var bScale = 1;
        if (reduced) {
          bScale = 1 + 0.03 * Math.sin(pulse * Math.PI);
          if (elapsed > HIDE_MS - 220) {
            bOpacity = Math.max(0, (HIDE_MS - elapsed) / 220);
          }
        } else {
          if (elapsed < 170) {
            var pIn = elapsed / 170;
            bOpacity = Math.min(1, pIn * 1.4);
            bScale = 0.72 + 0.33 * (1 - Math.pow(1 - pIn, 3));
          } else if (elapsed > HIDE_MS - 260) {
            var pOut = Math.max(0, (HIDE_MS - elapsed) / 260);
            bOpacity = pOut;
            bScale = 0.88 + 0.12 * pOut;
          }
          bScale *= 1 + 0.065 * Math.sin(pulse * Math.PI);
        }
        bubble.style.opacity = bOpacity.toFixed(3);
        bubble.style.transform = 'rotate(-2.5deg) scale(' + bScale.toFixed(3) + ')';

        /* Right arm wave: 3 full waves (~120ms per swing = 6 swings over 720ms) */
        if (!reduced) {
          var armDeg = 0;
          var headDeg = -2;
          if (elapsed < 90) {
            var r = elapsed / 90;
            armDeg = -40 * (1 - Math.pow(1 - r, 2));
            headDeg = -2 + 4 * r;
          } else if (elapsed < 810) {
            var swing = (elapsed - 90) / 120; /* 0..6 = 3 waves, 120ms per swing */
            armDeg = -26 - 15 * Math.cos(swing * Math.PI);
            headDeg = 2 + 1.8 * Math.sin(swing * Math.PI * 0.5);
          } else if (elapsed < 1030) {
            var back = (elapsed - 810) / 220;
            var ease = 0.5 - 0.5 * Math.cos(back * Math.PI);
            armDeg = -41 * (1 - ease);
            headDeg = 2 - 4 * ease;
          }
          armRight.style.transform = 'rotate(' + armDeg.toFixed(2) + 'deg)';
          headWrap.style.transform = 'rotate(' + headDeg.toFixed(2) + 'deg)';
        }

        /* Floating music notes */
        for (var i = 0; i < notePool.length; i++) {
          var n = notePool[i];
          if (!n.active) continue;
          n.age += dt;
          if (n.age >= n.dur) {
            n.active = false;
            n.el.style.opacity = '0';
            continue;
          }
          var t = n.age / n.dur;
          var s = n.spec;
          var op = t < 0.14 ? (t / 0.14) : (t < 0.62 ? 1 : Math.max(0, (1 - t) / 0.38));
          var nx = s.x + (reduced ? 0 : s.dx * t + Math.sin(t * Math.PI * 2.2 + i) * 4.5);
          var ny = s.y + (reduced ? -6 * t : s.dy * (1 - Math.pow(1 - t, 1.5)));
          var sc = reduced ? 1 : (0.75 + 0.32 * Math.min(1, t * 4));
          var rt = s.rot * (reduced ? 0.4 : (0.6 + 0.6 * t));
          n.el.style.opacity = op.toFixed(3);
          n.el.style.transform =
            'translate3d(' + nx.toFixed(1) + 'px,' + ny.toFixed(1) + 'px,0) rotate(' + rt.toFixed(1) + 'deg) scale(' + sc.toFixed(2) + ')';
        }

        if (elapsed >= HIDE_MS) {
          playing = false;
          resetVisuals();
        }
      }

      root.addEventListener('click', function () {
        triggerReaction();
      });
      root.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          triggerReaction();
        }
      });

      if (ctx && typeof ctx.onTick === 'function') {
        ctx.onTick(function (dt) {
          updateFrame(dt);
        });
      }

      return root;
    }
  });
})();
