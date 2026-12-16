(function(){
'use strict';
var C = window.SITE, REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
var FRAMES = C.frames, RUNWAY = C.runway, BASE = C.base || C.frames;
/* phones and data-saver get the 960px set; everything else the native-resolution set */
var conn = navigator.connection || {};
/* Self-hosted frames: 1920px set for desktops, 1280px set for phones/tablets and data-saver. */
var SMALL = conn.saveData || (matchMedia('(pointer: coarse)').matches && Math.max(screen.width, screen.height) <= 1366);
var DIR = SMALL ? '/frames/m/' : '/frames/d/';
/* Every loaded frame stays decoded in memory (~3.7 MB each at 1280px). Holding all 299 on a phone or
   tablet exhausts the tab's memory and the browser silently reloads the page. Touch devices therefore
   keep every 2nd (tablets) or 3rd (phones) frame and cross-fade between them, which looks the same. */
var STEP = SMALL ? (Math.min(screen.width, screen.height) < 600 ? 3 : 2) : 1;
document.documentElement.style.setProperty('--runway', RUNWAY);
var $ = function(s, r){ return (r || document).querySelector(s); };
var $$ = function(s, r){ return [].slice.call((r || document).querySelectorAll(s)); };
var clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
var smooth = function(t){ t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
var easeOut = function(t){ return 1 - Math.pow(1 - t, 3); };

/* ---------- smooth scroll ---------- */
var lenis = null;
if (window.Lenis && !REDUCED){ lenis = new Lenis({lerp:.1, wheelMultiplier:1.1, smoothWheel:true}); window.__lenis = lenis; }
$$('a[href^="#"]').forEach(function(a){
  a.addEventListener('click', function(e){
    var id = a.getAttribute('href'); var t = id === '#top' ? 0 : $(id);
    if (t === null) return; e.preventDefault();
    if (lenis) lenis.scrollTo(t, {duration:1.5}); else if (t === 0) scrollTo({top:0, behavior:'smooth'}); else t.scrollIntoView({behavior:'smooth'});
  });
});

/* ---------- frame loading: ordered queue with retry ---------- */
var frames = new Array(FRAMES), queue = [], active = 0, loaded = 0, dirty = true, priming = true;
var requestedFrame = 0, paintedFrame = -1;
var frameConnections = matchMedia('(pointer: coarse)').matches ? 4 : 6;
function prioritizeFrame(pos){
  var target = Math.min(FRAMES - 1, Math.round(pos / STEP) * STEP);
  if (target === requestedFrame) return;
  var direction = target > requestedFrame ? 1 : -1;
  requestedFrame = target;
  if (!queue.length) return;
  var wanted = [target, target + direction * STEP, target - direction * STEP, target + 2 * direction * STEP];
  for (var j = wanted.length - 1; j >= 0; j--){
    var index = queue.findIndex(function(job){ return job.i === wanted[j]; });
    if (index > 0) queue.unshift(queue.splice(index, 1)[0]);
  }
  pump();
}
function pump(){
  while (queue.length){
    // A scroll jump can request its exact frame without waiting behind the
    // background queue, even when all normal connections are already busy.
    var urgent = queue[0].i === requestedFrame;
    if (active >= (priming ? 1 : frameConnections + (urgent ? 1 : 0))) break;
    (function(job){
      active++;
      var im = new Image(); im.decoding = 'async';
      if (job.i === requestedFrame) im.fetchPriority = 'high';
      im.onload = function(){ (im.decode ? im.decode() : Promise.resolve()).catch(function(){}).then(function(){ active--; frames[job.i] = im; loaded++; priming = false; progress(); if (paintedFrame < 0 || Math.abs(job.i - requestedFrame) <= Math.max(1, Math.abs(paintedFrame - requestedFrame))) dirty = true; pump(); }); };
      im.onerror = function(){ active--; if (job.tries++ < 2) setTimeout(function(){ queue.unshift(job); pump(); }, 300 * job.tries); else { loaded++; progress(); pump(); } };
      im.src = DIR + String(job.i + 1).padStart(3, '0') + '.webp' + (C.v ? '?v=' + C.v : '');
    })(queue.shift());
  }
}
/* coarse to fine: every 8th frame first so the whole film is scrubbable almost at once, then the gaps fill in */
var seen = {};
[8, 4, 2, 1].forEach(function(st){ for (var i = 0; i < FRAMES; i += st * STEP) if (!seen[i]){ seen[i] = 1; queue.push({i:i, tries:0}); } });
if (!seen[FRAMES - 1]) queue.splice(Math.ceil(FRAMES / 8), 0, {i:FRAMES - 1, tries:0});
pump();

var loadbar = $('#loadbar'), loadnum = $('#loadnum'), born = performance.now(), opened = false, NEED = Math.ceil(FRAMES / (8 * STEP)) + 1;
function progress(){
  var p = Math.min(1, loaded / NEED);
  if (loadbar) loadbar.style.transform = 'scaleX(' + p + ')';
  if (loadnum) loadnum.textContent = String(Math.round(p * 100)).padStart(2, '0');
  if (loaded >= 1) open();
}
function open(){
  if (opened) return; opened = true;
  setTimeout(function(){
    $('#loader').classList.add('out');
    document.body.classList.remove('loading');
    document.body.classList.add('ready');
    setTimeout(function(){ var l = $('#loader'); if (l) l.remove(); }, 250);
  }, 0);
}
setTimeout(open, 8000);

/* ---------- canvas ---------- */
var canvas = $('#seq'), ctx = canvas.getContext('2d', {alpha:false}), film = $('.film');
var cw = 0, ch = 0, heroInset = 0, lastKey = '';
ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
var FOCUS = C.focus || [[0, .5], [BASE - 1, .5]];
function focusAt(f){
  for (var i = 1; i < FOCUS.length; i++) if (f <= FOCUS[i][0]){
    var p = FOCUS[i-1], q = FOCUS[i], t = (f - p[0]) / Math.max(1, q[0] - p[0]); return p[1] + (q[1] - p[1]) * t;
  }
  return FOCUS[FOCUS.length - 1][1];
}
function size(){
  var dpr = Math.min(window.devicePixelRatio || 1, 2), r = film.getBoundingClientRect();
  var w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
  var inset = Math.min(Math.max(0, h - 1), Math.round((parseFloat(getComputedStyle(film).paddingTop) || 0) * dpr));
  if (w !== cw || h !== ch || inset !== heroInset){ cw = canvas.width = w; ch = canvas.height = h; heroInset = inset; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; dirty = true; }
}
/* C.fit (landscape only): draw the film smaller than cover, placed at C.fitX, for footage shot on a
   plain background that the canvas fill can continue seamlessly (C.fill) */
function fitScale(){ return (C.fit && cw > (ch - heroInset) * 1.15) ? C.fit : 1; }
function drawCover(im, fx, zoom){
  var sw = im.naturalWidth, sh = im.naturalHeight, f = fitScale(), available = Math.max(1, ch - heroInset), s = Math.max(cw / sw, available / sh) * zoom * f, dw = sw * s, dh = sh * s;
  var dx = dw <= cw ? (cw - dw) * (C.fitX == null ? .5 : C.fitX) : Math.min(0, Math.max(cw - dw, cw / 2 - dw * fx));
  var dy = heroInset + (available - dh) / 2;
  ctx.drawImage(im, 0, 0, sw, sh, dx, dy, dw, dh);
}
function nearest(i){ for (var d = 0; d < FRAMES; d++){ if (frames[i - d]) return i - d; if (frames[i + d]) return i + d; } return -1; }
function paint(pos, zoom){
  prioritizeFrame(pos);
  var key = pos.toFixed(2) + '|' + cw + '|' + zoom.toFixed(3);
  if (!dirty && key === lastKey) return;
  var a = Math.floor(pos / STEP) * STEP, b = Math.min(FRAMES - 1, a + STEP), frac = b > a ? (pos - a) / (b - a) : 0, ia = nearest(a);
  if (ia < 0) return;
  lastKey = key; dirty = false; paintedFrame = ia;
  var fx = focusAt(pos * (BASE - 1) / Math.max(1, FRAMES - 1));
  ctx.globalAlpha = 1;
  ctx.save(); ctx.beginPath(); ctx.rect(0, heroInset, cw, ch - heroInset); ctx.clip();
  if (fitScale() < 1){ ctx.fillStyle = C.fill || '#000'; ctx.fillRect(0, 0, cw, ch); }
  drawCover(frames[ia], fx, zoom);
  if (frac > .01 && frames[b] && b !== ia){ ctx.globalAlpha = frac; drawCover(frames[b], fx, zoom); ctx.globalAlpha = 1; }
  ctx.restore();
  // Extend only the scene edge under the glass, never the rocket artwork.
  if (heroInset > 0) ctx.drawImage(canvas, 0, heroInset, cw, 1, 0, 0, cw, heroInset);
}

/* ---------- hero beats ---------- */
var beats = $$('.beat').map(function(el){ return {el:el, a:+el.dataset.from, b:+el.dataset.to, o:-1}; });
var fills = $$('.chap-rail i'), chapNames = $$('.chap-names span'), chapNum = $('#chapnum');
var current = -1;
function heroBeats(pos){
  var act = 0;
  for (var k = 0; k < beats.length; k++){
    var bt = beats[k];
    var fin = smooth((pos - (bt.a - .5)) / 1.4), fout = 1 - smooth((pos - (bt.b - .9)) / 1.4);
    var o = (bt.a <= 0 ? 1 : fin) * (k === beats.length - 1 ? 1 : fout);
    o = Math.round(o * 100) / 100;
    if (o !== bt.o){
      bt.o = o; bt.el.style.opacity = o; bt.el.style.visibility = o > 0 ? 'visible' : 'hidden';
      bt.el.style.setProperty('--o', o);
      bt.el.classList.toggle('on', o > .6);
    }
    if (pos >= bt.a - .5) act = k;
    if (fills[k]) fills[k].style.transform = 'scaleX(' + clamp((pos - bt.a) / (bt.b + 1 - bt.a), 0, 1).toFixed(3) + ')';
  }
  if (act !== current){
    current = act;
    chapNames.forEach(function(n, j){ n.classList.toggle('on', j === act); });
    if (chapNum) chapNum.textContent = String(act + 1).padStart(2, '0');
  }
}

/* ---------- split words for headline reveals ---------- */
$$('[data-split]').forEach(function(el){
  var words = el.textContent.trim().split(/\s+/); el.setAttribute('aria-label', el.textContent.trim()); el.textContent = '';
  words.forEach(function(w, k){
    var o = document.createElement('span'); o.className = 'w'; o.setAttribute('aria-hidden', 'true');
    var i = document.createElement('span'); i.className = 'wi'; i.textContent = w; i.style.transitionDelay = (k * 45) + 'ms';
    if (el.dataset.accent && el.dataset.accent.split(',').indexOf(String(k)) > -1) i.classList.add('acc');
    o.appendChild(i); el.appendChild(o); if (k < words.length - 1) el.appendChild(document.createTextNode(' '));
  });
});

/* ---------- words that light up as they pass the reading line ---------- */
var lights = $$('[data-light]').map(function(el){
  var parts = el.textContent.trim().split(/\s+/); el.textContent = ''; var ws = [];
  parts.forEach(function(w, k){ var s = document.createElement('span'); s.textContent = w; el.appendChild(s); if (k < parts.length - 1) el.appendChild(document.createTextNode(' ')); ws.push(s); });
  return {el:el, words:ws, n:-1};
});

/* ---------- reveal on enter (visible by default; only things below the fold get the pre-state) ---------- */
var counters = $$('[data-count]');
function runCount(el){
  var to = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), t0 = performance.now(), dur = 1600;
  var fmt = function(v){ return v.toLocaleString('en-US', {minimumFractionDigits:dec, maximumFractionDigits:dec}); };
  if (REDUCED){ el.textContent = fmt(to); return; }
  (function tick(now){ var p = clamp((now - t0) / dur, 0, 1); el.textContent = fmt(to * easeOut(p)); if (p < 1) requestAnimationFrame(tick); })(t0);
}
if ('IntersectionObserver' in window && !REDUCED){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (!e.isIntersecting) return;
      var t = e.target; t.classList.remove('pre'); t.classList.add('in');
      if (t.hasAttribute('data-count')) runCount(t);
      $$('[data-count]', t).forEach(runCount);
      io.unobserve(t);
    });
  }, {rootMargin:'0px 0px -10% 0px'});
  $$('.rv, [data-split], [data-count]').forEach(function(el){
    if (el.closest('.rv') && el.closest('.rv') !== el && !el.hasAttribute('data-split')) return;
    if (el.getBoundingClientRect().top > innerHeight * .9) el.classList.add('pre'); else { el.classList.add('in'); }
    io.observe(el);
  });
} else {
  $$('.rv, [data-split]').forEach(function(el){ el.classList.add('in'); });
  counters.forEach(function(el){ el.textContent = (+el.dataset.count).toLocaleString('en-US'); });
}

/* ---------- pinned horizontal rails ---------- */
var rails = $$('.hs').map(function(sec){ return {sec:sec, row:$('.hs-row', sec), bar:$('.hs-bar i', sec), top:0, len:0, dist:0}; });
function layoutRails(){
  rails.forEach(function(r){
    r.dist = Math.max(0, r.row.scrollWidth - innerWidth);
    r.sec.style.height = (innerHeight + r.dist) + 'px';
    r.top = r.sec.getBoundingClientRect().top + window.scrollY;
  });
}

/* ---------- parallax + marquee ---------- */
var pars = $$('[data-par]').map(function(el){ return {el:el, k:+el.dataset.par, top:0, h:0}; });
function layoutPars(){ pars.forEach(function(p){ var r = p.el.parentNode.getBoundingClientRect(); p.top = r.top + window.scrollY; p.h = r.height; }); }
var mqs = $$('.mq').map(function(m){
  var row = $('.mq-row', m); row.innerHTML += row.innerHTML; row.setAttribute('aria-hidden', 'true');
  return {row:row, x:0, dir:+(m.dataset.dir || -1), speed:+(m.dataset.speed || 40)};
});

/* ---------- the loop ---------- */
var lastY = window.scrollY, vel = 0, lastT = performance.now(), filmOn = true;
function frame(now){
  if (lenis) lenis.raf(now);
  var dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
  var y = window.scrollY, vh = innerHeight, s = y / vh;
  vel += ((y - lastY) / Math.max(dt, .001) - vel) * .12; lastY = y;
  var hp = clamp(s / RUNWAY, 0, 1), pos = hp * (FRAMES - 1), bpos = hp * (BASE - 1);

  var visible = s < RUNWAY + 1.05;
  if (visible !== filmOn){ filmOn = visible; film.style.visibility = visible ? 'visible' : 'hidden'; }
  if (visible){
    var zoom = 1 + (C.zoom || 0) * clamp((s - RUNWAY) / 1, 0, 1);
    paint(pos, zoom);
    heroBeats(bpos);
  }
  document.body.classList.toggle('moved', s > .03);
  document.body.classList.toggle('past', s > RUNWAY + .85);
  if (vel > 60) document.body.classList.add('down'); else if (vel < -60) document.body.classList.remove('down');
  document.documentElement.style.setProperty('--hp', hp.toFixed(4));
  document.documentElement.style.setProperty('--out', clamp((s - RUNWAY) / 1, 0, 1).toFixed(3));

  lights.forEach(function(L){
    var r = L.el.getBoundingClientRect();
    var p = REDUCED ? 1 : clamp((vh * .85 - r.top) / (r.height + vh * .35), 0, 1), n = Math.round(p * L.words.length);
    if (n !== L.n){ L.n = n; for (var w = 0; w < L.words.length; w++) L.words[w].classList.toggle('lit', w < n); }
  });

  rails.forEach(function(r){
    var p = r.dist ? clamp((y - r.top) / r.dist, 0, 1) : 0;
    r.row.style.transform = 'translate3d(' + (-p * r.dist).toFixed(1) + 'px,0,0)';
    if (r.bar) r.bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    r.sec.style.setProperty('--p', p.toFixed(3));
  });

  if (!REDUCED){
    pars.forEach(function(p){
      var c = (p.top + p.h / 2) - (y + vh / 2);
      if (Math.abs(c) < vh * 1.6) p.el.style.transform = 'translate3d(0,' + (c * p.k).toFixed(1) + 'px,0)';
    });
    var boost = 1 + Math.min(5, Math.abs(vel) / 900);
    mqs.forEach(function(m){
      var half = m.row.scrollWidth / 2; if (!half) return;
      m.x += m.dir * m.speed * boost * dt * (vel < 0 ? -1 : 1);
      if (m.x <= -half) m.x += half; if (m.x > 0) m.x -= half;
      m.row.style.transform = 'translate3d(' + m.x.toFixed(1) + 'px,0,0)';
    });
  }
  if (C.onFrame) C.onFrame({pos:bpos, hp:hp, s:s, y:y, vh:vh, vel:vel, dt:dt});
  requestAnimationFrame(frame);
}

var lw = 0, lh = 0;
function relayout(force){
  if (!force && Math.abs(innerWidth - lw) < 20 && Math.abs(innerHeight - lh) < 20) return;
  lw = innerWidth; lh = innerHeight; size(); layoutRails(); layoutPars();
  if (C.onLayout) C.onLayout();
}
addEventListener('resize', function(){ relayout(false); });
addEventListener('orientationchange', function(){ setTimeout(function(){ relayout(true); }, 220); });
addEventListener('load', function(){ relayout(true); });
relayout(true);
if (C.init) C.init({lenis:lenis, reduced:REDUCED});
requestAnimationFrame(frame);
})();
