/*!
 * VESPRA — Creative Studio HTML Template
 * Version: 1.0.0  ·  File: vespra.js  ·  Vanilla JS, no dependencies.
 *
 * Every feature is an independent module that only runs when its markup
 * exists on the page. Remove a module by deleting its line in `boot()`.
 *
 * MODULES
 *  preloader · transitions · header · menu · cursor · magnetic · split ·
 *  reveal · counters · clocks · parallax · marquee · lens · hoverPeek ·
 *  projectList · dragScroll · beforeAfter · outlineDrag · accordion ·
 *  slider · player · filters · viewToggle · heatmap · eyes · forms ·
 *  countdown · readingProgress · toc · toTop · lost · tilt · copy · misc
 */
(function (window, document) {
  'use strict';

  var docEl = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var lerp = function (a, b, n) { return a + (b - a) * n; };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var store = {
    get: function (k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) { /* storage blocked */ } }
  };
  var mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  window.addEventListener('pointermove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  /* ------------------------------------------------------------------
     Preloader — eclipse counter, shown once per browser session
     ------------------------------------------------------------------ */
  function preloader() {
    var pl = $('.preloader'); if (!pl) return;
    if (store.get('vespra-visited') || reduce) { pl.remove(); return; }
    store.set('vespra-visited', '1');
    var count = $('.preloader__count', pl), moon = $('.preloader__moon', pl), start = performance.now(), dur = 1700;
    (function frame(now) {
      var p = clamp((now - start) / dur, 0, 1), e = 1 - Math.pow(1 - p, 3);
      if (count) count.textContent = String(Math.round(e * 100)).padStart(3, '0');
      if (moon) moon.style.setProperty('--p', (100 - e * 100) + '%');
      if (p < 1) requestAnimationFrame(frame); else setTimeout(function () { pl.classList.add('is-done'); docEl.classList.add('is-loaded'); setTimeout(function () { pl.remove(); }, 1200); }, 250);
    })(start);
  }

  /* ------------------------------------------------------------------
     Page transitions — two-panel curtain between internal pages
     ------------------------------------------------------------------ */
  function transitions() {
    var c = $('.curtain'); if (!c || reduce) return;
    var lab = $('.curtain__label', c);
    if (store.get('vespra-curtain')) {
      if (lab) lab.innerHTML = store.get('vespra-curtain-label') || '';
      store.set('vespra-curtain', '');
      c.classList.add('is-cover');
      requestAnimationFrame(function () { requestAnimationFrame(function () { c.classList.remove('is-cover'); c.classList.add('is-out'); }); });
      setTimeout(function () { c.classList.remove('is-out'); }, 1100);
    }
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return;
      var href = a.getAttribute('href');
      if (!href || href.charAt(0) === '#' || a.target === '_blank' || a.hasAttribute('download') || a.hasAttribute('data-no-transition')) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (/^(mailto|tel|javascript):/i.test(href)) return;
      var url; try { url = new URL(a.href, location.href); } catch (err) { return; }
      if (url.origin !== location.origin && location.protocol !== 'file:') return;
      if (url.pathname === location.pathname && url.hash) return;
      e.preventDefault();
      var name = a.getAttribute('data-title') || (a.textContent || '').replace(/[↗→←↓↑✺]/g, '').replace(/\s+/g, ' ').trim();
      if (name.length > 18 || !name) name = 'Buildaze';
      var parts = name.split(' '), label = parts.length > 1 ? parts.slice(0, -1).join(' ') + ' <i>' + parts[parts.length - 1] + '</i>' : name;
      if (lab) lab.innerHTML = label; store.set('vespra-curtain-label', label);
      docEl.classList.remove('is-menu-open');
      c.classList.remove('is-out'); c.classList.add('is-in');
      store.set('vespra-curtain', '1');
      setTimeout(function () { location.href = a.href; }, 900);
    });
    window.addEventListener('pageshow', function (e) { if (e.persisted) { c.classList.remove('is-in', 'is-cover'); } });
  }

  /* ------------------------------------------------------------------
     Header — compacts on scroll, hides on scroll-down, returns on up
     ------------------------------------------------------------------ */
  function header() {
    var h = $('.hdr'); if (!h) return;
    var last = 0, ticking = false;
    function update() {
      var y = window.scrollY;
      h.classList.toggle('is-scrolled', y > 40);
      if (!docEl.classList.contains('is-menu-open')) h.classList.toggle('is-hidden', y > 300 && y > last + 2);
      if (y < last - 2) h.classList.remove('is-hidden');
      last = y; ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------
     Fullscreen menu overlay
     ------------------------------------------------------------------ */
  function menu() {
    var btns = $$('[data-menu-toggle]'); if (!btns.length) return;
    var menuEl = $('.menu');
    function set(open) {
      docEl.classList.toggle('is-menu-open', open);
      btns.forEach(function (b) { b.setAttribute('aria-expanded', open); });
      if (menuEl) { if (open) menuEl.removeAttribute('inert'); else menuEl.setAttribute('inert', ''); }
      if (open) { var f = $('a', menuEl); if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 500); }
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { set(!docEl.classList.contains('is-menu-open')); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }

  /* ------------------------------------------------------------------
     Custom cursor + contextual label  (data-cursor="View")
     ------------------------------------------------------------------ */
  function cursor() {
    if (!finePointer || reduce) return;
    var c = document.createElement('div'); c.className = 'cursor'; c.innerHTML = '<div class="cursor__ring"></div><div class="cursor__dot"></div>';
    var l = document.createElement('div'); l.className = 'cursor-label';
    document.body.appendChild(c); document.body.appendChild(l); docEl.classList.add('has-cursor');
    var ring = $('.cursor__ring', c), dot = $('.cursor__dot', c), rx = mouse.x, ry = mouse.y, lx = rx, ly = ry;
    (function loop() {
      rx = lerp(rx, mouse.x, .18); ry = lerp(ry, mouse.y, .18); lx = lerp(lx, mouse.x, .12); ly = lerp(ly, mouse.y, .12);
      dot.style.transform = 'translate(' + mouse.x + 'px,' + mouse.y + 'px)';
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      l.style.transform = 'translate(' + lx + 'px,' + ly + 'px) scale(' + (l.classList.contains('is-on') ? 1 : 0) + ')';
      requestAnimationFrame(loop);
    })();
    document.addEventListener('pointerover', function (e) {
      var t = e.target.closest('[data-cursor]');
      if (t) { l.textContent = t.getAttribute('data-cursor'); l.classList.add('is-on'); l.classList.toggle('is-sun', t.getAttribute('data-cursor-color') === 'sun'); c.style.opacity = 0; return; }
      l.classList.remove('is-on'); c.style.opacity = 1;
      c.classList.toggle('is-hover', !!e.target.closest('a, button, [data-cursor-hover], label, .chip'));
    });
    document.addEventListener('pointerleave', function () { c.style.opacity = 0; });
  }

  /* ------------------------------------------------------------------
     Magnetic elements  (data-magnetic, optional strength value)
     ------------------------------------------------------------------ */
  function magnetic() {
    if (!finePointer || reduce) return;
    $$('[data-magnetic]').forEach(function (el) {
      var k = parseFloat(el.getAttribute('data-magnetic')) || .3;
      el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(); el.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * k + 'px,' + (e.clientY - r.top - r.height / 2) * k + 'px)'; });
      el.addEventListener('pointerleave', function () { el.style.transition = 'transform .7s cubic-bezier(.22,1,.36,1)'; el.style.transform = ''; setTimeout(function () { el.style.transition = ''; }, 700); });
    });
  }

  /* ------------------------------------------------------------------
     Split text into words for staggered reveals  (data-split)
     ------------------------------------------------------------------ */
  function split() {
    $$('[data-split]').forEach(function (root) {
      var i = 0;
      (function walk(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var parts = n.textContent.split(/(\s+)/), frag = document.createDocumentFragment();
            parts.forEach(function (p) {
              if (!p) return;
              if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
              var w = document.createElement('span'); w.className = 'split-word';
              var inner = document.createElement('span'); inner.style.setProperty('--i', i++); inner.textContent = p;
              w.appendChild(inner); frag.appendChild(w);
            });
            n.parentNode.replaceChild(frag, n);
          } else if (n.nodeType === 1 && n.tagName !== 'BR' && !n.classList.contains('pill') && !n.hasAttribute('data-no-split')) walk(n);
          else if (n.nodeType === 1 && n.tagName !== 'BR') { var w2 = document.createElement('span'); w2.className = 'split-word'; var in2 = document.createElement('span'); in2.style.setProperty('--i', i++); n.parentNode.replaceChild(w2, n); in2.appendChild(n); w2.appendChild(in2); }
        });
      })(root);
      if (!root.hasAttribute('data-reveal')) root.setAttribute('data-inview', '');
    });
  }

  /* ------------------------------------------------------------------
     Reveal on scroll — adds .is-in to observed elements
     ------------------------------------------------------------------ */
  function reveal() {
    var targets = $$('[data-reveal], [data-inview], [data-split], [data-count], .skills, .rise, .heat, .skr');
    if (!('IntersectionObserver' in window) || reduce) { targets.forEach(function (t) { t.classList.add('is-in'); t.dispatchEvent(new CustomEvent('vespra:in')); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); en.target.dispatchEvent(new CustomEvent('vespra:in')); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -4% 0px', threshold: .01 });
    targets.forEach(function (t) { io.observe(t); });
  }

  /* ------------------------------------------------------------------
     Count-up numbers  (data-count="1284" data-decimals="1")
     ------------------------------------------------------------------ */
  function counters() {
    $$('[data-count]').forEach(function (el) {
      var to = parseFloat(el.getAttribute('data-count')), dec = parseInt(el.getAttribute('data-decimals') || 0, 10), pad = parseInt(el.getAttribute('data-pad') || 0, 10);
      var fmt = function (v) { var s = v.toFixed(dec); if (to >= 1000) s = Number(s).toLocaleString('en-US', { minimumFractionDigits: dec }); return pad ? s.padStart(pad, '0') : s; };
      el.textContent = fmt(0);
      el.addEventListener('vespra:in', function () {
        var t0 = performance.now(), d = 1800;
        (function f(n) { var p = clamp((n - t0) / d, 0, 1); el.textContent = fmt(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(f); })(t0);
      });
    });
  }

  /* ------------------------------------------------------------------
     Live clocks  (data-clock="Europe/London" data-format="hm|hms|h12")
     ------------------------------------------------------------------ */
  function clocks() {
    var els = $$('[data-clock]'); if (!els.length) return;
    function tick() {
      var now = new Date();
      els.forEach(function (el) {
        var tz = el.getAttribute('data-clock') || undefined, f = el.getAttribute('data-format') || 'hm', o = { hour: f === 'h12' ? 'numeric' : '2-digit', minute: '2-digit', hour12: f === 'h12' };
        if (f === 'hms') o.second = '2-digit';
        try { o.timeZone = tz; var s = new Intl.DateTimeFormat('en-GB', o).format(now); if (f === 'h12') { var p = s.split(' '); el.innerHTML = p[0] + ' <span class="it">' + (p[1] || '').toLowerCase() + '</span>'; } else el.textContent = s; } catch (e) { /* unsupported tz */ }
      });
    }
    tick(); setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------
     Parallax  (data-speed="0.15", negative values move up)
     ------------------------------------------------------------------ */
  function parallax() {
    var els = $$('[data-speed]'); if (!els.length || reduce) return;
    function update() {
      var vh = window.innerHeight;
      els.forEach(function (el) { var r = el.parentElement.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return; var c = r.top + r.height / 2 - vh / 2; el.style.transform = 'translate3d(0,' + (c * -parseFloat(el.getAttribute('data-speed'))).toFixed(1) + 'px,0)'; });
      requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  /* ------------------------------------------------------------------
     Infinite marquee — duplicates content for a seamless loop
     ------------------------------------------------------------------ */
  function marquee() {
    $$('[data-marquee]').forEach(function (m) {
      var tr = $('.marquee__track', m); if (!tr || tr.__done) return; tr.__done = true;
      var base = tr.innerHTML, guard = 0;
      while (tr.scrollWidth < window.innerWidth * 1.2 && guard++ < 10) tr.innerHTML += base;
      tr.innerHTML += tr.innerHTML;
      $$('*', tr).forEach(function (n, i) { if (i >= tr.children.length / 2) n.setAttribute('aria-hidden', 'true'); });
      if (m.getAttribute('data-speed-s')) tr.style.setProperty('--speed', m.getAttribute('data-speed-s') + 's');
    });
  }

  /* ------------------------------------------------------------------
     Lens — inverting circle that follows the cursor inside its section
     ------------------------------------------------------------------ */
  function lens() {
    $$('[data-lens]').forEach(function (sec) {
      var ln = $('.lens', sec); if (!ln || !finePointer || reduce) return;
      var x = null, y = null, tx, ty, active = false;
      sec.addEventListener('pointerenter', function () { active = true; });
      sec.addEventListener('pointerleave', function () { active = false; });
      (function loop() {
        if (active) {
          var r = sec.getBoundingClientRect(), w = ln.offsetWidth;
          tx = mouse.x - r.left - w / 2; ty = mouse.y - r.top - w / 2;
          if (x === null) { x = ln.offsetLeft; y = ln.offsetTop; }
          x = lerp(x, tx, .1); y = lerp(y, ty, .1);
          ln.style.left = x + 'px'; ln.style.top = y + 'px';
        }
        requestAnimationFrame(loop);
      })();
    });
  }

  /* ------------------------------------------------------------------
     Hover peek — floating preview that follows the cursor over rows
     (add data-peek="artName" to any row)
     ------------------------------------------------------------------ */
  function hoverPeek() {
    var rows = $$('[data-peek], [data-peek-img]'); if (!rows.length || !finePointer) return;
    var pk = document.createElement('div'); pk.className = 'hover-peek'; document.body.appendChild(pk);
    var x = mouse.x, y = mouse.y;
    rows.forEach(function (r) {
      r.addEventListener('pointerenter', function () {
        var img = r.getAttribute('data-peek-img');
        pk.classList.toggle('is-img', !!img);
        if (img) pk.innerHTML = '<img src="' + img + '" alt="">';
        else { pk.innerHTML = '<svg data-art="' + r.getAttribute('data-peek') + '"></svg>'; if (window.VespraArt) window.VespraArt.renderAll(pk); }
        pk.classList.add('is-on');
      });
      r.addEventListener('pointerleave', function () { pk.classList.remove('is-on'); });
    });
    (function loop() { x = lerp(x, mouse.x + 160, .14); y = lerp(y, mouse.y, .14); pk.style.left = x + 'px'; pk.style.top = y + 'px'; requestAnimationFrame(loop); })();
  }

  /* ------------------------------------------------------------------
     Project list (Home 4) — swaps a tilted preview per hovered row
     ------------------------------------------------------------------ */
  function projectList() {
    $$('.plist').forEach(function (list) {
      var pv = $('.plist__preview', list); if (!pv) return;
      var arts = $$('svg, img', pv), rows = $$('.prow', list);
      function show(i, row, e) {
        arts.forEach(function (a, j) { a.classList.toggle('is-active', j === i); });
        var lr = list.getBoundingClientRect(), rr = row.getBoundingClientRect();
        var px = e ? clamp(e.clientX - lr.left + 40, 200, lr.width - 320) : lr.width * .5;
        pv.style.setProperty('--x', px + 'px'); pv.style.setProperty('--y', (rr.top - lr.top + rr.height / 2 - 190) + 'px');
        pv.style.setProperty('--r', (i % 2 ? 5 : -5) + 'deg');
      }
      rows.forEach(function (row, i) {
        row.addEventListener('pointerenter', function (e) { show(i, row, e); });
        row.addEventListener('pointermove', function (e) { show(i, row, e); });
      });
      list.addEventListener('pointerleave', function () { var a = $('.prow.is-active', list); if (a) show(rows.indexOf(a), a); });
      var act = $('.prow.is-active', list); if (act) setTimeout(function () { show(rows.indexOf(act), act); }, 50);
    });
  }

  /* ------------------------------------------------------------------
     Drag-to-scroll strips with arrows + progress  (data-drag-scroll)
     ------------------------------------------------------------------ */
  function dragScroll() {
    $$('[data-drag-scroll]').forEach(function (tr) {
      var down = false, sx = 0, sl = 0, moved = 0, sec = tr.closest('section') || document;
      tr.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; moved = 0; sx = e.clientX; sl = tr.scrollLeft; });
      window.addEventListener('pointermove', function (e) { if (!down) return; var dx = e.clientX - sx; moved = Math.abs(dx); if (moved > 4) tr.classList.add('is-drag'); tr.scrollLeft = sl - dx; });
      window.addEventListener('pointerup', function () { down = false; setTimeout(function () { tr.classList.remove('is-drag'); }, 0); });
      tr.addEventListener('click', function (e) { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
      var bar = $('.strip__prog', sec), cnt = $('[data-strip-count]', sec), items = tr.children.length;
      function upd() { var max = tr.scrollWidth - tr.clientWidth, p = max > 0 ? tr.scrollLeft / max : 0; if (bar) bar.style.setProperty('--p', p); if (cnt) cnt.textContent = String(Math.min(items, Math.round(p * (items - 1)) + 1)).padStart(2, '0'); }
      tr.addEventListener('scroll', upd, { passive: true }); upd();
      var step = function () { return Math.min(tr.clientWidth * .8, 480); };
      $$('[data-strip-prev]', sec).forEach(function (b) { b.addEventListener('click', function () { tr.scrollBy({ left: -step(), behavior: 'smooth' }); }); });
      $$('[data-strip-next]', sec).forEach(function (b) { b.addEventListener('click', function () { tr.scrollBy({ left: step(), behavior: 'smooth' }); }); });
    });
  }

  /* ------------------------------------------------------------------
     Before / after comparison slider  (data-ba)
     ------------------------------------------------------------------ */
  function beforeAfter() {
    $$('[data-ba]').forEach(function (ba) {
      var drag = false, x = 50, tx = 50, running = false;
      ba.style.setProperty('--x', '50%');
      function loop() { x = lerp(x, tx, reduce ? 1 : .16); if (Math.abs(tx - x) < .05) { x = tx; running = false; } ba.style.setProperty('--x', x.toFixed(2) + '%'); ba.setAttribute('aria-valuenow', Math.round(x)); if (running) requestAnimationFrame(loop); }
      function go(v) { tx = clamp(v, 2, 98); if (!running) { running = true; requestAnimationFrame(loop); } }
      function set(e) { var r = ba.getBoundingClientRect(); go((e.clientX - r.left) / r.width * 100); }
      ba.addEventListener('pointerdown', function (e) { drag = true; set(e); try { ba.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } });
      ba.addEventListener('pointermove', function (e) { if (drag || (e.pointerType === 'mouse' && finePointer)) set(e); });
      ba.addEventListener('pointerup', function () { drag = false; });
      ba.addEventListener('pointerleave', function () { if (!drag) go(50); });
      ba.setAttribute('tabindex', '0'); ba.setAttribute('role', 'slider'); ba.setAttribute('aria-valuemin', '0'); ba.setAttribute('aria-valuemax', '100'); ba.setAttribute('aria-valuenow', '50');
      ba.setAttribute('aria-label', ba.getAttribute('data-ba') || 'Comparison slider');
      ba.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { e.preventDefault(); go(tx - 5); } if (e.key === 'ArrowRight') { e.preventDefault(); go(tx + 5); } });
      // a little sweep the first time the slider scrolls into view
      if (!reduce && 'IntersectionObserver' in window) {
        var o = new IntersectionObserver(function (en) {
          if (!en[0].isIntersecting) return; o.disconnect();
          var t0 = performance.now();
          (function sw(n) { var p = clamp((n - t0) / 1800, 0, 1); if (drag) return; go(50 + Math.sin(p * Math.PI * 2) * 32 * (1 - p)); if (p < 1) requestAnimationFrame(sw); })(t0);
        }, { threshold: .5 });
        o.observe(ba);
      }
    });
  }

  /* ------------------------------------------------------------------
     Buttons — label rolls letter by letter, fill grows from the cursor
     ------------------------------------------------------------------ */
  function charRoll() {
    $$('.btn').forEach(function (b) {
      if (b.__roll) return; b.__roll = true;
      var node = Array.prototype.slice.call(b.childNodes).filter(function (n) { return n.nodeType === 3 && n.textContent.trim(); })[0];
      if (!node) return;
      var text = node.textContent.trim(), lab = document.createElement('span'); lab.className = 'roll-label';
      var sr = document.createElement('span'); sr.className = 'sr-only'; sr.textContent = text;
      text.split('').forEach(function (ch, i) { var c = document.createElement('span'); c.textContent = ch; c.setAttribute('aria-hidden', 'true'); c.style.setProperty('--c', i); lab.appendChild(c); });
      b.replaceChild(lab, node); b.insertBefore(sr, lab);
    });
  }
  function buttonFill() {
    $$('.btn').forEach(function (b) {
      function pos(e) { var r = b.getBoundingClientRect(); b.style.setProperty('--bx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%'); b.style.setProperty('--by', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%'); }
      b.addEventListener('pointerenter', pos); b.addEventListener('pointerleave', pos);
    });
  }

  /* ------------------------------------------------------------------
     Outline wordmark drag (Home 2 footer)
     ------------------------------------------------------------------ */
  function outlineDrag() {
    $$('.outline-word').forEach(function (w) {
      var drag = false;
      function set(e) { var r = w.getBoundingClientRect(); w.style.setProperty('--x', clamp(e.clientX - r.left, 0, r.width) + 'px'); }
      w.addEventListener('pointerdown', function (e) { drag = true; set(e); w.setPointerCapture(e.pointerId); });
      w.addEventListener('pointermove', function (e) { if (drag || finePointer) set(e); });
      w.addEventListener('pointerup', function () { drag = false; });
    });
  }

  /* ------------------------------------------------------------------
     Accordion  (.acc, add data-single to allow only one open)
     ------------------------------------------------------------------ */
  function accordion() {
    $$('.acc').forEach(function (acc) {
      var single = acc.hasAttribute('data-single');
      $$('.acc__head', acc).forEach(function (h) {
        var item = h.closest('.acc__item');
        h.setAttribute('aria-expanded', item.classList.contains('is-open'));
        h.addEventListener('click', function () {
          var open = !item.classList.contains('is-open');
          if (single) $$('.acc__item', acc).forEach(function (o) { o.classList.remove('is-open'); $('.acc__head', o).setAttribute('aria-expanded', 'false'); });
          item.classList.toggle('is-open', open); h.setAttribute('aria-expanded', open);
        });
      });
    });
  }

  /* ------------------------------------------------------------------
     Fade slider (testimonials)  data-slider data-autoplay="6000"
     ------------------------------------------------------------------ */
  function slider() {
    $$('[data-slider]').forEach(function (s) {
      var slides = $$('.quote__slide', s), dots = $$('.quote__dot', s), num = $('[data-slider-num]', s), i = 0, timer;
      var ms = parseInt(s.getAttribute('data-autoplay') || 6000, 10);
      function go(n) { i = (n + slides.length) % slides.length; slides.forEach(function (x, j) { x.classList.toggle('is-active', j === i); }); dots.forEach(function (x, j) { x.classList.toggle('is-active', j === i); }); if (num) num.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0'); }
      function play() { clearInterval(timer); if (ms && !reduce) timer = setInterval(function () { go(i + 1); }, ms); }
      dots.forEach(function (d, j) { d.addEventListener('click', function () { go(j); play(); }); });
      s.addEventListener('pointerenter', function () { clearInterval(timer); }); s.addEventListener('pointerleave', play);
      go(0); play();
    });
  }

  /* ------------------------------------------------------------------
     Studio radio player (visual only — hook up audio in docs)
     ------------------------------------------------------------------ */
  function player() {
    $$('[data-player]').forEach(function (p) {
      var btn = $('.player__play', p), bar = $('.player__bar', p), tracks = $$('.player__tk', p), title = $('.player__now b', p), t = 44, timer;
      function set(on) { p.classList.toggle('is-playing', on); btn.innerHTML = on ? '❚❚' : '▶'; btn.setAttribute('aria-label', on ? 'Pause' : 'Play'); clearInterval(timer); if (on) timer = setInterval(function () { t = (t + .4) % 100; bar.style.setProperty('--p', t + '%'); }, 200); }
      btn.addEventListener('click', function () { set(!p.classList.contains('is-playing')); });
      tracks.forEach(function (tk) { tk.addEventListener('click', function () { tracks.forEach(function (x) { x.classList.remove('is-active'); }); tk.classList.add('is-active'); if (title) title.textContent = tk.getAttribute('data-title'); t = 0; set(true); }); });
      set(p.hasAttribute('data-autoplay') && !reduce);
    });
  }

  /* ------------------------------------------------------------------
     Category filters  (data-filter-group + data-filter-items)
     ------------------------------------------------------------------ */
  function filters() {
    $$('[data-filter-group]').forEach(function (g) {
      var target = $(g.getAttribute('data-filter-group')); if (!target) return;
      var btns = $$('[data-filter]', g), counter = $(g.getAttribute('data-filter-count') || '-none-');
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          var f = b.getAttribute('data-filter'), n = 0;
          btns.forEach(function (x) { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', x === b); });
          Array.prototype.slice.call(target.children).forEach(function (it) {
            var show = f === '*' || (it.getAttribute('data-cat') || '').split(' ').indexOf(f) > -1;
            if (show) { n++; it.classList.remove('is-hidden'); it.animate && !reduce && it.animate([{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)', delay: n * 40 }); }
            else it.classList.add('is-hidden');
            if (it.hasAttribute('data-reveal')) it.classList.add('is-in');
          });
          if (counter) counter.textContent = String(n).padStart(2, '0');
        });
      });
    });
  }

  /* ------------------------------------------------------------------
     View toggle (grid / list)  data-view-toggle="#target"
     ------------------------------------------------------------------ */
  function viewToggle() {
    $$('[data-view-toggle]').forEach(function (t) {
      var target = $(t.getAttribute('data-view-toggle')); if (!target) return;
      $$('button', t).forEach(function (b) { b.addEventListener('click', function () { $$('button', t).forEach(function (x) { x.classList.toggle('is-active', x === b); }); target.classList.toggle('is-list', b.getAttribute('data-view') === 'list'); }); });
    });
  }

  /* ------------------------------------------------------------------
     Year heatmap  (data-heatmap data-year="2026")
     ------------------------------------------------------------------ */
  function heatmap() {
    $$('[data-heatmap]').forEach(function (box) {
      var svgNS = 'http://www.w3.org/2000/svg', svg = $('svg', box), tip = $('.heat__tip', box); if (!svg) return;
      var year = parseInt(box.getAttribute('data-heat-year') || new Date().getFullYear(), 10), cols = 53, cw = 22, gap = 2.4, seed = 3;
      var rnd = function () { seed = seed * 16807 % 2147483647; return (seed - 1) / 2147483646; };
      var pal = ['#191A16', '#4A1D10', '#A2300F', '#FF4F1F'], months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      var launches = { '28-3': 'Second Sun goes live ✺', '13-2': 'Saltmarsh launch', '40-1': 'Field Theory v2', '21-4': 'Quiet Machines beta' };
      svg.setAttribute('viewBox', '0 0 1340 230');
      var mk = function (t, a, p) { var e = document.createElementNS(svgNS, t); for (var k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
      months.forEach(function (m, i) { var t = mk('text', { x: 40 + i * (cols * (cw + gap) / 12) + 4, y: 12, 'font-family': 'JetBrains Mono, DejaVu Sans Mono, monospace', 'font-size': 10, fill: '#9A9E93', 'letter-spacing': 1 }, svg); t.textContent = m.toUpperCase(); });
      ['Mon', 'Wed', 'Fri'].forEach(function (d, i) { var t = mk('text', { x: 0, y: 40 + i * 2 * (cw + gap) + 12, 'font-family': 'JetBrains Mono, DejaVu Sans Mono, monospace', 'font-size': 10, fill: '#9A9E93' }, svg); t.textContent = d.toUpperCase(); });
      var now = new Date(), start = new Date(year, 0, 1), today = Math.floor((now - start) / 864e5);
      if (year !== now.getFullYear()) today = year < now.getFullYear() ? 400 : -1;
      for (var c = 0; c < cols; c++) for (var r = 0; r < 7; r++) {
        var day = c * 7 + r, x = 40 + c * (cw + gap), y = 24 + r * (cw + gap), key = c + '-' + r;
        if (day > today) { mk('rect', { x: x, y: y, width: cw, height: cw, rx: 4, fill: 'none', stroke: '#2E3029' }, svg); continue; }
        var v = r >= 5 ? 0 : Math.max(0, Math.min(3, Math.floor(rnd() * 3.2 + Math.sin(c / 4) * .8)));
        var dt = new Date(year, 0, 1 + day), deploys = launches[key] ? 41 : v * 7 + Math.floor(rnd() * 5);
        var rect = mk('rect', { x: x, y: y, width: cw, height: cw, rx: 4, fill: launches[key] ? '#c8f542' : pal[v], 'class': 'd' }, svg);
        rect.__info = { date: dt.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }), title: launches[key] || (v === 0 ? 'Quiet day' : v === 3 ? 'Deep in the build' : 'Studio day'), n: deploys };
      }
      function showTip(rect) { if (!tip || !rect || !rect.__info) return; var br = box.getBoundingClientRect(), rr = rect.getBoundingClientRect(); tip.innerHTML = '<span class="mono" style="color:#5F6359">' + rect.__info.date + '</span><b>' + rect.__info.title + '</b><span class="mono" style="color:#0E0F0C">' + rect.__info.n + ' deploys</span>'; tip.style.left = (rr.left - br.left + rr.width / 2) + 'px'; tip.style.top = (rr.top - br.top) + 'px'; tip.style.opacity = 1; }
      svg.addEventListener('pointerover', function (e) { if (e.target.classList.contains('d')) showTip(e.target); });
      var feat = $$('rect.d', svg).filter(function (r) { return r.__info && r.__info.n === 41; })[0];
      box.addEventListener('pointerleave', function () { showTip(feat); });
      setTimeout(function () { showTip(feat); }, 60);
    });
  }

  /* ------------------------------------------------------------------
     Eyes art — pupils look at the cursor
     ------------------------------------------------------------------ */
  function eyes() {
    if (!finePointer) return;
    var pupils = $$('svg[data-art="eyes"] .pupil'); if (!pupils.length) return;
    window.addEventListener('pointermove', function () {
      pupils.forEach(function (p) {
        var svg = p.ownerSVGElement, r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal, sx = r.width / vb.width;
        var cx = +p.getAttribute('data-x'), cy = +p.getAttribute('data-y'), ex = r.left + cx * sx, ey = r.top + cy * sx, a = Math.atan2(mouse.y - ey, mouse.x - ex);
        p.setAttribute('cx', cx + Math.cos(a) * 14); p.setAttribute('cy', cy + Math.sin(a) * 14);
      });
    }, { passive: true });
  }

  /* ------------------------------------------------------------------
     Forms — validation, Web3Forms submit, honeypot, success and error states.
     The Web3Forms access key comes from NEXT_PUBLIC_WEB3FORMS_KEY (.env.local),
     printed by app/layout.jsx as <meta name="w3f-key">. Web3Forms keys are
     public by design; spam is blocked by the hidden "botcheck" honeypot.
     ------------------------------------------------------------------ */
  var W3F_URL = 'https://api.web3forms.com/submit';
  var W3F_FAIL = 'Sorry, that didn’t send. Please email team@buildaze.com or WhatsApp +1 (415) 294-6773.';
  function w3fKey() { var m = document.querySelector('meta[name="w3f-key"]'); return m ? m.getAttribute('content') : ''; }
  function honeypot(form) {
    if ($('input[name="botcheck"]', form)) return;
    var hp = document.createElement('input');
    hp.type = 'checkbox'; hp.name = 'botcheck'; hp.tabIndex = -1; hp.setAttribute('autocomplete', 'off'); hp.setAttribute('aria-hidden', 'true');
    hp.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0;pointer-events:none';
    form.appendChild(hp);
  }
  function payload(form, subject) {
    var data = {}, fd = new FormData(form);
    fd.forEach(function (v, k) { if (k === 'botcheck') return; data[k] = data[k] ? data[k] + ', ' + v : v; });
    var hp = $('input[name="botcheck"]', form);
    data.botcheck = !!(hp && hp.checked);
    data.access_key = w3fKey();
    data.subject = subject + (data.service ? ' — ' + data.service : '') + ' (' + location.pathname + ')';
    data.from_name = 'Buildaze website';
    data.page = location.href;
    if (data.email && !data.replyto) data.replyto = data.email;
    return data;
  }
  function send(data) {
    if (!data.access_key) return Promise.reject(new Error('missing key'));
    if (data.botcheck) return Promise.resolve(); // a bot filled the honeypot: show success, send nothing
    return fetch(W3F_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.success) throw new Error(j.message || 'failed'); }); });
  }
  // Confirmation email to the sender (app/api/confirm). The enquiry has already reached
  // our inbox here, so a failure is ignored and never shown to the visitor.
  function confirmMail(data) {
    if (data.botcheck || !data.email) return;
    fetch('/api/confirm', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: data.email, name: data.name || '' }) }).catch(function () {});
    if (window.gtag) window.gtag('event', 'generate_lead', { form_service: data.service || 'General' });
  }
  function errBox(form) {
    var el = $('.form__fail', form);
    if (!el) {
      el = document.createElement('p'); el.className = 'form__fail mono'; el.setAttribute('role', 'alert');
      var snd = $('.form__send', form);
      if (snd) snd.parentNode.insertBefore(el, snd.nextSibling); else form.appendChild(el);
    }
    return el;
  }
  function forms() {
    $$('form[data-form]').forEach(function (form) {
      var wrap = form.closest('.form') || form;
      form.setAttribute('novalidate', '');
      honeypot(form);
      function check(f) {
        var inp = $('input, textarea, select', f); if (!inp) return true;
        var ok = !inp.required || inp.value.trim() !== '';
        if (ok && inp.type === 'email' && inp.value) ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value);
        f.classList.toggle('is-error', !ok); inp.setAttribute('aria-invalid', !ok); return ok;
      }
      $$('.field', form).forEach(function (f) { var i = $('input, textarea', f); if (i) i.addEventListener('blur', function () { if (f.classList.contains('is-error') || i.value) check(f); }); });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var ok = $$('.field', form).map(check).every(Boolean);
        if (!ok) { var bad = $('.is-error input, .is-error textarea', form); if (bad) bad.focus(); return; }
        var btn = $('[type="submit"]', form), fail = $('.form__fail', form);
        if (fail) fail.textContent = '';
        if (btn) { btn.setAttribute('disabled', ''); btn.setAttribute('aria-busy', 'true'); }
        wrap.classList.add('is-sending');
        var data = payload(form, 'New enquiry');
        send(data)
          .then(function () { confirmMail(data); wrap.classList.add('is-sent'); form.reset(); })
          .catch(function () { errBox(form).textContent = W3F_FAIL; })
          .then(function () { wrap.classList.remove('is-sending'); if (btn) { btn.removeAttribute('disabled'); btn.removeAttribute('aria-busy'); } });
      });
    });
    $$('form[data-newsletter]').forEach(function (form) {
      honeypot(form);
      form.addEventListener('submit', function (e) {
        e.preventDefault(); var i = $('input:not([name="botcheck"])', form), b = $('button', form);
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value)) { i.focus(); i.value = ''; i.placeholder = 'Please enter a valid email'; return; }
        if (!i.name) i.name = 'email';
        if (b) b.setAttribute('disabled', '');
        send(payload(form, 'Newsletter signup'))
          .then(function () { i.value = ''; i.placeholder = 'You’re in. Thanks for subscribing ✺'; if (b) b.textContent = 'SUBSCRIBED ✓'; })
          .catch(function () { i.placeholder = 'That didn’t send. Please try again.'; })
          .then(function () { if (b) b.removeAttribute('disabled'); });
      });
    });
  }

  /* ------------------------------------------------------------------
     Countdown  (data-countdown="2027-01-15T09:00:00")
     ------------------------------------------------------------------ */
  function countdown() {
    $$('[data-countdown]').forEach(function (c) {
      var target = new Date(c.getAttribute('data-countdown')).getTime();
      if (isNaN(target) || target < Date.now()) target = Date.now() + 1000 * 60 * 60 * 24 * 42;
      var f = { d: $('[data-d]', c), h: $('[data-h]', c), m: $('[data-m]', c), s: $('[data-s]', c) };
      function tick() { var t = Math.max(0, target - Date.now()) / 1000; if (f.d) f.d.textContent = String(Math.floor(t / 86400)).padStart(2, '0'); if (f.h) f.h.textContent = String(Math.floor(t % 86400 / 3600)).padStart(2, '0'); if (f.m) f.m.textContent = String(Math.floor(t % 3600 / 60)).padStart(2, '0'); if (f.s) f.s.textContent = String(Math.floor(t % 60)).padStart(2, '0'); }
      tick(); setInterval(tick, 1000);
    });
  }

  /* ------------------------------------------------------------------
     Reading progress + table of contents highlighting (single post)
     ------------------------------------------------------------------ */
  function readingProgress() {
    var bar = $('.read-progress'), art = $('.prose'); if (!bar || !art) return;
    window.addEventListener('scroll', function () { var r = art.getBoundingClientRect(); bar.style.setProperty('--p', clamp(-r.top / (r.height - window.innerHeight * .6), 0, 1)); }, { passive: true });
  }
  function toc() {
    var links = $$('.toc a'); if (!links.length || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) links.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id); }); }); }, { rootMargin: '-20% 0px -70% 0px' });
    links.forEach(function (l) { var t = $(l.getAttribute('href')); if (t) io.observe(t); });
  }

  /* ------------------------------------------------------------------
     Back to top with scroll-progress ring
     ------------------------------------------------------------------ */
  function toTop() {
    var b = $('.to-top'); if (!b) return;
    // Stay hidden while a form sits in the bottom right corner, so the button never covers its fields or submit.
    function overForm() { var y = window.innerHeight; return $$('.form').some(function (f) { var r = f.getBoundingClientRect(); return r.top < y && r.bottom > y - 110 && r.right > window.innerWidth - 110; }); }
    window.addEventListener('scroll', function () { var h = document.documentElement.scrollHeight - window.innerHeight; b.classList.toggle('is-on', window.scrollY > 600 && !overForm()); b.style.setProperty('--p', h > 0 ? window.scrollY / h : 0); }, { passive: true });
    b.addEventListener('click', function () { smooth.to(0); });
  }

  /* ------------------------------------------------------------------
     404 — the moon inside the "0" follows the cursor
     ------------------------------------------------------------------ */
  function lost() {
    var o = $('.lost__num .o'); if (!o) return;
    window.addEventListener('pointermove', function (e) { var r = o.getBoundingClientRect(); o.style.setProperty('--mx', clamp((e.clientX - r.left - r.width / 2) / 6, -60, 60) + '%'); o.style.setProperty('--my', clamp((e.clientY - r.top - r.height / 2) / 6, -60, 60) + '%'); }, { passive: true });
  }

  /* ------------------------------------------------------------------
     3D tilt  (data-tilt)
     ------------------------------------------------------------------ */
  function tilt() {
    if (!finePointer || reduce) return;
    $$('[data-tilt]').forEach(function (el) {
      var base = el.style.transform || '';
      el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = base + ' perspective(800px) rotateY(' + x * 14 + 'deg) rotateX(' + -y * 14 + 'deg) scale(1.04)'; });
      el.addEventListener('pointerleave', function () { el.style.transform = base; });
    });
  }

  /* ------------------------------------------------------------------
     Copy link (share)  data-copy
     ------------------------------------------------------------------ */
  function copy() {
    $$('[data-copy]').forEach(function (b) {
      b.addEventListener('click', function () { var t = b.getAttribute('data-copy') || location.href; if (navigator.clipboard) navigator.clipboard.writeText(t).catch(function () {}); var o = b.innerHTML; b.innerHTML = '✓'; setTimeout(function () { b.innerHTML = o; }, 1400); });
    });
  }

  /* ------------------------------------------------------------------
     Misc — current year, sound toggle, hero eclipse scroll rotation
     ------------------------------------------------------------------ */
  function misc() {
    $$('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });
    $$('.sound-toggle').forEach(function (s) { s.addEventListener('click', function () { s.classList.toggle('is-on'); s.innerHTML = s.classList.contains('is-on') ? 'Sound: Off / <b>On</b>' : 'Sound: <b>Off</b> / On'; }); });
    var ecl = $('.h1hero__eclipse');
    if (ecl && !reduce) window.addEventListener('scroll', function () { var y = window.scrollY; if (y < window.innerHeight * 1.2) ecl.style.transform = 'rotate(' + y * .04 + 'deg) translateY(' + y * .15 + 'px)'; }, { passive: true });
    var rise = $('.rise'); if (rise && !reduce) { /* handled via .is-in */ }
  }

  /* ==================================================================
     MOTION LAYER
     ================================================================== */

  /* Shared scroll velocity (px per frame, smoothed) */
  var vel = 0, lastY = window.scrollY;
  (function trackVelocity() { var y = window.scrollY; vel = lerp(vel, y - lastY, .2); lastY = y; requestAnimationFrame(trackVelocity); })();

  /* ------------------------------------------------------------------
     Smooth scroll — inertia wheel scrolling (desktop only).
     Disable globally with <html data-smooth="false">.
     ------------------------------------------------------------------ */
  var smooth = { to: function (y) { window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); } };
  function smoothScroll() {
    if (reduce || !finePointer || docEl.getAttribute('data-smooth') === 'false') return;
    docEl.classList.add('has-smooth');
    var cur = window.scrollY, target = cur, running = false;
    var max = function () { return document.documentElement.scrollHeight - window.innerHeight; };
    function loop() {
      cur = lerp(cur, target, .1);
      if (Math.abs(target - cur) < .5) { cur = target; running = false; }
      window.scrollTo(0, cur);
      if (running) requestAnimationFrame(loop);
    }
    function start() { if (!running) { running = true; requestAnimationFrame(loop); } }
    function canNativeScroll(n, e) {
      for (; n && n !== document.body && n.nodeType === 1; n = n.parentNode) {
        var cs = getComputedStyle(n);
        if (/(auto|scroll)/.test(cs.overflowY) && n.scrollHeight > n.clientHeight + 2) return true;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && /(auto|scroll)/.test(cs.overflowX)) return true;
      }
      return false;
    }
    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey || docEl.classList.contains('is-menu-open') || canNativeScroll(e.target, e)) return;
      e.preventDefault();
      if (!running) target = cur = window.scrollY;
      var d = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1);
      target = clamp(target + d, 0, max()); start();
    }, { passive: false });
    window.addEventListener('scroll', function () { if (!running) target = cur = window.scrollY; }, { passive: true });
    smooth.to = function (y) { cur = window.scrollY; target = clamp(y, 0, max()); start(); };
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented) return;
      var a = e.target.closest('a[href^="#"]'); if (!a) return;
      var h = a.getAttribute('href'); if (h.length < 2 && h !== '#') return;
      var t = h === '#' || h === '#main' || h === '#top' ? document.body : document.querySelector(h); if (!t) return;
      e.preventDefault(); smooth.to(t === document.body ? 0 : t.getBoundingClientRect().top + window.scrollY - 90);
    });
  }

  /* ------------------------------------------------------------------
     Velocity marquees — JS-driven, speed up & reverse with scroll
     ------------------------------------------------------------------ */
  function velocityMarquee() {
    if (reduce) return;
    $$('[data-marquee]').forEach(function (m) {
      var tr = $('.marquee__track', m); if (!tr) return;
      var dir = m.classList.contains('marquee--rev') ? 1 : -1, x = 0, half = 0, secs = parseFloat(getComputedStyle(tr).getPropertyValue('--speed')) || 30, paused = false, boost = 1;
      tr.style.animation = 'none';
      function measure() { half = tr.scrollWidth / 2; }
      measure(); window.addEventListener('resize', measure);
      m.addEventListener('pointerenter', function () { paused = true; }); m.addEventListener('pointerleave', function () { paused = false; });
      var last = performance.now();
      (function f(now) {
        var dt = Math.min(64, now - last) / 1000; last = now;
        var v = vel; if (Math.abs(v) > .5) boost = lerp(boost, 1 + Math.min(6, Math.abs(v) * .12), .1); else boost = lerp(boost, 1, .05);
        var d = v < -0.5 ? -dir : dir;
        if (!paused && half) { x += d * (half / secs) * dt * boost; if (x <= -half) x += half; if (x > 0) x -= half; tr.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)'; }
        requestAnimationFrame(f);
      })(last);
    });
  }

  /* ------------------------------------------------------------------
     Velocity skew  (data-skew, optional max degrees)
     ------------------------------------------------------------------ */
  function skew() {
    var els = $$('[data-skew]'); if (!els.length || reduce) return;
    (function f() { var s = clamp(vel * .18, -5, 5).toFixed(2); els.forEach(function (el) { el.style.transform = 'skewY(' + s + 'deg)'; }); requestAnimationFrame(f); })();
  }

  /* ------------------------------------------------------------------
     Scroll text fill  (data-fill) — words light up as you read
     ------------------------------------------------------------------ */
  function textFill() {
    var els = $$('[data-fill]'); if (!els.length) return;
    els.forEach(function (root) {
      (function walk(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (p) { if (!p) return; if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; } var w = document.createElement('span'); w.className = 'fill-w'; w.textContent = p; frag.appendChild(w); });
            n.parentNode.replaceChild(frag, n);
          } else if (n.nodeType === 1 && !n.classList.contains('pill')) walk(n);
          else if (n.nodeType === 1) n.classList.add('fill-w');
        });
      })(root);
      root.__words = $$('.fill-w', root);
    });
    if (reduce) { els.forEach(function (r) { r.__words.forEach(function (w) { w.classList.add('is-lit'); }); }); return; }
    function upd() {
      var vh = window.innerHeight;
      els.forEach(function (r) {
        var b = r.getBoundingClientRect(); if (b.bottom < -100 || b.top > vh + 100) return;
        var p = clamp((vh * .82 - b.top) / (b.height + vh * .25), 0, 1), n = Math.round(p * r.__words.length);
        r.__words.forEach(function (w, i) { w.classList.toggle('is-lit', i < n); });
      });
    }
    window.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
  }

  /* ------------------------------------------------------------------
     Letters  (data-letters) — per-letter intro + hover wave
     ------------------------------------------------------------------ */
  function letters() {
    $$('[data-letters]').forEach(function (el) {
      var t = el.textContent; el.textContent = ''; el.classList.add('letters'); el.setAttribute('aria-label', t);
      t.split('').forEach(function (ch, i) {
        var l = document.createElement('span'); l.className = 'l'; l.style.setProperty('--i', i); l.setAttribute('aria-hidden', 'true');
        var inner = document.createElement('span'); inner.textContent = ch === ' ' ? ' ' : ch; l.appendChild(inner); el.appendChild(l);
      });
      if (!el.hasAttribute('data-reveal')) el.setAttribute('data-inview', '');
    });
  }

  /* ------------------------------------------------------------------
     Scramble text on hover  (data-scramble)
     ------------------------------------------------------------------ */
  function scramble() {
    var chars = '!<>-_\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    function run(el) {
      if (el.__busy) return; el.__busy = true;
      var final = el.__text || (el.__text = el.textContent), frame = 0, total = final.length * 2 + 8;
      (function f() {
        var out = ''; for (var i = 0; i < final.length; i++) { var r = frame - i * 2; out += final[i] === ' ' ? ' ' : r > 6 ? final[i] : chars[Math.floor(Math.random() * chars.length)]; }
        el.textContent = out; if (++frame < total) requestAnimationFrame(f); else { el.textContent = final; el.__busy = false; }
      })();
    }
    $$('[data-scramble]').forEach(function (el) {
      var trg = el.closest('a, button') || el;
      trg.addEventListener('pointerenter', function () { run(el); });
      if (el.hasAttribute('data-scramble-auto')) setInterval(function () { run(el); }, 3200);
    });
  }

  /* ------------------------------------------------------------------
     Rotating words  (data-rotate) — children cycle every 2.4s
     ------------------------------------------------------------------ */
  function rotateWords() {
    $$('[data-rotate]').forEach(function (r) {
      r.classList.add('rotate'); var items = Array.prototype.slice.call(r.children), i = 0; if (!items.length) return;
      items[0].classList.add('is-on');
      if (reduce) return;
      setInterval(function () { var cur = items[i]; cur.classList.remove('is-on'); cur.classList.add('is-out'); setTimeout(function () { cur.classList.remove('is-out'); }, 900); i = (i + 1) % items.length; items[i].classList.add('is-on'); }, 2400);
    });
  }

  /* ------------------------------------------------------------------
     Spotlight — soft light follows the cursor inside cards
     ------------------------------------------------------------------ */
  function spotlight() {
    if (!finePointer) return;
    $$('.plan, .val, .now-card, .tile, .studio-card, .phase, .vsvc, .ftile, .play__box, .skr, .tcard, .metric, [data-spot]').forEach(function (el) {
      el.classList.add('spot');
      el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
    });
  }

  /* ------------------------------------------------------------------
     Image parallax inside frames (.art inside cards & galleries)
     ------------------------------------------------------------------ */
  function imageParallax() {
    if (reduce) return;
    var frames = $$('.wcard .art, .pcard .art, .featured .art, .gallery .art, .proj-cover, .hcard .art, .stack__card .art, [data-parallax]');
    frames.forEach(function (f) { f.classList.add('pfx'); });
    function upd() {
      var vh = window.innerHeight;
      frames.forEach(function (f) { var r = f.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return; var p = (r.top + r.height / 2 - vh / 2) / vh; var m = f.firstElementChild; if (m) m.style.setProperty('--py', (p * -8).toFixed(2) + '%'); });
    }
    window.addEventListener('scroll', upd, { passive: true }); upd();
  }

  /* ------------------------------------------------------------------
     Pinned horizontal gallery  (data-hscroll)
     ------------------------------------------------------------------ */
  function hscroll() {
    $$('[data-hscroll]').forEach(function (sec) {
      var track = $('.hscroll__track', sec), bar = $('.hscroll__bar', sec); if (!track) return;
      var dist = 0;
      function size() {
        if (window.innerWidth < 900 || reduce) { sec.style.height = ''; track.style.transform = ''; dist = 0; return; }
        dist = Math.max(0, track.scrollWidth - window.innerWidth);
        sec.style.height = (dist + window.innerHeight) + 'px';
      }
      function upd() {
        if (!dist) return;
        var p = clamp(-sec.getBoundingClientRect().top / dist, 0, 1);
        track.style.transform = 'translate3d(' + (-p * dist).toFixed(1) + 'px,0,0)';
        if (bar) bar.style.setProperty('--p', p.toFixed(4));
      }
      size(); upd();
      window.addEventListener('resize', function () { size(); upd(); });
      window.addEventListener('scroll', upd, { passive: true });
      window.addEventListener('load', function () { size(); upd(); });
    });
  }

  /* ------------------------------------------------------------------
     Stacking cards  (data-stack) — earlier cards shrink as new ones arrive
     ------------------------------------------------------------------ */
  function stackCards() {
    $$('[data-stack]').forEach(function (st) {
      var cards = $$('.stack__card', st); cards.forEach(function (c, i) { c.style.setProperty('--i', i); });
      if (reduce) return;
      function upd() {
        cards.forEach(function (c, i) {
          var next = cards[i + 1]; if (!next) return;
          var a = c.getBoundingClientRect(), b = next.getBoundingClientRect();
          var p = clamp(1 - (b.top - a.top) / a.height, 0, 1);
          c.style.transform = 'scale(' + (1 - p * .06).toFixed(4) + ')';
          c.style.filter = 'brightness(' + (1 - p * .45).toFixed(3) + ')';
        });
      }
      window.addEventListener('scroll', upd, { passive: true }); upd();
    });
  }

  /* ------------------------------------------------------------------
     Image trail  (data-trail="img1.jpg, img2.jpg")
     ------------------------------------------------------------------ */
  function trail() {
    $$('[data-trail]').forEach(function (sec) {
      if (!finePointer || reduce) return;
      var imgs = sec.getAttribute('data-trail').split(',').map(function (s) { return s.trim(); }), k = 0, lx = 0, ly = 0;
      imgs.forEach(function (src) { var i = new Image(); i.src = src; });
      sec.addEventListener('pointermove', function (e) {
        if (Math.hypot(e.clientX - lx, e.clientY - ly) < 110) return; lx = e.clientX; ly = e.clientY;
        var im = document.createElement('img'); im.className = 'trail-img'; im.alt = ''; im.src = imgs[k++ % imgs.length];
        im.style.left = (e.clientX - 110) + 'px'; im.style.top = (e.clientY - 70) + 'px'; im.style.rotate = (Math.random() * 16 - 8).toFixed(1) + 'deg';
        sec.appendChild(im); setTimeout(function () { im.remove(); }, 1500);
      });
    });
  }

  /* ------------------------------------------------------------------
     Tabs  (data-tabs) — sliding indicator, hash deep links
     ------------------------------------------------------------------ */
  function tabs() {
    $$('[data-tabs]').forEach(function (root) {
      var bar = $('.vtabs', root), btns = $$('[data-tab]', root), panels = $$('[data-panel]', root), ind = $('.vtabs__ind', root);
      function go(name, push) {
        var b = btns.filter(function (x) { return x.getAttribute('data-tab') === name; })[0]; if (!b) return;
        btns.forEach(function (x) { x.classList.toggle('is-active', x === b); x.setAttribute('aria-selected', x === b); });
        panels.forEach(function (p) { p.classList.toggle('is-active', p.getAttribute('data-panel') === name); });
        if (ind) { ind.style.width = b.offsetWidth + 'px'; ind.style.transform = 'translateX(' + b.offsetLeft + 'px)'; }
        if (push) { try { history.replaceState(null, '', '#' + name); } catch (e) { /* file:// */ } var top = root.getBoundingClientRect().top + window.scrollY - 100; if (window.scrollY > top) smooth.to(top); }
        $$('[data-panel="' + name + '"] :is([data-reveal], [data-split], [data-count], [data-inview], .skills)', root).forEach(function (el) { if (!el.classList.contains('is-in')) { el.classList.add('is-in'); el.dispatchEvent(new CustomEvent('vespra:in')); } });
      }
      btns.forEach(function (b) { b.addEventListener('click', function () { go(b.getAttribute('data-tab'), true); }); });
      $$('[data-goto-tab]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); go(a.getAttribute('data-goto-tab'), true); }); });
      var h = (location.hash || '').slice(1);
      go(btns.some(function (b) { return b.getAttribute('data-tab') === h; }) ? h : btns[0].getAttribute('data-tab'));
      window.addEventListener('resize', function () { var a = $('.is-active[data-tab]', root); if (a) go(a.getAttribute('data-tab')); });
      setTimeout(function () { var a = $('.is-active[data-tab]', root); if (a) go(a.getAttribute('data-tab')); }, 600);
    });
  }

  /* ------------------------------------------------------------------
     3D card — tilt with cursor, flip on click  (data-vcard)
     ------------------------------------------------------------------ */
  function vcard() {
    $$('[data-vcard]').forEach(function (c) {
      var flipped = false;
      function apply(rx, ry) { c.style.transform = 'rotateY(' + ((flipped ? 180 : 0) + ry) + 'deg) rotateX(' + rx + 'deg)'; }
      $$('[data-flip]', c.parentNode).forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); flipped = !flipped; c.classList.toggle('is-flipped', flipped); apply(0, 0); }); });
      c.addEventListener('click', function (e) { if (e.target.closest('a, button')) return; flipped = !flipped; apply(0, 0); });
      if (finePointer && !reduce) {
        c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transition = 'transform .25s ease-out'; apply((-y * 14).toFixed(2), (x * (flipped ? -18 : 18)).toFixed(2)); });
        c.addEventListener('pointerleave', function () { c.style.transition = ''; apply(0, 0); });
      }
    });
  }

  /* ------------------------------------------------------------------
     Save contact as .vcf  (data-vcf on a button, fields as data-*)
     ------------------------------------------------------------------ */
  function vcf() {
    $$('[data-vcf]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        var d = b.dataset, n = (d.name || 'Contact').split(' ');
        var v = ['BEGIN:VCARD', 'VERSION:3.0', 'N:' + (n.slice(1).join(' ') || '') + ';' + n[0] + ';;;', 'FN:' + (d.name || ''), d.org ? 'ORG:' + d.org : '', d.title ? 'TITLE:' + d.title : '', d.email ? 'EMAIL;TYPE=INTERNET:' + d.email : '', d.phone ? 'TEL;TYPE=CELL:' + d.phone : '', d.url ? 'URL:' + d.url : '', d.city ? 'ADR;TYPE=WORK:;;;' + d.city + ';;;' : '', 'END:VCARD'].filter(Boolean).join('\r\n');
        var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([v], { type: 'text/vcard' })); a.download = (d.name || 'contact').replace(/\s+/g, '-').toLowerCase() + '.vcf';
        document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
        var o = b.innerHTML; b.innerHTML = 'Saved ✓'; setTimeout(function () { b.innerHTML = o; }, 1600);
      });
    });
  }

  /* ------------------------------------------------------------------
     Lightbox  (data-lightbox on items: data-title, data-text, data-meta)
     ------------------------------------------------------------------ */
  function lightbox() {
    var items = $$('[data-lightbox]'); if (!items.length) return;
    var lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = '<div class="lb__box"><div class="lb__art"></div><div class="lb__body"><span class="mono c-sun lb__meta"></span><h3 class="lb__title"></h3><p class="lb__text"></p><div class="lb__nav"><button class="circle-btn" type="button" data-lb="-1" aria-label="Previous">←</button><button class="circle-btn circle-btn--sun" type="button" data-lb="1" aria-label="Next">→</button></div></div></div><button class="circle-btn lb__close" type="button" aria-label="Close">✕</button>';
    document.body.appendChild(lb);
    var idx = 0, visible = function () { return items.filter(function (i) { return !i.classList.contains('is-hidden'); }); };
    function show(i) {
      var list = visible(); idx = (i + list.length) % list.length; var it = list[idx], src = $('svg, img', it);
      var art = $('.lb__art', lb); art.innerHTML = ''; if (src) { var cl = src.cloneNode(true); if (cl.__vespraArt !== undefined) delete cl.__vespraArt; if (cl.tagName.toLowerCase() === 'svg' && cl.getAttribute('data-art')) { cl.innerHTML = ''; art.appendChild(cl); window.VespraArt && window.VespraArt.render(cl); } else art.appendChild(cl); }
      $('.lb__title', lb).innerHTML = it.getAttribute('data-title') || ''; $('.lb__text', lb).textContent = it.getAttribute('data-text') || ''; $('.lb__meta', lb).textContent = it.getAttribute('data-meta') || '';
    }
    function open(i) { show(i); lb.classList.add('is-open'); docEl.style.overflow = 'hidden'; setTimeout(function () { $('.lb__close', lb).focus(); }, 300); }
    function close() { lb.classList.remove('is-open'); docEl.style.overflow = ''; }
    items.forEach(function (it) { it.addEventListener('click', function (e) { e.preventDefault(); open(visible().indexOf(it)); }); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('.lb__close')) close(); var n = e.target.closest('[data-lb]'); if (n) show(idx + parseInt(n.getAttribute('data-lb'), 10)); });
    document.addEventListener('keydown', function (e) { if (!lb.classList.contains('is-open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1); });
  }

  /* ------------------------------------------------------------------
     Accent switcher  (data-accent-switch on a group of .swatch-btn)
     ------------------------------------------------------------------ */
  function accentSwitch() {
    $$('[data-accent-switch]').forEach(function (g) {
      $$('.swatch-btn', g).forEach(function (b) { b.addEventListener('click', function () { $$('.swatch-btn', g).forEach(function (x) { x.classList.toggle('is-active', x === b); }); docEl.style.setProperty('--primary', b.getAttribute('data-c')); var out = $('[data-accent-out]'); if (out) out.textContent = b.getAttribute('data-c'); }); });
    });
  }

  /* ------------------------------------------------------------------
     Collage tilt (landing hero) + eclipse moon follow (home 1)
     ------------------------------------------------------------------ */
  function heroMotion() {
    if (!finePointer || reduce) return;
    var col = $('.lp-collage__inner');
    var moon = $('.h1hero__eclipse .moon');
    window.addEventListener('pointermove', function (e) {
      var x = e.clientX / window.innerWidth - .5, y = e.clientY / window.innerHeight - .5;
      if (col) { col.style.setProperty('--ry', (-24 + x * 18).toFixed(2) + 'deg'); col.style.setProperty('--rx', (18 - y * 14).toFixed(2) + 'deg'); }
      if (moon) { moon.style.translate = (x * 40).toFixed(1) + 'px ' + (y * 30).toFixed(1) + 'px'; moon.style.transition = 'translate 1.2s cubic-bezier(.22,1,.36,1)'; }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------
     Auto-magnetic: circle buttons and nav buttons get magnetism
     ------------------------------------------------------------------ */
  function autoMagnetic() {
    $$('.circle-btn, .menu-btn, .vcard__flip, .copy-btn, .to-top').forEach(function (el) { if (!el.hasAttribute('data-magnetic')) el.setAttribute('data-magnetic', '.35'); });
    $$('.mono.ulink, .shead__meta a, .menu__foot a, .ft-links a, .ft-bar a').forEach(function (el) { if (!el.querySelector('*')) el.setAttribute('data-scramble', ''); });
  }

  /* ------------------------------------------------------------------
     Copy to clipboard for e-mail buttons  (data-copy-text)
     ------------------------------------------------------------------ */
  function copyText() {
    $$('[data-copy-text]').forEach(function (b) {
      b.addEventListener('click', function () { var t = b.getAttribute('data-copy-text'); try { navigator.clipboard.writeText(t); } catch (e) { /* no clipboard */ } var o = b.innerHTML; b.innerHTML = '✓'; setTimeout(function () { b.innerHTML = o; }, 1400); });
    });
  }

  function boot() {
    docEl.classList.add('js');
    [preloader, transitions, header, menu, autoMagnetic, charRoll, buttonFill, cursor, magnetic, letters, split, textFill, rotateWords, scramble, marquee, reveal, counters, clocks,
      parallax, lens, hoverPeek, projectList, dragScroll, beforeAfter, outlineDrag, accordion, slider, player, filters, viewToggle, heatmap, eyes, forms,
      countdown, readingProgress, toc, toTop, lost, tilt, copy, copyText, misc, smoothScroll, velocityMarquee, skew, spotlight, imageParallax, hscroll,
      stackCards, trail, tabs, vcard, vcf, lightbox, accentSwitch, heroMotion].forEach(function (fn) { try { fn(); } catch (err) { if (window.console) console.warn('[vespra] ' + fn.name + ':', err); } });
  }

  window.Vespra = { boot: boot, scrollTo: function (y) { smooth.to(y); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window, document);
