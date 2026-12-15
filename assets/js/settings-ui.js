/* Settings page.
   1. Volume: keeps the slider's filled track and its "60%" readout in step with the slider. The value is also
      changed by the app itself (restoring saved settings, "Reset"), which fires no event, so it is re-read
      after those moments as well.
   2. Section list: built from the page's own sections (icon + heading text, so it follows the language),
      scrolls to a section on click, and marks the section being read. */
(function () {
  'use strict';

  /* ---------- volume ---------- */
  var vol = document.getElementById('vol');
  var out = document.getElementById('volOut');

  function syncVol() {
    if (!vol) return;
    var v = Math.max(0, Math.min(100, Number(vol.value) || 0));
    vol.style.setProperty('--v', v + '%');
    vol.setAttribute('aria-valuetext', v + '%');
    if (out) out.textContent = v + '%';
  }

  if (vol) {
    vol.addEventListener('input', syncVol);
    vol.addEventListener('change', syncVol);
    document.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('#reset')) setTimeout(syncVol, 150);
    });
    syncVol();
    setTimeout(syncVol, 400);
    setTimeout(syncVol, 1500);
  }

  /* ---------- section list ---------- */
  var nav = document.getElementById('setNav');
  var body = document.querySelector('#v-settings .set-body');
  if (!nav || !body) return;

  var secs = [];
  var lastKey = '';
  var clicked = '';

  function accentClass(sec) {
    var m = /\bset-c\d\b/.exec(sec.className);
    return m ? m[0] : '';
  }

  function build() {
    secs = Array.prototype.slice.call(body.querySelectorAll('.set-sec'));
    var items = secs.map(function (sec) {
      var h = sec.querySelector('h3');
      var svg = sec.querySelector('.set-ic svg');
      return {
        id: sec.id,
        cls: accentClass(sec),
        label: h ? h.textContent.trim() : '',
        icon: svg ? svg.outerHTML : ''
      };
    });
    var key = items.map(function (i) { return i.id + '|' + i.label; }).join('~');
    if (key === lastKey) return;          // nothing changed (also stops needless rebuilds)
    lastKey = key;

    var current = nav.querySelector('.on');
    var currentId = current ? current.getAttribute('data-go') : '';

    nav.innerHTML = '';
    items.forEach(function (it) {
      if (!it.id || !it.label) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = it.cls;
      b.setAttribute('data-go', it.id);
      b.innerHTML = it.icon;
      var t = document.createElement('span');
      t.textContent = it.label;
      b.appendChild(t);
      if (it.id === currentId) { b.classList.add('on'); b.setAttribute('aria-current', 'true'); }
      nav.appendChild(b);
    });
    activeId = '';
    if (currentId) mark(currentId);
    update();
    if (!nav.querySelector('.on') && nav.firstChild) mark(nav.firstChild.getAttribute('data-go'));
  }

  var activeId = '';

  function mark(id) {
    if (!id || id === activeId) return;
    activeId = id;
    Array.prototype.forEach.call(nav.querySelectorAll('button'), function (b) {
      var on = b.getAttribute('data-go') === id;
      b.classList.toggle('on', on);
      if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
      if (on && nav.scrollWidth > nav.clientWidth && getComputedStyle(nav).flexDirection === 'row') {
        // phones: keep the active pill in view
        nav.scrollTo({ left: b.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
      }
    });
  }

  /* The scrolling box that holds the settings (the page itself, or an inner container). */
  function scroller() {
    var n = body;
    while (n && n !== document.body && n !== document.documentElement) {
      var o = getComputedStyle(n).overflowY;
      if ((o === 'auto' || o === 'scroll') && n.scrollHeight > n.clientHeight) return n;
      n = n.parentElement;
    }
    return document.scrollingElement || document.documentElement;
  }

  /* The section being read is the last one whose top has passed 40% of the screen height; at the very end of
     the page it is the last section (short sections there never reach that line). */
  function update() {
    var view = document.getElementById('v-settings');
    if (clicked || !view || !view.classList.contains('on') || !secs.length) return;
    var t = scroller();
    var atEnd = t.scrollHeight > t.clientHeight && t.scrollTop + t.clientHeight >= t.scrollHeight - 6;
    var line = window.innerHeight * 0.4;
    var id = secs[0].id;
    secs.forEach(function (sec) { if (sec.getBoundingClientRect().top <= line) id = sec.id; });
    if (atEnd) id = secs[secs.length - 1].id;
    mark(id);
  }

  var raf = 0;
  function soon() { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }

  document.addEventListener('scroll', soon, { passive: true, capture: true });

  /* A click on the list keeps its choice (the page may be unable to scroll that section to the top, because the
     ones below it are short) until the person scrolls by themselves. */
  function release() { if (clicked) { clicked = ''; soon(); } }
  window.addEventListener('wheel', release, { passive: true });
  window.addEventListener('touchmove', release, { passive: true });
  window.addEventListener('keydown', function (e) {
    if (/^(Arrow|Page|Home|End| )/.test(e.key)) release();
  });

  nav.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button[data-go]');
    if (!b) return;
    var id = b.getAttribute('data-go');
    var sec = document.getElementById(id);
    if (!sec) return;
    clicked = id;
    mark(id);
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    sec.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  });

  var pending = 0;
  function later() { clearTimeout(pending); pending = setTimeout(build, 80); }

  new MutationObserver(later).observe(body, { subtree: true, childList: true, characterData: true });
  new MutationObserver(later).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  build();
  setTimeout(build, 400);
  setTimeout(build, 1500);
})();

/* Visual pickers. They only drive the page's original controls (#themeSw2 and #langSel, kept in the page,
   hidden), so everything the app already does on a change still happens. */
(function () {
  'use strict';
  var root = document.documentElement;

  /* ----- light / dark tiles ----- */
  var tiles = Array.prototype.slice.call(document.querySelectorAll('#v-settings .tp'));
  var sw = document.getElementById('themeSw2');

  function theme() {
    var t = root.getAttribute('data-theme');
    if (t === 'dark' || t === 'light') return t;
    return sw && sw.getAttribute('aria-checked') === 'true' ? 'dark' : 'light';
  }

  function syncTheme() {
    var t = theme();
    tiles.forEach(function (b) {
      var on = b.getAttribute('data-theme') === t;
      b.setAttribute('aria-checked', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
  }

  tiles.forEach(function (b, i) {
    b.addEventListener('click', function () {
      if (b.getAttribute('data-theme') !== theme() && sw) sw.click();
      setTimeout(syncTheme, 30);
    });
    b.addEventListener('keydown', function (e) {
      var k = e.key, to = null;
      if (k === 'ArrowRight' || k === 'ArrowDown') to = tiles[(i + 1) % tiles.length];
      if (k === 'ArrowLeft' || k === 'ArrowUp') to = tiles[(i - 1 + tiles.length) % tiles.length];
      if (to) { e.preventDefault(); to.focus(); to.click(); }
    });
  });

  new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  if (sw) new MutationObserver(syncTheme).observe(sw, { attributes: true, attributeFilter: ['aria-checked'] });
  syncTheme();
  setTimeout(syncTheme, 400);
  setTimeout(syncTheme, 1500);

  /* ----- language switch ----- */
  var sel = document.getElementById('langSel');
  var seg = document.getElementById('langSeg');

  function buildSeg() {
    if (!sel || !seg) return;
    seg.innerHTML = '';
    Array.prototype.forEach.call(sel.options, function (o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('data-lang', o.value);
      b.textContent = o.textContent;
      b.addEventListener('click', function () {
        if (sel.value === o.value) return;
        sel.value = o.value;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        setTimeout(syncSeg, 30);
      });
      seg.appendChild(b);
    });
    syncSeg();
  }

  function syncSeg() {
    if (!seg) return;
    Array.prototype.forEach.call(seg.children, function (b) {
      var on = b.getAttribute('data-lang') === sel.value;
      b.setAttribute('aria-checked', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
  }

  if (sel && seg) {
    buildSeg();
    sel.addEventListener('change', syncSeg);
    new MutationObserver(syncSeg).observe(root, { attributes: true, attributeFilter: ['lang', 'dir'] });
    setTimeout(syncSeg, 400);
    setTimeout(syncSeg, 1500);
    seg.addEventListener('keydown', function (e) {
      var items = Array.prototype.slice.call(seg.children);
      var i = items.indexOf(document.activeElement);
      if (i < 0) return;
      var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var to = items[(i + d + items.length) % items.length];
      to.focus();
      to.click();
    });
  }

  /* ----- photo: the camera badge and the picture itself open the file picker ----- */
  var file = document.getElementById('avFile');
  ['avCam', 'avPrev'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el && file) {
      el.addEventListener('click', function () { file.click(); });
      if (id === 'avPrev') el.style.cursor = 'pointer';
    }
  });
})();
