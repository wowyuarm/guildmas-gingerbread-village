/* Gingerbread Village — supervisor core.
   Owns the 1600x900 stage, the frame clock, the audio bus and the module registry. */
(function () {
  'use strict';

  var W = 1600, H = 900, GROUND = 760;
  var modules = [];
  var tickers = [];
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- audio bus: created on first user gesture, never throws ---- */
  var actx = null;
  function ensureAudio() {
    if (actx) return actx;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      actx = new AC();
    } catch (e) { actx = null; }
    return actx;
  }
  function note(freq, dur, opts) {
    var ac = ensureAudio();
    if (!ac || !freq) return;
    opts = opts || {};
    var t0 = ac.currentTime + (opts.delay || 0);
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = opts.type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    var peak = (opts.gain == null ? 0.12 : opts.gain);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(peak, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.max(0.05, dur || 0.25));
    osc.connect(gain).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + Math.max(0.06, dur || 0.25) + 0.02);
  }
  function noise(dur, opts) {
    var ac = ensureAudio();
    if (!ac) return;
    opts = opts || {};
    var len = Math.floor(ac.sampleRate * Math.max(0.05, dur || 0.2));
    var buf = ac.createBuffer(1, len, ac.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = ac.createBufferSource();
    var gain = ac.createGain();
    var filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = opts.freq || 1400;
    gain.gain.value = opts.gain == null ? 0.06 : opts.gain;
    src.buffer = buf;
    src.connect(filter).connect(gain).connect(ac.destination);
    src.start(ac.currentTime + (opts.delay || 0));
  }
  var audio = {
    note: note,
    chord: function (freqs, dur, opts) {
      (freqs || []).forEach(function (f, i) {
        note(f, dur, Object.assign({}, opts, { delay: (opts && opts.delay || 0) + i * (opts && opts.spread || 0.09) }));
      });
    },
    noise: noise
  };

  var ctx = {
    W: W, H: H, groundY: GROUND,
    reducedMotion: reduced,
    audio: audio,
    onTick: function (fn) { tickers.push(fn); }
  };

  /* ---- registry ---- */
  var scenes = [];
  window.VILLAGE = {
    register: function (mod) {
      if (!mod || !mod.id || typeof mod.mount !== 'function') return;
      modules.push(mod);
    },
    mountAll: function (host) {
      var mounted = 0;
      modules.forEach(function (mod) {
        var el;
        try {
          el = mod.mount(ctx);
        } catch (e) {
          console.error('[village] module failed:', mod.id, e);
          return;
        }
        if (!el) return;
        el.setAttribute('data-plot', mod.id);
        host.appendChild(el);
        mounted++;
      });
      return mounted;
    },
    ctx: ctx
  };

  /* ---- stage fitting ---- */
  function fit() {
    var stage = document.querySelector('.stage');
    if (!stage) return;
    var s = Math.min(window.innerWidth / W, window.innerHeight / H);
    stage.style.transform = 'translate(-50%, -50%) scale(' + s.toFixed(4) + ')';
  }

  /* ---- night sky: stars, generated once ---- */
  function sky() {
    var host = document.querySelector('.stars');
    if (!host) return;
    var frag = document.createDocumentFragment();
    var rnd = mulberry(20261209);
    for (var i = 0; i < 150; i++) {
      var s = document.createElement('i');
      var x = rnd() * W;
      var y = rnd() * 620;
      var r = 0.5 + Math.pow(rnd(), 2.2) * 1.9;
      // denser and brighter toward the top of the frame
      s.style.cssText =
        'left:' + x.toFixed(1) + 'px;top:' + y.toFixed(1) + 'px;' +
        'width:' + (r * 2).toFixed(1) + 'px;height:' + (r * 2).toFixed(1) + 'px;' +
        'opacity:' + (0.18 + rnd() * 0.55).toFixed(2) + ';' +
        'animation-duration:' + (2.4 + rnd() * 5).toFixed(2) + 's;' +
        'animation-delay:-' + (rnd() * 6).toFixed(2) + 's;';
      frag.appendChild(s);
    }
    host.appendChild(frag);
  }
  function mulberry(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  /* ---- egg counter in the HUD ---- */
  var found = {};
  function eggs() {
    var out = document.querySelector('.egg-count');
    if (!out) return;
    document.addEventListener('village-egg', function (ev) {
      if (!ev.detail) return;
      found[ev.detail] = 1;
      out.textContent = Object.keys(found).length;
      out.parentNode.classList.add('is-hit');
      setTimeout(function () { out.parentNode.classList.remove('is-hit'); }, 500);
    });
    // generic detector: any click inside a plot counts that plot as discovered
    document.addEventListener('pointerdown', function (ev) {
      var plot = ev.target.closest && ev.target.closest('[data-plot]');
      if (!plot) return;
      var id = plot.getAttribute('data-plot');
      if (found[id]) return;
      document.dispatchEvent(new CustomEvent('village-egg', { detail: id }));
    }, true);
  }

  /* ---- boot ---- */
  function boot() {
    sky();
    var host = document.querySelector('.scene');
    var n = window.VILLAGE.mountAll(host);
    console.log('[village] plots mounted:', n + '/' + modules.length);
    eggs();
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('pointerdown', ensureAudio, { once: true });
    window.addEventListener('keydown', ensureAudio, { once: true });

    var last = performance.now();
    function frame(now) {
      var dt = Math.min(48, now - last);
      last = now;
      for (var i = 0; i < tickers.length; i++) {
        try { tickers[i](dt, now); } catch (e) { /* a plot must never break the frame */ }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    document.documentElement.classList.add('is-ready');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
