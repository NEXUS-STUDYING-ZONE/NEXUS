(function () {
  'use strict';
  if (window.__nxTabs) return;

  var reader = document.getElementById('nexa-pdf-reader');
  var host = document.getElementById('nr-gn');
  var titleEl = document.getElementById('nr-title');
  var dl = document.getElementById('nr-download');
  var closeBtn = document.getElementById('nr-close');
  var head = (dl && dl.parentNode) || (closeBtn && closeBtn.parentNode);
  if (!reader || !host || !head) return;
  head.classList.add('nxt-head');

  var tries = 0;
  (function boot() {
    var N = window.NXGN;
    if (N && N.mountPdf && N.closePdf && N.active) return init();
    if (++tries < 100) setTimeout(boot, 200);
  })();

  function init() {
    window.__nxTabs = 1;

    var root = document.documentElement;
    var NX = window.NXGN;
    var origMount = NX.mountPdf;
    var origClose = NX.closePdf;
    var KEY_POS = 'nexa.pdf.pos.v1';
    var KEY_G = 'nx.pf.geom';
    var tabs = [];
    var current = null;
    var posMap = {};
    var strip = null;
    var geom = null;
    var fitT = 0;
    var pop = null;
    var bypass = false;

    function L(en, ar) { return root.lang === 'ar' ? ar : en; }
    function readJSON(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
    function writeJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
    function setCls(el, c, on) { if (el.classList.contains(c) !== on) el.classList.toggle(c, on); }
    function isOpen() { return reader.classList.contains('open'); }
    function isFloat() { return reader.classList.contains('nxt-float'); }
    function find(id) { id = String(id); for (var i = 0; i < tabs.length; i++) if (tabs[i].id === id) return tabs[i]; return null; }
    function baseZ() {
      var z = parseInt(getComputedStyle(reader).zIndex, 10);
      return isNaN(z) ? 9000 : z;
    }
    function svg(p) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
    }
    var IC = {
      plus: '<path d="M12 5v14M5 12h14"/>',
      mini: '<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="12" y="11" width="7" height="6" rx="1"/>',
      expand: '<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/>'
    };

    function savePos(id, page) {
      if (!(page > 0)) return;
      posMap[id] = page;
      var a = readJSON(KEY_POS) || {};
      a[id] = Object.assign({}, a[id], { page: page });
      writeJSON(KEY_POS, a);
    }

    function lock(t) {
      var d = t.doc;
      if (!d || d.__nxt || typeof d.destroy !== 'function') return;
      var real = d.destroy.bind(d);
      d.__nxt = 1;
      t.realDestroy = real;
      d.destroy = function () { return Promise.resolve(); };
    }

    function register(o) {
      var id = String(o.fileId);
      var t = find(id);
      if (!t) {
        t = { id: id, title: o.title || '', doc: o.doc, file: o.file, o: o, page: o.startPage || 1 };
        tabs.push(t);
        lock(t);
      } else {
        if (t.doc !== o.doc) {
          try { t.realDestroy && t.realDestroy(); } catch (e) {}
          t.doc = o.doc;
          t.realDestroy = null;
          lock(t);
        }
        t.o = o;
        t.file = o.file || t.file;
        t.title = o.title || t.title;
      }
      current = t;
    }

    /* the library asks here first: an open tab already holds its parsed document, so no re-read or re-parse is needed */
    window.NXTABS = {
      get: function (id) {
        var t = find(String(id));
        return t && t.doc && t.file ? { doc: t.doc, file: t.file } : null;
      }
    };

    /* ---------- wrap the viewer API ---------- */
    NX.mountPdf = function (h, o) {
      if (o && o.doc && o.fileId != null) register(o);
      var t = current;
      var p = origMount.apply(this, arguments);
      if (p && p.then) p.then(function () { ensureSoon(); restoreZoom(t); }, function () {});
      return p;
    };
    /* closing the current view for real (also used when the open tab itself is closed) */
    function closeNow() {
      var z = NX.zoom ? NX.zoom() : 0;
      var p = origClose.call(NX);
      if (current && p > 0) {
        current.page = p;
        savePos(current.id, p);
      }
      if (current && z > 0) current.z = z;
      return p;
    }
    /* while switching tabs the library closes the old view first; keep it on screen instead,
       so the toolbar and tab strip never disappear. Only the page position is saved here.
       The new document swaps in when it is ready. */
    NX.closePdf = function () {
      if (bypass && NX.active()) {
        var pg = NX.getPage ? NX.getPage() : 0;
        var zz = NX.zoom ? NX.zoom() : 0;
        if (current && pg > 0) { current.page = pg; savePos(current.id, pg); }
        if (current && zz > 0) current.z = zz;
        return pg;
      }
      return closeNow();
    };
    function restoreZoom(t) {
      if (!t || !(t.z > 0)) return;
      setTimeout(function () {
        if (current === t && NX.active() && NX.setZoom) NX.setZoom(t.z);
      }, 120);
    }

    /* ---------- CSS ---------- */
    var CSS = [
      '#nexa-pdf-reader .gn .nxt-strip{flex:none;display:flex;align-items:flex-end;gap:3px;padding:6px 10px 0;box-sizing:border-box;min-height:40px;background:var(--bg);border-bottom:1px solid var(--bd);overflow-x:auto;scrollbar-width:none}',
      '#nexa-pdf-reader .gn .nxt-strip::-webkit-scrollbar{display:none}',
      '#nexa-pdf-reader .gn .nxt-strip svg{width:16px;height:16px}',
      '#nexa-pdf-reader .gn .nxt-tab{flex:none;display:flex;align-items:center;justify-content:flex-start;gap:8px;min-width:0;max-width:220px;height:33px;padding:0 4px 0 12px;border:1px solid transparent;border-bottom:0;border-radius:9px 9px 0 0;background:transparent;color:var(--mut);font-weight:600;font-size:12.5px;position:relative;top:1px}',
      '#nexa-pdf-reader .gn .nxt-tab:hover{background:var(--acs)}',
      '#nexa-pdf-reader .gn .nxt-tab.on{background:var(--ui);color:var(--tx);border-color:var(--bd);box-shadow:inset 0 2px 0 var(--ac)}',
      '#nexa-pdf-reader .gn .nxt-tab span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '#nexa-pdf-reader .gn .nxt-tab i{flex:none;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:15px;line-height:1;opacity:.65}',
      '#nexa-pdf-reader .gn .nxt-tab i:hover{opacity:1;background:rgba(239,68,68,.3)}',
      '#nexa-pdf-reader .gn .nxt-add,#nexa-pdf-reader .gn .nxt-mini{flex:none;min-width:30px;width:30px;height:30px;margin-bottom:3px;border-radius:8px;padding:0}',
      '@media (pointer:coarse){#nexa-pdf-reader .gn .nxt-tab i{width:28px;height:28px;font-size:18px}#nexa-pdf-reader .gn .nxt-add,#nexa-pdf-reader .gn .nxt-mini{min-width:38px;width:38px;height:38px}}',
      '#nexa-pdf-reader .gn .nxt-sp{flex:1 1 auto;min-width:8px}',
      '#nexa-pdf-reader.nxt-float #nr-download{display:none!important}',
      '#nexa-pdf-reader.nxt-float{position:fixed!important;inset:auto!important;right:auto!important;bottom:auto!important;transform:none!important;opacity:1!important;visibility:visible!important;animation:none!important;border-radius:16px!important;overflow:hidden!important;box-shadow:0 18px 44px rgba(0,0,0,.45),0 0 0 1px rgba(143,245,222,.3)!important;z-index:9540!important}',
      '#nexa-pdf-reader.nxt-float .nxt-head{cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}',
      '#nexa-pdf-reader .nxt-rz{display:none;position:absolute;right:0;bottom:0;width:30px;height:30px;z-index:60;cursor:nwse-resize;touch-action:none}',
      '#nexa-pdf-reader.nxt-float .nxt-rz{display:block}',
      '#nexa-pdf-reader .nxt-rz::before{content:"";position:absolute;right:7px;bottom:7px;width:11px;height:11px;background:linear-gradient(135deg,transparent 0 46%,rgba(128,128,128,.85) 46% 54%,transparent 54% 68%,rgba(128,128,128,.85) 68% 76%,transparent 76%)}',
      '.nxt-pop{position:fixed;display:none;max-height:55vh;overflow:auto;padding:8px;border-radius:14px;width:min(320px,calc(100vw - 20px));background:linear-gradient(145deg,rgba(16,44,54,.98),rgba(7,22,32,.99));border:1px solid rgba(143,245,222,.34);box-shadow:0 14px 34px rgba(0,0,0,.45);color:#fff}',
      '.nxt-pop.show{display:block}',
      '.nxt-pop h6{margin:2px 8px 6px;font-size:12px;opacity:.65;font-weight:700}',
      '.nxt-pop button{display:block;width:100%;border:0;background:transparent;color:inherit;font:inherit;font-weight:700;font-size:13.5px;text-align:start;padding:9px 10px;border-radius:10px;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.nxt-pop button:hover{background:rgba(255,255,255,.12)}',
      '.nxt-pop button.on{background:rgba(63,182,143,.35)}',
      '.nxt-pop .em{padding:10px;font-size:13px;opacity:.75}'
    ].join('\n');
    var style = document.createElement('style');
    style.id = 'nx-tabs-css';
    style.textContent = CSS;
    document.head.appendChild(style);

    var rz = document.createElement('span');
    rz.className = 'nxt-rz';
    rz.setAttribute('aria-hidden', 'true');
    reader.appendChild(rz);

    /* ---------- the tab strip (inside the viewer, right under the tools) ---------- */
    function inject() {
      var gn = reader.querySelector('.gn');
      var top = gn && gn.querySelector('.gn-top');
      if (!gn || !top) return false;
      var old = gn.querySelector('.nxt-strip');
      if (old) old.remove();
      strip = document.createElement('div');
      strip.className = 'nxt-strip';
      gn.insertBefore(strip, top.nextSibling);
      render();
      return true;
    }

    function ensureSoon() {
      var n = 0;
      (function go() {
        var gn = reader.querySelector('.gn');
        if (gn && !gn.querySelector('.nxt-strip') && tabs.length) {
          if (inject()) return;
        } else if (gn && gn.querySelector('.nxt-strip')) {
          return;
        }
        if (++n < 20) setTimeout(go, 60);
      })();
    }

    function render() {
      if (!strip || !strip.isConnected) return;
      strip.textContent = '';
      tabs.forEach(function (t) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'nxt-tab' + (t === current ? ' on' : '');
        b.title = t.title;
        var s = document.createElement('span');
        s.textContent = t.title;
        var x = document.createElement('i');
        x.textContent = '\u00d7';
        x.setAttribute('data-x', '1');
        b.appendChild(s);
        b.appendChild(x);
        b.addEventListener('click', function (e) {
          if (e.target.closest('[data-x]')) {
            e.stopPropagation();
            closeTab(t);
            return;
          }
          activate(t);
        });
        strip.appendChild(b);
      });
      var add = document.createElement('button');
      add.type = 'button';
      add.className = 'nxt-add';
      add.title = L('Open another file', 'فتح ملف آخر');
      add.setAttribute('aria-label', add.title);
      add.innerHTML = svg(IC.plus);
      add.addEventListener('click', function (e) {
        e.stopPropagation();
        togglePop(add);
      });
      strip.appendChild(add);
      var sp = document.createElement('span');
      sp.className = 'nxt-sp';
      strip.appendChild(sp);
      var mini = document.createElement('button');
      mini.type = 'button';
      mini.className = 'nxt-mini';
      mini.title = isFloat() ? L('Expand', 'تكبير') : L('Minimize to a window', 'تصغير إلى نافذة');
      mini.setAttribute('aria-label', mini.title);
      mini.innerHTML = svg(isFloat() ? IC.expand : IC.mini);
      mini.addEventListener('click', function () {
        if (isFloat()) expand();
        else minimize();
      });
      strip.appendChild(mini);
      var on = strip.querySelector('.nxt-tab.on');
      if (on && on.scrollIntoView) { try { on.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (x) {} }
    }

    /* ---------- switching / closing ---------- */
    function refit() {
      clearTimeout(fitT);
      fitT = setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 70);
    }

    function activate(t) {
      if (!t) return;
      if (t === current && NX.active()) return;
      openInViewer(t.id);
    }

    /* ask first: closing a tab only happens after the member confirms */
    function askClose(t) {
      var o = {
        title: L('Close this file?', 'تقفل الملف ده؟'),
        msg: L('"' + t.title + '" will close. You can open it again from the library.',
               '«' + t.title + '» هيتقفل. تقدر تفتحه تاني من المكتبة.'),
        ok: L('Close', 'قفل'),
        cancel: L('Cancel', 'إلغاء')
      };
      if (window.NX_confirm) return window.NX_confirm(o);
      return Promise.resolve(window.confirm(o.title + '\n' + o.msg));
    }

    function closeTab(t) {
      if (tabs.indexOf(t) < 0) return;
      askClose(t).then(function (ok) {
        if (ok) doCloseTab(t);
      });
    }

    function doCloseTab(t) {
      var i = tabs.indexOf(t);
      if (i < 0) return;
      var isCur = t === current;
      var n = tabs[i + 1] || tabs[i - 1];
      if (isCur && NX.active()) {
        if (n) {
          closeNow();
          openInViewer(n.id);
        } else {
          if (isFloat()) expand();
          if (closeBtn) closeBtn.click();
        }
      }
      tabs.splice(i, 1);
      try { t.realDestroy && t.realDestroy(); } catch (e) {}
      if (current === t) current = null;
      render();
    }

    function cleanup() {
      if (!tabs.length && !isFloat()) return;
      var a = readJSON(KEY_POS) || {};
      Object.keys(posMap).forEach(function (id) {
        a[id] = Object.assign({}, a[id], { page: posMap[id] });
      });
      writeJSON(KEY_POS, a);
      tabs.forEach(function (t) { try { t.realDestroy && t.realDestroy(); } catch (e) {} });
      tabs = [];
      current = null;
      strip = null;
      setCls(reader, 'nxt-float', false);
      clearGeom();
      closePop();
    }

    new MutationObserver(function () {
      if (!isOpen()) cleanup();
    }).observe(reader, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver(function () {
      if (tabs.length) ensureSoon();
    }).observe(host, { childList: true });

    /* ---------- opening more files from the strip ---------- */
    function libBooks() {
      var s = readJSON('nexa.site.v1') || {};
      return (s.books || []).filter(function (b) { return b && b.fn; });
    }

    function openById(id) {
      var t = find(id);
      if (t) { activate(t); return; }
      openInViewer(id);
    }

    function openInViewer(id) {
      var lib = document.getElementById('lib');
      if (!lib) return;
      var b = document.createElement('button');
      b.hidden = true;
      b.setAttribute('data-open', String(id));
      lib.appendChild(b);
      bypass = true;
      try { b.click(); } finally { bypass = false; b.remove(); }
    }

    function closePop() {
      if (pop) pop.classList.remove('show');
    }

    function togglePop(anchor) {
      if (!pop) {
        pop = document.createElement('div');
        pop.className = 'nxt-pop';
        document.body.appendChild(pop);
      }
      if (pop.classList.contains('show')) { closePop(); return; }
      pop.textContent = '';
      var h = document.createElement('h6');
      h.textContent = L('Open from library', 'فتح من المكتبة');
      pop.appendChild(h);
      var bs = libBooks();
      if (!bs.length) {
        var em = document.createElement('div');
        em.className = 'em';
        em.textContent = L('No files in the library yet.', 'لا توجد ملفات في المكتبة بعد.');
        pop.appendChild(em);
      }
      bs.forEach(function (b) {
        var open = !!find(b.id);
        var it = document.createElement('button');
        it.type = 'button';
        it.className = open ? 'on' : '';
        it.textContent = (open ? '\u2713 ' : '') + (b.t || b.fn);
        it.addEventListener('click', function () {
          closePop();
          openById(b.id);
        });
        pop.appendChild(it);
      });
      var r = anchor.getBoundingClientRect();
      pop.style.zIndex = String(baseZ() + 5);
      pop.style.top = (r.bottom + 6) + 'px';
      var left = root.lang === 'ar' ? r.left : Math.min(r.left, innerWidth - 330);
      pop.style.left = Math.max(8, left) + 'px';
      pop.classList.add('show');
    }

    document.addEventListener('click', function (e) {
      if (pop && pop.classList.contains('show') && !pop.contains(e.target)) closePop();
    });

    /* ---------- floating window ---------- */
    function defGeom() {
      var w = Math.min(innerWidth - 16, 420);
      var h = Math.min(innerHeight - 120, 560);
      return { w: w, h: h, x: innerWidth - w - 14, y: Math.max(8, innerHeight - h - 90) };
    }
    function clampGeom(g) {
      g.w = Math.max(Math.min(300, innerWidth - 8), Math.min(g.w, innerWidth - 8));
      g.h = Math.max(Math.min(320, innerHeight - 8), Math.min(g.h, innerHeight - 8));
      g.x = Math.max(4, Math.min(g.x, innerWidth - g.w - 4));
      g.y = Math.max(4, Math.min(g.y, innerHeight - g.h - 4));
      return g;
    }
    function applyGeom() {
      geom = clampGeom(geom || readJSON(KEY_G) || defGeom());
      reader.style.left = geom.x + 'px';
      reader.style.top = geom.y + 'px';
      reader.style.width = geom.w + 'px';
      reader.style.height = geom.h + 'px';
    }
    function clearGeom() {
      reader.style.left = reader.style.top = reader.style.width = reader.style.height = '';
    }

    function minimize() {
      if (!isOpen() || isFloat()) return;
      setCls(reader, 'nxt-float', true);
      applyGeom();
      document.body.style.overflow = '';
      if (window.nxThemeColor) window.nxThemeColor();
      closePop();
      refit();
      render();
    }

    function expand() {
      if (!isFloat()) return;
      setCls(reader, 'nxt-float', false);
      clearGeom();
      document.body.style.overflow = 'hidden';
      if (window.nxThemeColor) window.nxThemeColor(getComputedStyle(reader).backgroundColor);
      closePop();
      refit();
      render();
    }

    document.addEventListener('click', function (e) {
      var t = e.target;
      if (bypass || !t || !t.closest) return;
      if (isFloat() && t.closest('#nr-close')) {
        e.stopImmediatePropagation();
        e.preventDefault();
        expand();
        return;
      }
      var b = t.closest('#lib [data-open]');
      if (!b) return;
      if (isFloat()) expand();
      var tab = find(b.dataset.open);
      if (tab) {
        e.stopPropagation();
        e.preventDefault();
        activate(tab);
      }
    }, true);

    var drag = null;
    head.addEventListener('pointerdown', function (e) {
      if (!isFloat() || e.button !== 0 || e.target.closest('button')) return;
      applyGeom();
      drag = { dx: e.clientX - geom.x, dy: e.clientY - geom.y, id: e.pointerId };
      try { head.setPointerCapture(e.pointerId); } catch (err) {}
    });
    head.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      geom.x = e.clientX - drag.dx;
      geom.y = e.clientY - drag.dy;
      applyGeom();
    });
    function endDrag(e) {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      writeJSON(KEY_G, geom);
    }
    head.addEventListener('pointerup', endDrag);
    head.addEventListener('pointercancel', endDrag);

    var rd = null;
    rz.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      applyGeom();
      rd = { id: e.pointerId, sx: e.clientX, sy: e.clientY, w: geom.w, h: geom.h };
      try { rz.setPointerCapture(e.pointerId); } catch (err) {}
    });
    rz.addEventListener('pointermove', function (e) {
      if (!rd || e.pointerId !== rd.id) return;
      geom.w = rd.w + (e.clientX - rd.sx);
      geom.h = rd.h + (e.clientY - rd.sy);
      applyGeom();
      refit();
    });
    function endRz(e) {
      if (!rd || e.pointerId !== rd.id) return;
      rd = null;
      writeJSON(KEY_G, geom);
      refit();
    }
    rz.addEventListener('pointerup', endRz);
    rz.addEventListener('pointercancel', endRz);

    addEventListener('resize', function () {
      if (isFloat() && !drag && !rd) applyGeom();
    });
    addEventListener('nexa:lang', function () { render(); });
  }
})();
