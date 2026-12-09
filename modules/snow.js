(function () {
  'use strict';

  var STYLE_ATTR = 'data-snow-plot-style';
  var TWO_PI = Math.PI * 2;

  var CSS_TEXT = [
    '.snow-root {',
    '  position: absolute;',
    '  left: 0px;',
    '  bottom: 0px;',
    '  width: 1600px;',
    '  height: 900px;',
    '  z-index: 65;',
    '  pointer-events: none;',
    '  overflow: hidden;',
    '}',
    '.snow-sky-chill {',
    '  position: absolute;',
    '  inset: 0;',
    '  pointer-events: none;',
    '  background:',
    '    linear-gradient(180deg,',
    '      rgba(212, 232, 255, 0.055) 0%,',
    '      rgba(202, 224, 252, 0.018) 16%,',
    '      rgba(255, 255, 255, 0) 38%),',
    '    radial-gradient(ellipse 62% 28% at 50% 0%,',
    '      rgba(228, 242, 255, 0.045) 0%,',
    '      rgba(228, 242, 255, 0) 100%);',
    '}',
    '.snow-rime-vignette {',
    '  position: absolute;',
    '  inset: 0;',
    '  pointer-events: none;',
    '  background:',
    '    radial-gradient(circle 220px at 0% 0%, rgba(226, 241, 255, 0.075) 0%, rgba(226, 241, 255, 0) 72%),',
    '    radial-gradient(circle 220px at 100% 0%, rgba(226, 241, 255, 0.075) 0%, rgba(226, 241, 255, 0) 72%),',
    '    radial-gradient(circle 190px at 0% 100%, rgba(232, 244, 255, 0.05) 0%, rgba(232, 244, 255, 0) 70%),',
    '    radial-gradient(circle 190px at 100% 100%, rgba(232, 244, 255, 0.05) 0%, rgba(232, 244, 255, 0) 70%);',
    '}',
    '.snow-ground-breath {',
    '  position: absolute;',
    '  left: 0;',
    '  right: 0;',
    '  bottom: 84px;',
    '  height: 132px;',
    '  pointer-events: none;',
    '  background: linear-gradient(180deg,',
    '    rgba(232, 243, 255, 0) 0%,',
    '    rgba(236, 245, 255, 0.038) 48%,',
    '    rgba(226, 239, 255, 0.024) 78%,',
    '    rgba(226, 239, 255, 0) 100%);',
    '}',
    '.snow-canvas {',
    '  position: absolute;',
    '  inset: 0;',
    '  width: 1600px;',
    '  height: 900px;',
    '  display: block;',
    '  pointer-events: none;',
    '}'
  ].join('\n');

  function ensureStyles() {
    var head = document.head || document.getElementsByTagName('head')[0];
    if (!head) return;
    if (head.querySelector('style[' + STYLE_ATTR + ']')) return;
    var styleEl = document.createElement('style');
    styleEl.setAttribute(STYLE_ATTR, '1');
    styleEl.textContent = CSS_TEXT;
    head.appendChild(styleEl);
  }

  function createRng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6d2b79f5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeOffscreen(w, h) {
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function buildFarFlakeSprite() {
    var size = 32;
    var half = size * 0.5;
    var c = makeOffscreen(size, size);
    var g = c.getContext('2d');
    var grad = g.createRadialGradient(half, half, 0, half, half, half - 1);
    grad.addColorStop(0.0, 'rgba(228, 242, 255, 1)');
    grad.addColorStop(0.36, 'rgba(208, 230, 255, 0.86)');
    grad.addColorStop(0.7, 'rgba(182, 214, 252, 0.32)');
    grad.addColorStop(1.0, 'rgba(172, 206, 250, 0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    return c;
  }

  function buildMidFlakeSprite() {
    var size = 48;
    var half = size * 0.5;
    var c = makeOffscreen(size, size);
    var g = c.getContext('2d');

    var grad = g.createRadialGradient(half, half, 0, half, half, half - 1);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.34, 'rgba(248, 252, 255, 0.9)');
    grad.addColorStop(0.64, 'rgba(226, 240, 255, 0.34)');
    grad.addColorStop(1.0, 'rgba(212, 232, 255, 0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);

    // Subtle crystalline core spokes so mid-layer flakes have crisp texture
    g.save();
    g.translate(half, half);
    g.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    g.lineWidth = 1.4;
    g.lineCap = 'round';
    for (var k = 0; k < 3; k++) {
      g.beginPath();
      g.moveTo(-11, 0);
      g.lineTo(11, 0);
      g.stroke();
      g.rotate(Math.PI / 3);
    }
    g.restore();

    return c;
  }

  function buildNearFlakeSprite() {
    var size = 96;
    var half = size * 0.5;
    var c = makeOffscreen(size, size);
    var g = c.getContext('2d');

    // Soft snow body surrounded by a wide Gaussian-like halo for subtle foreground bokeh
    var grad = g.createRadialGradient(half, half, 0, half, half, half - 1);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.24, 'rgba(252, 254, 255, 0.92)');
    grad.addColorStop(0.43, 'rgba(240, 248, 255, 0.5)');
    grad.addColorStop(0.63, 'rgba(224, 239, 255, 0.19)');
    grad.addColorStop(0.83, 'rgba(214, 233, 255, 0.065)');
    grad.addColorStop(1.0, 'rgba(208, 228, 255, 0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);

    var spec = g.createRadialGradient(half - 5, half - 6, 0, half - 5, half - 6, 13);
    spec.addColorStop(0.0, 'rgba(255, 255, 255, 0.22)');
    spec.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
    g.fillStyle = spec;
    g.beginPath();
    g.arc(half - 5, half - 6, 13, 0, TWO_PI);
    g.fill();

    return c;
  }

  function buildFogEllipseSprite() {
    var w = 256;
    var h = 128;
    var c = makeOffscreen(w, h);
    var g = c.getContext('2d');

    g.save();
    g.scale(2, 1);
    var grad = g.createRadialGradient(64, 64, 0, 64, 64, 62);
    grad.addColorStop(0.0, 'rgba(245, 250, 255, 1)');
    grad.addColorStop(0.36, 'rgba(236, 245, 255, 0.72)');
    grad.addColorStop(0.7, 'rgba(224, 238, 255, 0.25)');
    grad.addColorStop(1.0, 'rgba(216, 232, 252, 0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    g.restore();

    return c;
  }

  function buildSparkleSprite() {
    var size = 48;
    var half = size * 0.5;
    var c = makeOffscreen(size, size);
    var g = c.getContext('2d');

    var glow = g.createRadialGradient(half, half, 0, half, half, 17);
    glow.addColorStop(0.0, 'rgba(255, 255, 255, 0.75)');
    glow.addColorStop(0.32, 'rgba(212, 240, 255, 0.34)');
    glow.addColorStop(1.0, 'rgba(195, 230, 255, 0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, size, size);

    g.save();
    g.translate(half, half);
    g.fillStyle = 'rgba(255, 255, 255, 0.95)';

    for (var axis = 0; axis < 2; axis++) {
      g.beginPath();
      g.moveTo(0, -21);
      g.quadraticCurveTo(1.7, -3.2, 2.2, 0);
      g.quadraticCurveTo(1.7, 3.2, 0, 21);
      g.quadraticCurveTo(-1.7, 3.2, -2.2, 0);
      g.quadraticCurveTo(-1.7, -3.2, 0, -21);
      g.closePath();
      g.fill();
      g.rotate(Math.PI * 0.5);
    }

    g.rotate(Math.PI * 0.25);
    g.fillStyle = 'rgba(225, 245, 255, 0.68)';
    for (var diag = 0; diag < 2; diag++) {
      g.beginPath();
      g.moveTo(0, -10);
      g.quadraticCurveTo(1.1, -1.8, 1.3, 0);
      g.quadraticCurveTo(1.1, 1.8, 0, 10);
      g.quadraticCurveTo(-1.1, 1.8, -1.3, 0);
      g.quadraticCurveTo(-1.1, -1.8, 0, -10);
      g.closePath();
      g.fill();
      g.rotate(Math.PI * 0.5);
    }
    g.restore();

    return c;
  }

  function mount(ctx) {
    ensureStyles();

    var W = (ctx && ctx.W) || 1600;
    var H = (ctx && ctx.H) || 900;
    var groundY = (ctx && ctx.groundY) || 760;
    var reducedMotion = !!(ctx && ctx.reducedMotion);

    var root = document.createElement('div');
    root.className = 'snow-root';
    root.style.position = 'absolute';
    root.style.left = '0px';
    root.style.bottom = '0px';
    root.style.width = '1600px';
    root.style.height = '900px';
    root.style.zIndex = '65';
    root.style.pointerEvents = 'none';
    root.style.overflow = 'hidden';

    var skyChill = document.createElement('div');
    skyChill.className = 'snow-sky-chill';
    root.appendChild(skyChill);

    var groundBreath = document.createElement('div');
    groundBreath.className = 'snow-ground-breath';
    root.appendChild(groundBreath);

    var canvas = document.createElement('canvas');
    canvas.className = 'snow-canvas';
    canvas.width = 2400;
    canvas.height = 1350;
    root.appendChild(canvas);

    var rimeVignette = document.createElement('div');
    rimeVignette.className = 'snow-rime-vignette';
    root.appendChild(rimeVignette);

    var g = canvas.getContext('2d');
    g.scale(1.5, 1.5);

    // Pre-render exactly one sprite per snowflake layer, plus fog and top sparkle sprites
    var layerSprites = [
      buildFarFlakeSprite(),
      buildMidFlakeSprite(),
      buildNearFlakeSprite()
    ];
    var fogSprite = buildFogEllipseSprite();
    var sparkleSprite = buildSparkleSprite();

    var rng = createRng(0x51a07c3d);

    var farCount = reducedMotion ? 44 : 165;
    var midCount = reducedMotion ? 30 : 115;
    var nearCount = reducedMotion ? 16 : 60;
    var totalFlakes = farCount + midCount + nearCount;

    var wrapMargin = 48;
    var wrapSpan = W + wrapMargin * 2;
    var fadeStartY = 830;
    var fadeRange = 60;
    var fadeEndY = fadeStartY + fadeRange;

    var layerStart = [0, farCount, farCount + midCount];
    var layerEnd = [farCount, farCount + midCount, totalFlakes];
    var layerWindScale = [0.46, 0.86, 1.34];
    var layerBaseVy = [25.0, 53.0, 102.0];

    var flakeX = new Float32Array(totalFlakes);
    var flakeY = new Float32Array(totalFlakes);
    var flakeDrawR = new Float32Array(totalFlakes);
    var flakeVy = new Float32Array(totalFlakes);
    var flakeAmp = new Float32Array(totalFlakes);
    var flakeFreq = new Float32Array(totalFlakes);
    var flakePhase = new Float32Array(totalFlakes);
    var flakeAlpha = new Float32Array(totalFlakes);

    for (var i = 0; i < totalFlakes; i++) {
      var layer = i < farCount ? 0 : (i < farCount + midCount ? 1 : 2);
      var r = 1;
      var drawR = 1;
      var alpha = 0.5;
      var amp = 8;
      var freq = 1;

      if (layer === 0) {
        r = 0.8 + rng() * 0.6;
        drawR = r * 1.42;
        alpha = 0.31 + rng() * 0.08;
        amp = 5.0 + rng() * 7.5;
        freq = 0.65 + rng() * 0.65;
      } else if (layer === 1) {
        r = 1.6 + rng() * 1.0;
        drawR = r * 1.5;
        alpha = 0.59 + rng() * 0.12;
        amp = 9.0 + rng() * 11.5;
        freq = 0.82 + rng() * 0.78;
      } else {
        var bokeh = rng() < 0.24;
        r = bokeh ? (4.6 + rng() * 1.4) : (3.0 + rng() * 1.75);
        // Halo sprite core occupies ~0.46 of sprite radius; bokeh flakes stretch the soft halo slightly wider
        drawR = bokeh ? (r * 2.28) : (r * 1.96);
        alpha = bokeh ? (0.64 + rng() * 0.14) : (0.82 + rng() * 0.07);
        amp = 14.0 + rng() * 14.0;
        freq = 0.95 + rng() * 0.88;
      }

      flakeX[i] = -wrapMargin + rng() * wrapSpan;
      flakeY[i] = -14 + rng() * (fadeEndY + 8);
      flakeDrawR[i] = drawR;
      flakeVy[i] = layerBaseVy[layer] * (0.93 + rng() * 0.14);
      flakeAmp[i] = amp;
      flakeFreq[i] = freq;
      flakePhase[i] = rng() * TWO_PI;
      flakeAlpha[i] = alpha;
    }

    // Three wide, very low-opacity drifting ground fog ellipses near y=groundY (760)
    var fogCount = 3;
    var fogX = new Float32Array([290, 860, 1360]);
    var fogY = new Float32Array([groundY - 8, groundY + 18, groundY - 22]);
    var fogW = new Float32Array([980, 1120, 880]);
    var fogH = new Float32Array([94, 108, 82]);
    var fogVx = new Float32Array([7.4, -5.3, 4.2]);
    var fogBaseAlpha = new Float32Array([0.054, 0.047, 0.041]);
    var fogPhase = new Float32Array([0.4, 2.3, 4.5]);

    // 16 tiny ice sparkles that appear briefly near the top of the scene
    var sparkleCount = 16;
    var spX = new Float32Array(sparkleCount);
    var spY = new Float32Array(sparkleCount);
    var spR = new Float32Array(sparkleCount);
    var spTimer = new Float32Array(sparkleCount);
    var spDur = new Float32Array(sparkleCount);
    var spAlpha = new Float32Array(sparkleCount);

    for (var s = 0; s < sparkleCount; s++) {
      spX[s] = 48 + rng() * (W - 96);
      spY[s] = 22 + rng() * 210;
      spR[s] = 3.6 + rng() * 3.4;
      spDur[s] = 0.65 + rng() * 0.55;
      spAlpha[s] = 0.38 + rng() * 0.34;
      if (reducedMotion) {
        spTimer[s] = s < 5 ? spDur[s] * 0.5 : -10;
      } else {
        // Start ~4 sparkles mid-twinkle on mount, stagger the rest
        spTimer[s] = s < 4 ? (spDur[s] * (0.28 + 0.44 * rng())) : -(0.35 + rng() * 4.4);
      }
    }

    function drawLayer(layerIndex, timeSec) {
      var sprite = layerSprites[layerIndex];
      var start = layerStart[layerIndex];
      var end = layerEnd[layerIndex];

      for (var idx = start; idx < end; idx++) {
        var y = flakeY[idx];
        var fade = 1;
        if (y > fadeStartY) {
          fade = (fadeEndY - y) / fadeRange;
          if (fade <= 0) continue;
        }

        var x = flakeX[idx] + Math.sin(timeSec * flakeFreq[idx] + flakePhase[idx]) * flakeAmp[idx];
        var dr = flakeDrawR[idx];
        if (x + dr < 0 || x - dr > W || y + dr < 0) continue;

        g.globalAlpha = flakeAlpha[idx] * fade;
        g.drawImage(sprite, x - dr, y - dr, dr * 2, dr * 2);
      }
    }

    function renderFrame(timeSec) {
      g.clearRect(0, 0, W, H);

      // 1. Far snow layer (behind ground mist)
      drawLayer(0, timeSec);

      // 2. Drifting ground fog band
      for (var f = 0; f < fogCount; f++) {
        var breath = 0.88 + 0.12 * Math.sin(timeSec * 0.24 + fogPhase[f]);
        var fw = fogW[f];
        var fh = fogH[f];
        g.globalAlpha = fogBaseAlpha[f] * breath;
        g.drawImage(fogSprite, fogX[f] - fw * 0.5, fogY[f] - fh * 0.5, fw, fh);
      }

      // 3. Upper-sky ice sparkles
      for (var k = 0; k < sparkleCount; k++) {
        var timer = spTimer[k];
        if (timer < 0) continue;
        var u = timer / spDur[k];
        if (u <= 0 || u >= 1) continue;
        var env = Math.sin(u * Math.PI);
        var glint = env * env;
        var sr = spR[k] * (0.72 + 0.28 * env);
        g.globalAlpha = spAlpha[k] * glint;
        g.drawImage(sparkleSprite, spX[k] - sr, spY[k] - sr, sr * 2, sr * 2);
      }

      // 4. Mid and foreground snow layers
      drawLayer(1, timeSec);
      drawLayer(2, timeSec);

      g.globalAlpha = 1;
    }

    // Paint initial frame immediately so root element looks complete right after mount
    renderFrame(0);

    if (!reducedMotion && ctx && typeof ctx.onTick === 'function') {
      var simSec = 0;

      ctx.onTick(function (dtMs) {
        var clampedDt = dtMs > 40 ? 40 : (dtMs > 0 ? dtMs : 0);
        if (clampedDt === 0) return;

        var dtSec = clampedDt * 0.001;
        simSec += dtSec;

        // Global wind slowly shifts direction via a sum of incommensurate sines
        var globalWind =
          Math.sin(simSec * 0.16) * 18.5 +
          Math.sin(simSec * 0.067 + 1.35) * 14.0 +
          Math.sin(simSec * 0.29 + 2.8) * 6.5;

        for (var layer = 0; layer < 3; layer++) {
          var windStep = globalWind * layerWindScale[layer] * dtSec;
          var start = layerStart[layer];
          var end = layerEnd[layer];

          for (var idx = start; idx < end; idx++) {
            var nx = flakeX[idx] + windStep;
            if (nx > W + wrapMargin) {
              nx -= wrapSpan;
            } else if (nx < -wrapMargin) {
              nx += wrapSpan;
            }
            flakeX[idx] = nx;

            var ny = flakeY[idx] + flakeVy[idx] * dtSec;
            if (ny >= fadeEndY + 2) {
              ny = -flakeDrawR[idx] - rng() * 24;
              flakeX[idx] = -wrapMargin + rng() * wrapSpan;
              flakePhase[idx] = rng() * TWO_PI;
            }
            flakeY[idx] = ny;
          }
        }

        for (var f = 0; f < fogCount; f++) {
          var fx = fogX[f] + fogVx[f] * dtSec;
          var halfFw = fogW[f] * 0.5;
          var fogSpan = W + fogW[f];
          if (fx > W + halfFw) {
            fx -= fogSpan;
          } else if (fx < -halfFw) {
            fx += fogSpan;
          }
          fogX[f] = fx;
        }

        for (var s = 0; s < sparkleCount; s++) {
          var st = spTimer[s] + dtSec;
          if (spTimer[s] < 0 && st >= 0) {
            spX[s] = 48 + rng() * (W - 96);
            spY[s] = 22 + rng() * 210;
            spR[s] = 3.6 + rng() * 3.4;
            spDur[s] = 0.65 + rng() * 0.55;
            spAlpha[s] = 0.38 + rng() * 0.34;
          } else if (st >= spDur[s]) {
            st = -(1.4 + rng() * 4.2);
          }
          spTimer[s] = st;
        }

        renderFrame(simSec);
      });
    }

    return root;
  }

  if (window.VILLAGE && typeof window.VILLAGE.register === 'function') {
    window.VILLAGE.register({
      id: 'snow',
      mount: mount
    });
  }
})();
