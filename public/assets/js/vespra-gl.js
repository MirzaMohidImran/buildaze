/*!
 * VESPRA — WebGL effects
 * Version: 1.0.0  ·  File: vespra-gl.js  ·  Vanilla WebGL 1, no dependencies.
 *
 * Loaded only on pages that contain one of these hooks:
 *   [data-gl-slider]     Home 07 — full-screen displacement slider
 *   [data-gl-liquid]     Home 08 — liquid light hero that reacts to the cursor
 *   [data-gl-hover]      Home 08 — distorted image that follows the cursor over a list
 *   [data-gl-particles]  Home 09 — 3D particle cloud that morphs while you scroll
 *   [data-gl-gallery]    Home 10 — infinite draggable gallery with lens distortion
 *
 * Every module degrades gracefully: without WebGL (or with
 * prefers-reduced-motion) the plain HTML/CSS fallback inside the markup is shown.
 */
(function (window, document) {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, n) { return a + (b - a) * n; };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

  /* ---------------- tiny WebGL toolkit ---------------- */
  var NOISE = [
    'float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }',
    'float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }',
    'float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }'
  ].join('\n');

  function getGL(canvas, opts) {
    var o = { antialias: false, alpha: true, premultipliedAlpha: false, depth: false, powerPreference: 'high-performance' };
    for (var k in opts) o[k] = opts[k];
    try { return canvas.getContext('webgl', o) || canvas.getContext('experimental-webgl', o); } catch (e) { return null; }
  }
  function shader(gl, type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  function program(gl, vs, fs) {
    var p = gl.createProgram();
    gl.attachShader(p, shader(gl, gl.VERTEX_SHADER, vs));
    gl.attachShader(p, shader(gl, gl.FRAGMENT_SHADER, 'precision highp float;\n' + fs));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    p.u = {};
    var n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (var i = 0; i < n; i++) { var info = gl.getActiveUniform(p, i); p.u[info.name.replace('[0]', '')] = gl.getUniformLocation(p, info.name); }
    return p;
  }
  var QUAD_VS = 'attribute vec2 p; varying vec2 vUv; void main(){ vUv=p*.5+.5; gl_Position=vec4(p,0.,1.); }';
  function quad(gl) {
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    return function draw(prog) {
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      var loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
  }
  function texture(gl, source) {
    var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (source) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); t.w = source.naturalWidth || source.width; t.h = source.naturalHeight || source.height; }
    else { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([12, 11, 9, 255])); t.w = t.h = 1; }
    return t;
  }
  function loadImage(src) {
    return new Promise(function (res) { var i = new Image(); i.decoding = 'async'; i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = src; });
  }
  /* upload an <img>/<canvas> into a texture; returns false when the browser blocks it
     (e.g. pages opened from file:// — WebGL needs the template to be served over http) */
  function upload(gl, t, im, flip) {
    try {
      gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, flip !== false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      t.w = im.naturalWidth || im.width; t.h = im.naturalHeight || im.height; return true;
    } catch (e) { if (!upload.warned && window.console) { console.info('[vespra-gl] Serve the template over http(s) to enable WebGL images — showing the CSS fallback.'); upload.warned = 1; } return false; }
  }
  function fit(canvas, scale) {
    var s = (scale || 1) * DPR, w = Math.max(1, Math.round(canvas.clientWidth * s)), h = Math.max(1, Math.round(canvas.clientHeight * s));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; return true; }
    return false;
  }
  /* cover-fit: returns uv scale so an image of (iw,ih) fills (cw,ch) */
  function cover(iw, ih, cw, ch) { var ri = iw / ih, rc = cw / ch; return ri > rc ? [rc / ri, 1] : [1, ri / rc]; }
  /* run a render loop only while the element is on screen and the tab is visible */
  function loop(el, frame) {
    var on = false, raf = 0, last = performance.now();
    function tick(now) { var dt = Math.min(.05, (now - last) / 1000); last = now; frame(now / 1000, dt); if (on) raf = requestAnimationFrame(tick); }
    function set(v) { if (v === on) return; on = v; if (on) { last = performance.now(); raf = requestAnimationFrame(tick); } else cancelAnimationFrame(raf); }
    var vis = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; set(vis && !document.hidden); }, { rootMargin: '100px' }).observe(el);
    document.addEventListener('visibilitychange', function () { set(vis && !document.hidden); });
    set(true);
    return set;
  }
  function fail(root, err) { root.classList.add('no-gl'); if (err && window.console) console.warn('[vespra-gl]', err); }

  /* =====================================================================
     HOME 07 — full-screen displacement slider   [data-gl-slider]
     ===================================================================== */
  function glSlider() {
    $$('[data-gl-slider]').forEach(function (root) {
      var slides = $$('.gs__slide', root), n = slides.length; if (!n) return;
      var canvas = $('.gs__gl', root), counter = $('[data-gs-num]', root), bar = $('.gs__bar b', root);
      var thumbs = $$('[data-gs-go]', root), autoplay = parseInt(root.getAttribute('data-autoplay'), 10) || 0;
      var cur = 0, next = 0, prog = 1, busy = false, dir = 1, t0 = 0, playT = 0, hov = 0, mx = .5, my = .5, vel = 0;

      // split titles into letters for the reveal
      slides.forEach(function (s) {
        $$('.gs__title .w', s).forEach(function (w) {
          var txt = w.textContent; w.textContent = '';
          w.setAttribute('aria-label', txt);
          for (var i = 0; i < txt.length; i++) { var c = document.createElement('span'); c.className = 'ch'; c.setAttribute('aria-hidden', 'true'); c.style.setProperty('--i', i); c.textContent = txt[i] === ' ' ? ' ' : txt[i]; w.appendChild(c); }
        });
      });

      function setActive(i) {
        slides.forEach(function (s, k) { s.classList.toggle('is-active', k === i); s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); $$('a,button', s).forEach(function (a) { a.tabIndex = k === i ? 0 : -1; }); });
        thumbs.forEach(function (t, k) { t.classList.toggle('is-active', k === i); t.setAttribute('aria-current', k === i ? 'true' : 'false'); });
        if (counter) counter.textContent = String(i + 1).padStart(2, '0');
        root.style.setProperty('--gs-i', i);
        $$('.gs__fallback img', root).forEach(function (im, k) { im.classList.toggle('is-active', k === i); });
      }
      setActive(0);

      var gl = (!reduce && canvas) ? getGL(canvas) : null, prog_, draw, texs = [];
      if (gl) {
        try {
          prog_ = program(gl, QUAD_VS, NOISE + [
            'varying vec2 vUv; uniform sampler2D A,B; uniform vec2 sA,sB,res,mouse; uniform float prog,time,dir,hov,vel,kbA,kbB;',
            'vec2 cov(vec2 uv,vec2 s,float z){ return (uv-.5)*s*z+.5; }',
            'void main(){',
            ' vec2 uv=vUv; float asp=res.x/res.y;',
            ' vec2 d=uv-mouse; d.x*=asp; float l=length(d); uv-=(uv-mouse)*.045*smoothstep(.45,0.,l)*hov;',
            ' float n=fbm(uv*vec2(2.4,1.6)*vec2(asp,1.)*.6+time*.04);',
            ' float edge=dir>0.?uv.x:1.-uv.x;',
            ' float w=smoothstep(0.,1.,clamp(prog*1.9-edge*.75-n*.45+.05,0.,1.));',
            ' vec2 oA=vec2(-dir*.32*w,0.)+(n-.5)*.22*w*vec2(1.,.6);',
            ' vec2 oB=vec2(dir*.32*(1.-w),0.)+(n-.5)*.22*(1.-w)*vec2(1.,.6);',
            ' float rgb=.004+abs(vel)*.012+sin(w*3.14159)*.012;',
            ' vec2 uA=cov(uv+oA,sA,kbA), uB=cov(uv+oB,sB,kbB);',
            ' vec3 a=vec3(texture2D(A,uA+vec2(rgb,0.)).r,texture2D(A,uA).g,texture2D(A,uA-vec2(rgb,0.)).b);',
            ' vec3 b=vec3(texture2D(B,uB+vec2(rgb,0.)).r,texture2D(B,uB).g,texture2D(B,uB-vec2(rgb,0.)).b);',
            ' vec3 c=mix(a,b,w);',
            ' float shade=sin(w*3.14159); c=mix(c,c*vec3(1.05,1.12,.75),shade*.35);',
            ' vec2 v=vUv-.5; c*=1.-dot(v,v)*.55;',
            ' gl_FragColor=vec4(c,1.);',
            '}'].join('\n'));
          draw = quad(gl);
          for (var i = 0; i < n; i++) texs.push(texture(gl, null));
          slides.forEach(function (s, k) { loadImage(s.getAttribute('data-img')).then(function (im) { if (!im || !gl) return; if (!upload(gl, texs[k], im)) { gl = null; root.classList.remove('has-gl'); fail(root); return; } if (k === 0) root.classList.add('is-ready'); }); });
          root.classList.add('has-gl');
        } catch (e) { gl = null; fail(root, e); }
      } else fail(root);

      function go(i, d) {
        i = (i + n) % n; if (i === cur || busy) return;
        busy = true; next = i; dir = d || (i > cur ? 1 : -1); prog = 0; t0 = performance.now(); playT = 0;
        root.classList.add('is-moving');
        setActive(i);
        if (!gl) { cur = i; busy = false; root.classList.remove('is-moving'); }
      }
      root.Vespra = { go: go };
      $$('[data-gs-next]', root).forEach(function (b) { b.addEventListener('click', function () { go(cur + 1, 1); }); });
      $$('[data-gs-prev]', root).forEach(function (b) { b.addEventListener('click', function () { go(cur - 1, -1); }); });
      thumbs.forEach(function (t, k) { t.addEventListener('click', function () { go(k, k > cur ? 1 : -1); }); });

      var wheelLock = 0;
      root.addEventListener('wheel', function (e) { e.preventDefault(); var now = performance.now(); if (now - wheelLock < 1200 || Math.abs(e.deltaY) + Math.abs(e.deltaX) < 8) return; wheelLock = now; var d = (Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX) > 0 ? 1 : -1; go(cur + d, d); }, { passive: false });
      document.addEventListener('keydown', function (e) {
        if (e.target.closest && e.target.closest('input,textarea,.menu')) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') { go(cur + 1, 1); }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') { go(cur - 1, -1); }
      });
      var sx = null, sy = 0;
      root.addEventListener('pointerdown', function (e) { if (e.target.closest('a,button')) return; sx = e.clientX; sy = e.clientY; root.classList.add('is-drag'); });
      window.addEventListener('pointerup', function (e) { if (sx === null) return; var dx = e.clientX - sx, dy = e.clientY - sy; sx = null; root.classList.remove('is-drag'); if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); else if (Math.abs(dy) > 60) go(cur + (dy < 0 ? 1 : -1), dy < 0 ? 1 : -1); });
      var lmx = .5;
      root.addEventListener('pointermove', function (e) { var r = root.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; my = 1 - (e.clientY - r.top) / r.height; if (sx !== null) { root.style.setProperty('--drag', ((e.clientX - sx) / r.width).toFixed(3)); } });
      root.addEventListener('pointerenter', function () { hov = 1; });
      root.addEventListener('pointerleave', function () { hov = 0; });

      var paused = false;
      root.addEventListener('focusin', function () { paused = true; }); root.addEventListener('focusout', function () { paused = false; });
      var hovF = 0, kb = [], kbTime = performance.now();
      loop(root, function (time, dt) {
        if (autoplay && !paused && !busy && !reduce) { playT += dt * 1000; if (bar) bar.style.transform = 'scaleX(' + clamp(playT / autoplay, 0, 1) + ')'; if (playT >= autoplay) go(cur + 1, 1); }
        else if (bar && busy) bar.style.transform = 'scaleX(0)';
        if (!gl) return;
        if (busy) { prog = clamp((performance.now() - t0) / 1600, 0, 1); if (prog >= 1) { cur = next; busy = false; kbTime = performance.now(); root.classList.remove('is-moving'); } }
        hovF = lerp(hovF, hov, .06); vel = lerp(vel, (mx - lmx) * 30, .1); lmx = mx;
        fit(canvas, .75); gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(prog_);
        var a = texs[cur], b = texs[busy ? next : cur];
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a); gl.uniform1i(prog_.u.A, 0);
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, b); gl.uniform1i(prog_.u.B, 1);
        var sA = cover(a.w, a.h, canvas.width, canvas.height), sB = cover(b.w, b.h, canvas.width, canvas.height);
        var kbA = 1 - .06 * clamp((performance.now() - kbTime) / 9000, 0, 1);
        gl.uniform2f(prog_.u.sA, sA[0], sA[1]); gl.uniform2f(prog_.u.sB, sB[0], sB[1]);
        gl.uniform1f(prog_.u.kbA, busy ? kbA : kbA); gl.uniform1f(prog_.u.kbB, 1);
        gl.uniform2f(prog_.u.res, canvas.width, canvas.height); gl.uniform2f(prog_.u.mouse, mx, my);
        gl.uniform1f(prog_.u.prog, busy ? ease(prog) : 0); gl.uniform1f(prog_.u.time, time); gl.uniform1f(prog_.u.dir, dir);
        gl.uniform1f(prog_.u.hov, fine ? hovF : 0); gl.uniform1f(prog_.u.vel, vel);
        draw(prog_);
      });
    });
  }

  /* =====================================================================
     HOME 08 — liquid light hero   [data-gl-liquid]
     ===================================================================== */
  function glLiquid() {
    $$('[data-gl-liquid]').forEach(function (root) {
      var canvas = $('canvas', root); if (!canvas) return;
      var gl = reduce ? null : getGL(canvas); if (!gl) return fail(root);
      var p, draw;
      try {
        p = program(gl, QUAD_VS, NOISE + [
          'varying vec2 vUv; uniform vec2 res,mouse,vel; uniform float time,hov,scroll;',
          'void main(){',
          ' float asp=res.x/res.y; vec2 uv=vUv; vec2 p=(uv-.5)*vec2(asp,1.)*1.5; vec2 m=(mouse-.5)*vec2(asp,1.)*1.5;',
          ' vec2 dm=p-m; float md=length(dm); p+=dm/(md+.0001)*.35*exp(-md*md*2.5)*hov; p+=vel*exp(-md*md*1.5)*.6;',
          ' float t=time*.07+scroll*.6;',
          ' vec2 q=vec2(fbm(p+vec2(0.,t)),fbm(p+vec2(5.2,1.3)-t));',
          ' vec2 r=vec2(fbm(p+3.2*q+vec2(1.7,9.2)+t*1.4),fbm(p+3.2*q+vec2(8.3,2.8)-t));',
          ' float f=fbm(p+3.4*r);',
          ' vec3 ink=vec3(.055,.059,.047), sun=vec3(.784,.961,.259), paper=vec3(.961,.965,.941), lime=vec3(1.,.31,.122);',
          ' vec3 c=mix(ink,sun*.95,clamp(f*f*2.4-.12,0.,1.));',
          ' c=mix(c,paper,clamp(pow(length(r),4.)*.35,0.,1.));',
          ' c=mix(c,ink,clamp(q.y*q.y*1.6,0.,1.)*.85);',
          ' float lines=smoothstep(.04,0.,abs(fract(f*7.)-.5)-.46)*.09; c+=lines*paper*smoothstep(.2,.7,f);',
          ' c+=lime*.5*smoothstep(.06,0.,md-.02)*hov*0.;',
          ' vec2 v=vUv-.5; c*=1.-dot(v,v)*.9;',
          ' gl_FragColor=vec4(c,1.);',
          '}'].join('\n'));
        draw = quad(gl);
      } catch (e) { return fail(root, e); }
      root.classList.add('has-gl');
      var mx = .5, my = .5, tx = .5, ty = .5, hov = 0, hv = 0, vx = 0, vy = 0;
      root.addEventListener('pointermove', function (e) { var r = root.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width; ty = 1 - (e.clientY - r.top) / r.height; hov = 1; });
      root.addEventListener('pointerleave', function () { hov = 0; });
      loop(root, function (time) {
        var px = mx, py = my; mx = lerp(mx, tx, .06); my = lerp(my, ty, .06); hv = lerp(hv, hov, .04);
        vx = lerp(vx, (mx - px) * 40, .1); vy = lerp(vy, (my - py) * 40, .1);
        var r = root.getBoundingClientRect(), sc = clamp(-r.top / (r.height || 1), 0, 1);
        fit(canvas, .5); gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(p);
        gl.uniform2f(p.u.res, canvas.width, canvas.height); gl.uniform2f(p.u.mouse, mx, my); gl.uniform2f(p.u.vel, vx, vy);
        gl.uniform1f(p.u.time, time); gl.uniform1f(p.u.hov, fine ? hv : .4); gl.uniform1f(p.u.scroll, sc);
        draw(p);
      });
    });
  }

  /* =====================================================================
     HOME 08 — distorted hover image over a list   [data-gl-hover]
     ===================================================================== */
  function glHover() {
    $$('[data-gl-hover]').forEach(function (list) {
      if (!fine || reduce) return;
      var items = $$('[data-img]', list); if (!items.length) return;
      var canvas = document.createElement('canvas'); canvas.className = 'glh'; canvas.setAttribute('aria-hidden', 'true'); document.body.appendChild(canvas);
      var gl = getGL(canvas); if (!gl) { canvas.remove(); return; }
      var p, draw;
      try {
        p = program(gl, QUAD_VS, [
          'varying vec2 vUv; uniform sampler2D A,B; uniform vec2 sA,sB,vel; uniform float mixv,show,time;',
          'vec2 cov(vec2 uv,vec2 s){ return (uv-.5)*s+.5; }',
          'void main(){',
          ' vec2 uv=vUv; float bend=sin(uv.y*3.14159); uv.x+=bend*vel.x*.06; uv.y+=sin(uv.x*3.14159)*vel.y*.06;',
          ' vec2 c=uv-.5; float r=length(c*vec2(1.,1.25)); float m=smoothstep(show*.9,show*.9-.02,r);',
          ' float k=.01*length(vel);',
          ' vec2 a=cov(uv,sA),b=cov(uv,sB);',
          ' vec3 ca=vec3(texture2D(A,a+vec2(k,0.)).r,texture2D(A,a).g,texture2D(A,a-vec2(k,0.)).b);',
          ' vec3 cb=vec3(texture2D(B,b+vec2(k,0.)).r,texture2D(B,b).g,texture2D(B,b-vec2(k,0.)).b);',
          ' vec3 col=mix(ca,cb,smoothstep(0.,1.,mixv));',
          ' gl_FragColor=vec4(col,m);',
          '}'].join('\n'));
        draw = quad(gl);
      } catch (e) { canvas.remove(); return fail(list, e); }
      var texs = items.map(function () { return texture(gl, null); });
      items.forEach(function (it, k) { loadImage(it.getAttribute('data-img')).then(function (im) { if (!im) return; if (!upload(gl, texs[k], im)) { dead = true; canvas.remove(); } }); });
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      var dead = false, x = 0, y = 0, tx = 0, ty = 0, vx = 0, vy = 0, show = 0, tshow = 0, from = 0, to = 0, mixv = 1, active = false;
      window.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
      items.forEach(function (it, k) {
        it.addEventListener('pointerenter', function () { if (k !== to) { from = mixv > .5 ? to : from; to = k; mixv = show > .05 ? 0 : 1; } tshow = 1; });
      });
      list.addEventListener('pointerleave', function () { tshow = 0; });
      var W = 380, H = 480;
      function size() { W = Math.min(380, window.innerWidth * .28); H = W * 1.26; canvas.style.width = W + 'px'; canvas.style.height = H + 'px'; }
      size(); window.addEventListener('resize', size);
      (function frame(now) {
        if (dead) return; requestAnimationFrame(frame);
        var px = x, py = y; x = lerp(x, tx, .12); y = lerp(y, ty, .12);
        vx = lerp(vx, clamp((x - px) / 12, -2.5, 2.5), .2); vy = lerp(vy, clamp((y - py) / 12, -2.5, 2.5), .2);
        show = lerp(show, tshow, .09); mixv = Math.min(1, mixv + .045);
        if (show < .004 && tshow === 0) { if (active) { canvas.style.opacity = 0; active = false; } return; }
        if (!active) { canvas.style.opacity = 1; active = true; }
        canvas.style.transform = 'translate3d(' + (x - W / 2) + 'px,' + (y - H / 2) + 'px,0) rotate(' + (vx * 2.2).toFixed(2) + 'deg)';
        fit(canvas, 1); gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(p);
        var A = texs[from], B = texs[to];
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, A); gl.uniform1i(p.u.A, 0);
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, B); gl.uniform1i(p.u.B, 1);
        var sA = cover(A.w, A.h, W, H), sB = cover(B.w, B.h, W, H);
        gl.uniform2f(p.u.sA, sA[0], sA[1]); gl.uniform2f(p.u.sB, sB[0], sB[1]);
        gl.uniform2f(p.u.vel, vx, -vy); gl.uniform1f(p.u.mixv, mixv); gl.uniform1f(p.u.show, show); gl.uniform1f(p.u.time, now / 1000);
        draw(p);
      })(performance.now());
    });
  }

  /* =====================================================================
     HOME 09 — morphing particle cloud   [data-gl-particles]
     ===================================================================== */
  function glParticles() {
    $$('[data-gl-particles]').forEach(function (root) {
      var canvas = $('canvas', root); if (!canvas) return;
      var gl = reduce ? null : getGL(canvas, { alpha: false, antialias: true }); if (!gl) return fail(root);
      var N = window.innerWidth < 700 ? 9000 : 18000;
      var word = root.getAttribute('data-word') || 'BUILDAZE';
      var chapters = $$('[data-chapter]', root), dots = $$('.gp__dots i', root);
      // ---- target shapes
      var A = new Float32Array(N * 3), B = new Float32Array(N * 3), C = new Float32Array(N * 3), D = new Float32Array(N * 3), S = new Float32Array(N);
      var i, k, u, v, th, ph;
      for (i = 0; i < N; i++) {
        k = i * 3; S[i] = Math.random();
        // A: sphere (golden spiral)
        var y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), g = i * 2.399963;
        var rr = 1.25 + (Math.random() - .5) * .05; A[k] = Math.cos(g) * r * rr; A[k + 1] = y * rr; A[k + 2] = Math.sin(g) * r * rr;
        // B: ring / torus with orbit dust
        u = Math.random() * Math.PI * 2; v = Math.random() * Math.PI * 2; var R = 1.45, tr = .12 + Math.random() * .1;
        if (S[i] < .7) { B[k] = (R + tr * Math.cos(v)) * Math.cos(u); B[k + 1] = tr * Math.sin(v) * .6; B[k + 2] = (R + tr * Math.cos(v)) * Math.sin(u); }
        else { var rad = .2 + Math.pow(Math.random(), 2) * .45; th = Math.acos(2 * Math.random() - 1); ph = Math.random() * 6.283; B[k] = rad * Math.sin(th) * Math.cos(ph); B[k + 1] = rad * Math.cos(th); B[k + 2] = rad * Math.sin(th) * Math.sin(ph); }
        // C: wave field
        var gx = (i % 150) / 149, gz = Math.floor(i / 150) / Math.ceil(N / 150);
        C[k] = (gx - .5) * 4.4; C[k + 2] = (gz - .5) * 3.2; C[k + 1] = Math.sin(C[k] * 2.2) * .22 + Math.cos(C[k + 2] * 2.6) * .18 - .2;
      }
      // D: the word, sampled from a 2D canvas
      var tc = document.createElement('canvas'), tw = 1200, th2 = 300; tc.width = tw; tc.height = th2;
      var cx = tc.getContext('2d'); cx.fillStyle = '#fff'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
      cx.font = '900 250px Inter, "Helvetica Neue", Arial, sans-serif';
      var fs = 250; while (cx.measureText(word).width > tw * .94 && fs > 60) { fs -= 10; cx.font = '900 ' + fs + 'px Inter, "Helvetica Neue", Arial, sans-serif'; }
      cx.fillText(word, tw / 2, th2 / 2 + 8);
      var px = cx.getImageData(0, 0, tw, th2).data, pts = [];
      for (var yy = 0; yy < th2; yy += 2) for (var xx = 0; xx < tw; xx += 2) if (px[(yy * tw + xx) * 4 + 3] > 128) pts.push(xx, yy);
      var np = pts.length / 2;
      for (i = 0; i < N; i++) { k = i * 3; var j = Math.floor(Math.random() * np) * 2; D[k] = (pts[j] / tw - .5) * 4.6; D[k + 1] = -(pts[j + 1] / th2 - .5) * 1.15; D[k + 2] = (Math.random() - .5) * .14; }

      var p;
      try {
        p = program(gl, [
          'attribute vec3 a0,a1,a2,a3; attribute float s;',
          'uniform float morph,time,size,aspect; uniform vec2 mouse; uniform mat3 rot; varying float vA; varying float vS;',
          'void main(){',
          ' float m=clamp(morph,0.,3.);',
          ' float d=clamp((fract(m)*1.4-s*.4),0.,1.); d=d*d*(3.-2.*d);',
          ' vec3 P = m<1. ? mix(a0,a1,d) : m<2. ? mix(a1,a2,d) : mix(a2,a3,d);',
          ' if(m>=3.) P=a3;',
          ' P+=vec3(sin(time*.6+s*30.),cos(time*.5+s*24.),sin(time*.4+s*17.))*.025;',
          ' vec3 R=rot*P; R.z-=4.2;',
          ' vec4 c=vec4(R.xy*1.9/vec2(aspect,1.),R.z,-R.z);',
          ' vec2 sp=c.xy/c.w; vec2 dm=sp-mouse; float l=length(dm*vec2(aspect,1.)); sp+=dm/(l+.001)*.08*exp(-l*l*30.);',
          ' gl_Position=vec4(sp*c.w,0.,c.w);',
          ' gl_PointSize=size*(1.+s*1.4)/c.w; vA=clamp(1.2-(-R.z-3.)*.35,.25,1.); vS=s;',
          '}'].join('\n'), [
          'varying float vA; varying float vS; uniform vec3 c1,c2;',
          'void main(){ vec2 q=gl_PointCoord-.5; float r=dot(q,q); if(r>.25) discard; float a=smoothstep(.25,0.,r);',
          ' vec3 col=mix(c1,c2,step(.72,vS)); gl_FragColor=vec4(col*a*vA,1.); }'].join('\n'));
      } catch (e) { return fail(root, e); }
      function buf(data, name, n) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); var l = gl.getAttribLocation(p, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 0, 0); }
      gl.useProgram(p); buf(A, 'a0', 3); buf(B, 'a1', 3); buf(C, 'a2', 3); buf(D, 'a3', 3); buf(S, 's', 1);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
      root.classList.add('has-gl');
      void root.offsetHeight; root.classList.add('is-live'); // apply the layout switch first, so chapters only fade afterwards
      var mx = 9, my = 9, tmx = 9, tmy = 9, morph = 0, rx = 0, ry = 0, seen = false;
      window.addEventListener('pointermove', function (e) { tmx = e.clientX / window.innerWidth * 2 - 1; tmy = -(e.clientY / window.innerHeight * 2 - 1); if (!seen) { mx = tmx; my = tmy; seen = true; } }, { passive: true });
      function progress() { var r = root.getBoundingClientRect(), h = r.height - window.innerHeight; return clamp(-r.top / (h || 1), 0, 1); }
      var lastCh = -1;
      loop(root, function (time) {
        var pr = progress(), target = pr * 3.0;
        morph = lerp(morph, target, .07);
        var ch = Math.min(chapters.length - 1, Math.round(pr * (chapters.length - 1)));
        if (ch !== lastCh) { chapters.forEach(function (c, k) { c.classList.toggle('is-active', k === ch); }); dots.forEach(function (d, k) { d.classList.toggle('is-active', k === ch); }); lastCh = ch; }
        mx = lerp(mx, tmx, .05); my = lerp(my, tmy, .05);
        var spin = morph > 2.6 ? 0 : 1, ax = seen ? mx : 0, ay = seen ? my : 0;
        ry = lerp(ry, time * .18 * spin + ax * .6, .08); rx = lerp(rx, .25 + .85 * Math.exp(-(morph - 1) * (morph - 1) * 5) + .3 * Math.exp(-(morph - 2) * (morph - 2) * 5) - ay * .3, .05);
        if (morph > 2.6) { ry = lerp(ry, Math.round(ry / 6.2832) * 6.2832 + ax * .25, .1); rx = lerp(rx, -ay * .15, .1); }
        var cy = Math.cos(ry), sy = Math.sin(ry), cxr = Math.cos(rx), sxr = Math.sin(rx);
        var m = [cy, sxr * sy, -cxr * sy, 0, cxr, sxr, sy, -sxr * cy, cxr * cy];
        fit(canvas, 1); gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(.047, .043, .035, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(p);
        gl.uniformMatrix3fv(p.u.rot, false, m); gl.uniform1f(p.u.morph, morph); gl.uniform1f(p.u.time, time);
        gl.uniform1f(p.u.size, (window.innerWidth < 700 ? 9 : 11) * DPR); gl.uniform1f(p.u.aspect, canvas.width / canvas.height);
        gl.uniform2f(p.u.mouse, fine ? mx : 9, fine ? my : 9);
        gl.uniform3f(p.u.c1, .353, .432, .117); gl.uniform3f(p.u.c2, .48, .483, .47);
        gl.drawArrays(gl.POINTS, 0, N);
      });
    });
  }

  /* =====================================================================
     HOME 10 — infinite draggable gallery   [data-gl-gallery]
     ===================================================================== */
  function glGallery() {
    $$('[data-gl-gallery]').forEach(function (root) {
      var canvas = $('canvas', root), items = $$('.gg__item', root); if (!canvas || !items.length) return;
      var gl = reduce ? null : getGL(canvas); if (!gl) return fail(root);
      var COLS = 4, TW = 480, TH = 600, n = items.length, ROWS = Math.ceil(n / COLS);
      var atlas = document.createElement('canvas'); atlas.width = COLS * TW; atlas.height = ROWS * TH;
      var ax = atlas.getContext('2d'); ax.fillStyle = '#191A16'; ax.fillRect(0, 0, atlas.width, atlas.height);
      var p, draw, tex = texture(gl, null);
      try {
        p = program(gl, QUAD_VS, [
          'varying vec2 vUv; uniform sampler2D T; uniform vec2 res,off,vel,mouse; uniform float zoom,n,cols,rows,barrel,hoverId,time,intro;',
          'float sdr(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }',
          'vec2 world(vec2 fc){ vec2 p=(fc-.5*res)/res.y; float r2=dot(p,p); p*=1.+barrel*r2; return p*zoom+off; }',
          'void main(){',
          ' vec2 fc=gl_FragCoord.xy; vec2 cs=vec2(1.,1.25); float gap=.07;',
          ' vec3 col=vec3(.055,.059,.047);',
          ' for(int ch=0;ch<3;ch++){',
          '  vec2 w=world(fc+vel*float(ch-1)*1.4);',
          '  float cx=floor(w.x/cs.x); w.y+=mod(cx,2.)*cs.y*.5;',
          '  vec2 cell=floor(w/cs); vec2 g=(fract(w/cs)-.5)*cs; vec2 hb=cs*.5-gap;',
          '  float id=mod(cell.x*13.+cell.y*2., n); if(id<0.) id+=n;',
          '  float isH=1.-step(.5,abs(id+cell.x*100.+cell.y*1000.-hoverId));',
          '  float sc=1.+isH*.04; vec2 gg=g/sc;',
          '  float d=sdr(gg,hb,.035); float aa=zoom/res.y*1.5; float m=smoothstep(aa,-aa,d);',
          '  vec2 t=gg/hb*.5+.5; vec2 tile=vec2(mod(id,cols),floor(id/cols));',
          '  vec2 auv=(tile+vec2(t.x,t.y))/vec2(cols,rows); auv.y=(tile.y+1.-t.y)/rows;',
          '  vec3 tc=texture2D(T,auv).rgb*(.82+isH*.25);',
          '  vec3 c=mix(vec3(.055,.059,.047),tc,m*intro);',
          '  if(ch==0) col.r=c.r; else if(ch==1) col.g=c.g; else col.b=c.b;',
          ' }',
          ' vec2 v=vUv-.5; col*=1.-dot(v,v)*.8;',
          ' gl_FragColor=vec4(col,1.);',
          '}'].join('\n'));
        draw = quad(gl);
      } catch (e) { return fail(root, e); }
      root.classList.add('has-gl');
      var loaded = 0;
      items.forEach(function (it, k) {
        loadImage(it.getAttribute('data-img')).then(function (im) {
          if (im) { var c = cover(im.naturalWidth, im.naturalHeight, TW, TH), sw = im.naturalWidth * c[0], sh = im.naturalHeight * c[1];
            ax.drawImage(im, (im.naturalWidth - sw) / 2, (im.naturalHeight - sh) / 2, sw, sh, (k % COLS) * TW, Math.floor(k / COLS) * TH, TW, TH); }
          loaded++; if (loaded === n) { if (upload(gl, tex, atlas, false)) root.classList.add('is-ready'); else { stop(false); root.classList.remove('has-gl'); fail(root); } }
        });
      });
      var ox = .5, oy = .62, tox = ox, toy = oy, vx = 0, vy = 0, zoom = 2.6, tzoom = 2.6, drag = null, moved = 0, hoverId = -1e9, intro = 0, mx = -1, my = -1;
      var label = $('.gg__label', root), cursorT = $('.gg__hint', root);
      function cellAt(clientX, clientY) {
        var r = canvas.getBoundingClientRect(), W = r.width, H = r.height;
        var px = (clientX - r.left - W / 2) / H, py = (H / 2 - (clientY - r.top)) / H, r2 = px * px + py * py, b = .22 + Math.min(.25, Math.hypot(vx, vy) * 2);
        px *= 1 + b * r2; py *= 1 + b * r2;
        var wx = px * zoom + ox, wy = py * zoom + oy, csx = 1, csy = 1.25, cx = Math.floor(wx / csx); wy += (((cx % 2) + 2) % 2) * csy * .5;
        var cy = Math.floor(wy / csy), gx = (wx / csx - cx - .5) * csx, gy = (wy / csy - cy - .5) * csy;
        if (Math.abs(gx) > csx * .5 - .07 || Math.abs(gy) > csy * .5 - .07) return null;
        var id = ((cx * 13 + cy * 2) % n + n) % n;
        return { id: id, key: id + cx * 100 + cy * 1000 };
      }
      root.addEventListener('pointerdown', function (e) { if (e.target.closest('a,button,.gg__modal')) return; drag = { x: e.clientX, y: e.clientY, ox: tox, oy: toy }; moved = 0; root.classList.add('is-drag'); canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId); });
      root.addEventListener('pointermove', function (e) {
        mx = e.clientX; my = e.clientY;
        if (drag) { var H = canvas.clientHeight; var dx = (e.clientX - drag.x) / H * zoom, dy = (e.clientY - drag.y) / H * zoom; moved = Math.max(moved, Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y)); tox = drag.ox - dx; toy = drag.oy + dy; root.classList.add('has-moved'); }
      });
      window.addEventListener('pointerup', function (e) {
        if (!drag) return; root.classList.remove('is-drag'); var wasClick = moved < 6; drag = null;
        if (wasClick && !e.target.closest('a,button,.gg__modal')) { var c = cellAt(e.clientX, e.clientY); if (c) open(c.id); }
      });
      root.addEventListener('wheel', function (e) { if (root.classList.contains('is-open')) return; e.preventDefault(); var H = canvas.clientHeight; tox += e.deltaX / H * zoom * .9; toy -= e.deltaY / H * zoom * .9; root.classList.add('has-moved'); }, { passive: false });
      root.addEventListener('pointerleave', function () { mx = -1; hoverId = -1e9; });
      document.addEventListener('keydown', function (e) {
        if (root.classList.contains('is-open')) { if (e.key === 'Escape') close(); return; }
        var s = .55 * zoom / 2.6;
        if (e.key === 'ArrowLeft') tox -= s; if (e.key === 'ArrowRight') tox += s; if (e.key === 'ArrowUp') toy += s; if (e.key === 'ArrowDown') toy -= s;
      });
      $$('[data-gg-zoom]', root).forEach(function (b) { b.addEventListener('click', function () { tzoom = tzoom > 3 ? 2.6 : 4.2; b.setAttribute('aria-pressed', tzoom > 3 ? 'true' : 'false'); }); });

      // project overlay
      var modal = $('.gg__modal', root), mImg = modal && $('img', modal), mTitle = modal && $('[data-gg-title]', modal), mMeta = modal && $('[data-gg-meta]', modal), mLink = modal && $('[data-gg-link]', modal), mNum = modal && $('[data-gg-num]', modal);
      var lastFocus = null;
      function open(id) {
        if (!modal) return; var it = items[id]; lastFocus = document.activeElement;
        mImg.src = it.getAttribute('data-img'); mImg.alt = it.getAttribute('data-title');
        mTitle.innerHTML = it.querySelector('.gg__t').innerHTML; mMeta.textContent = it.getAttribute('data-meta') || ''; mLink.href = it.getAttribute('data-href') || '/project';
        if (mNum) mNum.textContent = String(id + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
        root.classList.add('is-open'); modal.removeAttribute('inert');
        setTimeout(function () { var c = $('[data-gg-close]', modal); c && c.focus(); }, 60);
      }
      function close() { if (!modal) return; root.classList.remove('is-open'); modal.setAttribute('inert', ''); lastFocus && lastFocus.focus && lastFocus.focus(); }
      $$('[data-gg-close]', root).forEach(function (b) { b.addEventListener('click', close); });
      items.forEach(function (it, k) { var b = $('button', it); b && b.addEventListener('click', function () { open(k); }); });

      var t0 = performance.now();
      var stop = loop(root, function (time) {
        intro = Math.min(1, (performance.now() - t0) / 1400);
        var pox = ox, poy = oy; ox = lerp(ox, tox, .085); oy = lerp(oy, toy, .085); zoom = lerp(zoom, tzoom, .07);
        vx = lerp(vx, ox - pox, .3); vy = lerp(vy, oy - poy, .3);
        if (mx >= 0 && !drag) { var c = cellAt(mx, my); hoverId = c ? c.key : -1e9; if (label) { if (c) { label.textContent = items[c.id].getAttribute('data-title'); label.classList.add('is-on'); label.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)'; } else label.classList.remove('is-on'); } }
        else if (label) label.classList.remove('is-on');
        fit(canvas, .85); gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(p);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(p.u.T, 0);
        gl.uniform2f(p.u.res, canvas.width, canvas.height); gl.uniform2f(p.u.off, ox, oy);
        gl.uniform2f(p.u.vel, clamp(-vx * 900, -14, 14) * DPR, clamp(-vy * 900, -14, 14) * DPR);
        gl.uniform1f(p.u.zoom, zoom * (1.12 - .12 * ease(intro))); gl.uniform1f(p.u.n, n); gl.uniform1f(p.u.cols, COLS); gl.uniform1f(p.u.rows, ROWS);
        gl.uniform1f(p.u.barrel, .22 + Math.min(.25, Math.hypot(vx, vy) * 2)); gl.uniform1f(p.u.hoverId, hoverId); gl.uniform1f(p.u.time, time); gl.uniform1f(p.u.intro, ease(intro));
        draw(p);
      });
    });
  }

  function boot() {
    [glSlider, glLiquid, glHover, glParticles, glGallery].forEach(function (fn) { try { fn(); } catch (err) { if (window.console) console.warn('[vespra-gl] ' + fn.name + ':', err); } });
  }
  window.VespraGL = { boot: boot };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window, document);
