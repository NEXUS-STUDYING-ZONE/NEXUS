(function () {
  'use strict';

  var mount = document.getElementById('cxMount');
  var host = document.getElementById('calcHost');
  var tools = host && host.querySelector('.calc-bar-tools');
  if (!mount || !host || !tools || document.getElementById('nxCf')) return;

  var KEY_POS = 'nx.cf.pos';
  var KEY_BPOS = 'nx.cf.bpos';
  var KEY_W = 'nx.cf.w';
  var DEF_W = { p: 300, l: 540 };
  var MIN_W = { p: 220, l: 380 };
  var BAR_H = 38;
  var GAP_H = 6;
  var floating = false;
  var collapsed = false;
  var lastView = '#/home';
  var root = document.documentElement;

  function L(en, ar) {
    return root.lang === 'ar' ? ar : en;
  }

  var CSS = [
    '.nx-cf{position:fixed;z-index:9520;display:none;flex-direction:column;gap:' + GAP_H + 'px;direction:ltr}',
    '.nx-cf.show{display:flex}',
    '.nx-cf-bar{display:flex;align-items:center;gap:6px;height:' + BAR_H + 'px;padding:0 6px 0 10px;border-radius:14px;background:linear-gradient(145deg,rgba(16,44,54,.95),rgba(7,22,32,.97));-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgba(143,245,222,.34);box-shadow:0 10px 26px rgba(0,0,0,.38),inset 0 0 0 1px rgba(255,255,255,.04);color:#fff;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}',
    '.nx-cf-bar.dragging{cursor:grabbing}',
    '.nx-cf-grip{display:grid;grid-template-columns:repeat(2,4px);gap:3px;opacity:.55;flex:none}',
    '.nx-cf-grip i{display:block;width:4px;height:4px;border-radius:50%;background:#fff}',
    '.nx-cf-lbl{flex:1;min-width:0;font-size:12px;font-weight:800;letter-spacing:.04em;color:rgba(255,255,255,.85);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.nx-cf-bar button{flex:none;width:28px;height:28px;padding:0;display:grid;place-items:center;border-radius:9px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.1);color:#fff;cursor:pointer;transition:background .15s,transform .15s}',
    '.nx-cf-bar button:hover{background:rgba(255,255,255,.24)}',
    '.nx-cf-bar button:active{transform:scale(.9)}',
    '.nx-cf-bar button[data-a="x"]:hover{background:#e5484d;border-color:transparent}',
    '.nx-cf-bar svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.nx-cf-body{position:relative;filter:drop-shadow(0 16px 22px rgba(0,0,0,.42))}',
    '.nx-cf-body #cxMount{position:absolute!important;inset:0;filter:none!important;min-height:0!important;flex:none!important}',
    '.nx-cf-rz{position:absolute;right:2px;bottom:2px;width:26px;height:26px;z-index:3;cursor:nwse-resize;touch-action:none}',
    '.nx-cf-rz::before{content:"";position:absolute;right:6px;bottom:6px;width:11px;height:11px;background:linear-gradient(135deg,transparent 0 46%,rgba(255,255,255,.6) 46% 54%,transparent 54% 68%,rgba(255,255,255,.6) 68% 76%,transparent 76%);opacity:.8}',
    '.nx-cf.resizing{user-select:none;-webkit-user-select:none}',
    '.nx-cf-bubble{display:none;position:fixed;z-index:9560;height:50px;padding:0 16px 0 12px;border-radius:18px;align-items:center;gap:9px;direction:ltr;background:linear-gradient(145deg,rgba(16,44,54,.95),rgba(7,22,32,.97));-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgba(143,245,222,.4);box-shadow:0 10px 28px rgba(0,0,0,.4),inset 0 0 0 1px rgba(255,255,255,.05),0 0 24px rgba(72,205,178,.4);color:#8ff5de;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;font-weight:800;font-size:15px;letter-spacing:.03em}',
    '.nx-cf-bubble.show{display:flex}',
    '.nx-cf-bubble.dragging{cursor:grabbing}',
    '.nx-cf-bubble.to-trash{transform:scale(.7);opacity:.8}',
    '.nx-cf-bubble svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}',
    '.nx-cf-bubble span{background-image:linear-gradient(90deg,#8ff5de,#fff,#7fd6ff,#8ff5de);background-size:300% auto;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:nxCfFlow 10s linear infinite}',
    '.nx-cf-trash{position:fixed;left:50%;bottom:28px;z-index:9600;width:62px;height:62px;border-radius:50%;display:grid;place-items:center;color:#8ff5de;background:linear-gradient(145deg,rgba(16,44,54,.95),rgba(7,22,32,.97));border:1px solid rgba(143,245,222,.4);box-shadow:0 10px 26px rgba(0,0,0,.4),0 0 20px rgba(72,205,178,.3);opacity:0;pointer-events:none;transform:translate(-50%,120px) scale(.8);transition:transform .28s cubic-bezier(.2,.9,.3,1.2),opacity .2s,background .2s,color .2s}',
    '.nx-cf-trash.show{opacity:1;transform:translate(-50%,0) scale(1)}',
    '.nx-cf-trash.hot{transform:translate(-50%,-4px) scale(1.25);color:#fff;background:linear-gradient(145deg,#ff7b7b,#e5484d);box-shadow:0 0 0 8px rgba(229,72,77,.22),0 14px 30px rgba(229,72,77,.4)}',
    '.nx-cf-trash svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.calc-btn#calcFloat .i{fill:none}',
    '@keyframes nxCfFlow{0%{background-position:0% 50%}100%{background-position:300% 50%}}'
  ].join('\n');

  var style = document.createElement('style');
  style.id = 'nx-cf-css';
  style.textContent = CSS;
  document.head.appendChild(style);

  var ICON = {
    rot: '<path d="M4 7.5A8.5 8.5 0 0 1 19 9"/><path d="M19 4v5h-5"/><path d="M20 16.5A8.5 8.5 0 0 1 5 15"/><path d="M5 20v-5h5"/>',
    hide: '<path d="M5 12h14"/>',
    open: '<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>'
  };

  function ico(n) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[n] + '</svg>';
  }

  var win = document.createElement('div');
  win.className = 'nx-cf';
  win.id = 'nxCf';
  win.innerHTML =
    '<div class="nx-cf-bar">' +
      '<span class="nx-cf-grip" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' +
      '<span class="nx-cf-lbl">fx-991</span>' +
      '<button type="button" data-a="rot">' + ico('rot') + '</button>' +
      '<button type="button" data-a="hide">' + ico('hide') + '</button>' +
      '<button type="button" data-a="open">' + ico('open') + '</button>' +
      '<button type="button" data-a="x">' + ico('x') + '</button>' +
    '</div>' +
    '<div class="nx-cf-body"><span class="nx-cf-rz" aria-hidden="true"></span></div>';
  document.body.appendChild(win);

  var bar = win.querySelector('.nx-cf-bar');
  var body = win.querySelector('.nx-cf-body');
  var rz = win.querySelector('.nx-cf-rz');

  var bubble = document.createElement('button');
  bubble.type = 'button';
  bubble.className = 'nx-cf-bubble';
  bubble.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/></svg><span>fx-991</span>';
  document.body.appendChild(bubble);

  var trash = document.createElement('div');
  trash.className = 'nx-cf-trash';
  trash.setAttribute('aria-hidden', 'true');
  trash.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4.5h6V7"/><path d="M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/></svg>';
  document.body.appendChild(trash);

  var floatBtn = document.createElement('button');
  floatBtn.type = 'button';
  floatBtn.className = 'calc-btn';
  floatBtn.id = 'calcFloat';
  floatBtn.innerHTML = '<svg class="i" viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="14" rx="3"/><rect x="12" y="11" width="7" height="5" rx="1.4"/></svg>';
  tools.insertBefore(floatBtn, tools.firstChild);

  function labels() {
    floatBtn.title = L('Floating window', 'نافذة عائمة');
    floatBtn.setAttribute('aria-label', floatBtn.title);
    var map = {
      rot: L('Rotate', 'تدوير'),
      hide: L('Hide', 'إخفاء'),
      open: L('Back to calculator', 'العودة إلى الآلة'),
      x: L('Close', 'إغلاق')
    };
    Object.keys(map).forEach(function (k) {
      var b = bar.querySelector('[data-a="' + k + '"]');
      b.title = map[k];
      b.setAttribute('aria-label', map[k]);
    });
    bubble.title = L('Show calculator', 'إظهار الآلة');
    bubble.setAttribute('aria-label', bubble.title);
  }

  function calcEl() {
    return mount.shadowRoot && mount.shadowRoot.querySelector('#calc');
  }

  function isLand() {
    var c = calcEl();
    return !!(c && c.classList.contains('land'));
  }

  function dims() {
    var c = calcEl();
    return { w: (c && c.offsetWidth) || 390, h: (c && c.offsetHeight) || 700 };
  }

  function readJSON(k) {
    try {
      return JSON.parse(localStorage.getItem(k) || 'null');
    } catch (e) {
      return null;
    }
  }

  function writeJSON(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  }

  function mode() {
    return isLand() ? 'l' : 'p';
  }

  function savedW() {
    var s = readJSON(KEY_W) || {};
    var m = mode();
    return typeof s[m] === 'number' ? s[m] : DEF_W[m];
  }

  function saveW(w) {
    var s = readJSON(KEY_W) || {};
    s[mode()] = w;
    writeJSON(KEY_W, s);
  }

  function maxW() {
    var d = dims();
    var byW = innerWidth - 16;
    var byH = (innerHeight - BAR_H - GAP_H - 16) * d.w / d.h;
    return Math.max(MIN_W[mode()], Math.min(byW, byH, d.w * 1.6));
  }

  function clampW(w) {
    return Math.round(Math.max(Math.min(MIN_W[mode()], innerWidth - 16), Math.min(w, maxW())));
  }

  function applySize(w) {
    var d = dims();
    w = clampW(w);
    win.style.width = w + 'px';
    body.style.width = w + 'px';
    body.style.height = Math.round(w * d.h / d.w) + 'px';
    return w;
  }

  function place(x, y) {
    var w = win.offsetWidth;
    var h = win.offsetHeight;
    x = Math.max(8, Math.min(x, innerWidth - w - 8));
    y = Math.max(8, Math.min(y, innerHeight - h - 8));
    win.style.left = x + 'px';
    win.style.top = y + 'px';
    writeJSON(KEY_POS, { x: x, y: y });
  }

  function placeBubble(x, y) {
    var w = bubble.offsetWidth;
    var h = bubble.offsetHeight;
    x = Math.max(8, Math.min(x, innerWidth - w - 8));
    y = Math.max(8, Math.min(y, innerHeight - h - 8));
    bubble.style.left = x + 'px';
    bubble.style.top = y + 'px';
    writeJSON(KEY_BPOS, { x: x, y: y });
  }

  function restorePos() {
    var p = readJSON(KEY_POS);
    if (p && typeof p.x === 'number' && typeof p.y === 'number') place(p.x, p.y);
    else place(innerWidth - win.offsetWidth - 14, innerHeight - win.offsetHeight - 96);
  }

  function restoreBubble() {
    var p = readJSON(KEY_BPOS);
    if (p && typeof p.x === 'number' && typeof p.y === 'number') placeBubble(p.x, p.y);
    else placeBubble(innerWidth - bubble.offsetWidth - 14, innerHeight - 160);
  }

  function shadowCss(on) {
    var sr = mount.shadowRoot;
    if (!sr) return;
    var old = sr.getElementById('nx-cf-sh');
    if (old) old.remove();
    if (!on) return;
    var s = document.createElement('style');
    s.id = 'nx-cf-sh';
    s.textContent = '.cxs{padding:0!important}.calc{box-shadow:none!important}';
    sr.appendChild(s);
  }

  function refit() {
    applySize(savedW());
    place(win.offsetLeft, win.offsetTop);
  }

  function onCalc() {
    return location.hash.indexOf('#/calculator') === 0;
  }

  function showWin() {
    collapsed = false;
    bubble.classList.remove('show');
    win.classList.add('show');
    refit();
    setTimeout(refit, 160);
  }

  function hideWin() {
    collapsed = true;
    win.classList.remove('show');
    bubble.classList.add('show');
    restoreBubble();
  }

  function engage() {
    if (floating || !mount.shadowRoot) return;
    floating = true;
    body.insertBefore(mount, rz);
    shadowCss(true);
    win.classList.add('show');
    applySize(savedW());
    restorePos();
    setTimeout(refit, 160);
    collapsed = false;
    bubble.classList.remove('show');
    location.hash = lastView;
  }

  function dock() {
    if (!floating) return;
    floating = false;
    collapsed = false;
    shadowCss(false);
    host.appendChild(mount);
    win.classList.remove('show');
    bubble.classList.remove('show');
    win.style.width = body.style.width = body.style.height = '';
  }

  function rotate() {
    var b = document.getElementById('calcLand');
    if (b) b.click();
    setTimeout(refit, 90);
    setTimeout(refit, 260);
  }

  floatBtn.addEventListener('click', engage);

  win.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]');
    if (!b) return;
    var a = b.dataset.a;
    if (a === 'rot') rotate();
    if (a === 'hide') hideWin();
    if (a === 'x') dock();
    if (a === 'open') {
      dock();
      location.hash = '#/calculator';
    }
  });

  var drag = null;
  bar.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || e.target.closest('button')) return;
    drag = { dx: e.clientX - win.offsetLeft, dy: e.clientY - win.offsetTop, id: e.pointerId };
    try {
      bar.setPointerCapture(e.pointerId);
    } catch (err) {}
    bar.classList.add('dragging');
  });
  bar.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    place(e.clientX - drag.dx, e.clientY - drag.dy);
  });
  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    bar.classList.remove('dragging');
  }
  bar.addEventListener('pointerup', endDrag);
  bar.addEventListener('pointercancel', endDrag);

  var rdrag = null;
  rz.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    rdrag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, w: body.offsetWidth };
    try {
      rz.setPointerCapture(e.pointerId);
    } catch (err) {}
    win.classList.add('resizing');
  });
  rz.addEventListener('pointermove', function (e) {
    if (!rdrag || e.pointerId !== rdrag.id) return;
    var d = dims();
    var dx = e.clientX - rdrag.sx;
    var dy = e.clientY - rdrag.sy;
    applySize(rdrag.w + (dx + dy * d.w / d.h) / 2);
    place(win.offsetLeft, win.offsetTop);
  });
  function endResize(e) {
    if (!rdrag || e.pointerId !== rdrag.id) return;
    rdrag = null;
    win.classList.remove('resizing');
    saveW(body.offsetWidth);
  }
  rz.addEventListener('pointerup', endResize);
  rz.addEventListener('pointercancel', endResize);

  function overTrash() {
    var b = bubble.getBoundingClientRect();
    var r = trash.getBoundingClientRect();
    return Math.hypot(b.left + b.width / 2 - (r.left + r.width / 2), b.top + b.height / 2 - (r.top + r.height / 2)) < Math.max(72, r.width);
  }

  function clearTrash() {
    trash.classList.remove('show');
    trash.classList.remove('hot');
    bubble.classList.remove('to-trash');
  }

  var bdrag = null;
  bubble.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    bdrag = { dx: e.clientX - bubble.offsetLeft, dy: e.clientY - bubble.offsetTop, id: e.pointerId, moved: false, sx: e.clientX, sy: e.clientY };
    try {
      bubble.setPointerCapture(e.pointerId);
    } catch (err) {}
  });
  bubble.addEventListener('pointermove', function (e) {
    if (!bdrag || e.pointerId !== bdrag.id) return;
    if (!bdrag.moved && (Math.abs(e.clientX - bdrag.sx) > 5 || Math.abs(e.clientY - bdrag.sy) > 5)) {
      bdrag.moved = true;
      bubble.classList.add('dragging');
    }
    if (bdrag.moved) {
      placeBubble(e.clientX - bdrag.dx, e.clientY - bdrag.dy);
      trash.classList.add('show');
      var hot = overTrash();
      trash.classList.toggle('hot', hot);
      bubble.classList.toggle('to-trash', hot);
    }
  });
  function endBubble(e) {
    if (!bdrag || e.pointerId !== bdrag.id) return;
    var moved = bdrag.moved;
    bdrag = null;
    bubble.classList.remove('dragging');
    var dropped = moved && trash.classList.contains('hot');
    clearTrash();
    if (dropped) {
      dock();
      return;
    }
    if (!moved) showWin();
  }
  bubble.addEventListener('pointerup', endBubble);
  bubble.addEventListener('pointercancel', endBubble);

  addEventListener('hashchange', function () {
    if (onCalc()) dock();
    else lastView = location.hash || '#/home';
  });

  addEventListener('resize', function () {
    if (!floating) return;
    if (collapsed) placeBubble(bubble.offsetLeft, bubble.offsetTop);
    else refit();
  });

  addEventListener('nexa:lang', labels);
  new MutationObserver(labels).observe(root, { attributes: true, attributeFilter: ['lang'] });

  if (!onCalc()) lastView = location.hash || '#/home';
  labels();
})();
