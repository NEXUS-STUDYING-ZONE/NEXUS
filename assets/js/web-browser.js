(function () {
  'use strict';

  var ID = 'webbrowser';
  var ON_KEY = 'nx.web.on';
  var LINKS_KEY = 'nx.web.links';
  var CLICKS = 5;
  var GAP = 900;
  var DEFAULT_LINKS = [];
  var root = document.documentElement;
  var ui = null;
  var active = '';
  var count = 0;
  var tGap = 0;

  var T = {
    en: {
      nav: 'Browser',
      eyebrow: 'YOUR PERSONAL WORKSPACE',
      title: 'Web Browser',
      sub: 'Open your favorite sites without leaving NEXUS.',
      ph: 'Search or type a web address',
      go: 'Open',
      save: 'Save this link',
      ext: 'Open in a new tab',
      reload: 'Reload',
      clear: 'Clear',
      saved: 'Saved links',
      empty: 'Pick a saved link or type an address to start browsing.',
      none: 'Your saved links will appear here',
      hint: 'Some sites do not allow being opened inside other pages. Use the arrow button to open them in a new tab.',
      name: 'Name for this link',
      del: 'Remove this link?',
      idle: 'Ready',
      load: 'Loading',
      done: 'Loaded'
    },
    ar: {
      nav: 'المتصفح',
      eyebrow: 'مساحتك الشخصية',
      title: 'المتصفح',
      sub: 'افتح مواقعك المفضلة دون مغادرة NEXUS.',
      ph: 'ابحث أو اكتب عنوان موقع',
      go: 'فتح',
      save: 'حفظ هذا الرابط',
      ext: 'فتح في تبويب جديد',
      reload: 'إعادة تحميل',
      clear: 'مسح',
      saved: 'الروابط المحفوظة',
      empty: 'اختر رابطاً محفوظاً أو اكتب عنواناً لبدء التصفح.',
      none: 'ستظهر روابطك المحفوظة هنا',
      hint: 'بعض المواقع لا تسمح بفتحها داخل صفحات أخرى. استخدم زر السهم لفتحها في تبويب جديد.',
      name: 'اسم هذا الرابط',
      del: 'حذف هذا الرابط؟',
      idle: 'جاهز',
      load: 'جارٍ التحميل',
      done: 'تم التحميل'
    }
  };

  var CSS = [
    'html:not(.nx-web-on) #nav a[data-v="webbrowser"],html:not(.nx-web-on) #v-webbrowser{display:none!important}',
    '#v-webbrowser [hidden]{display:none!important}',
    '#v-webbrowser svg.wb-i{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;flex:none}',
    '#v-webbrowser .wb-card{display:flex;flex-direction:column;gap:14px;padding:16px;border-radius:24px}',
    '#v-webbrowser .wb-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0}',
    '#v-webbrowser .wb-addr{flex:1 1 260px;min-width:0;display:flex;align-items:center;gap:10px;height:48px;padding:0 8px 0 16px;border-radius:16px;border:1px solid rgba(52,172,163,.22);background:linear-gradient(160deg,var(--card),var(--bg2));box-shadow:inset 0 1px 2px rgba(20,60,60,.06);color:var(--muted);transition:border-color .2s,box-shadow .2s}',
    '#v-webbrowser .wb-addr:focus-within{border-color:var(--acc);box-shadow:0 0 0 4px rgba(47,166,138,.16)}',
    '#v-webbrowser .wb-in{flex:1;min-width:0;height:100%;border:0;background:transparent;color:var(--text);font:inherit;font-size:14.5px;font-weight:600;outline:none;direction:ltr;text-align:left}',
    '#v-webbrowser .wb-in::placeholder{color:var(--muted);font-weight:500}',
    '#v-webbrowser .wb-clear{flex:none;width:30px;height:30px;border:0;border-radius:50%;background:var(--act);color:var(--muted);font-size:18px;line-height:1;display:grid;place-items:center;cursor:pointer;padding:0}',
    '#v-webbrowser .wb-clear:hover{color:var(--text)}',
    '#v-webbrowser .wb-ib{flex:none;position:relative;width:46px;height:46px;padding:0;border-radius:16px;border:1px solid rgba(52,172,163,.22);background:linear-gradient(160deg,var(--card),var(--bg2));color:var(--text);box-shadow:0 6px 16px rgba(39,126,143,.14),inset 0 1px 0 rgba(255,255,255,.35);display:grid;place-items:center;cursor:pointer;transition:transform .2s,box-shadow .2s,border-color .2s}',
    '#v-webbrowser .wb-ib:hover{transform:translateY(-2px);box-shadow:0 12px 26px rgba(39,126,143,.22),inset 0 1px 0 rgba(255,255,255,.35);border-color:rgba(52,172,163,.45)}',
    '#v-webbrowser .wb-ib:active{transform:scale(.92)}',
    '#v-webbrowser .wb-go{flex:none;display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 20px;border:0;border-radius:16px;background:linear-gradient(135deg,#3cc3a2,#208a74);color:#fff;font:inherit;font-weight:800;font-size:14px;cursor:pointer;box-shadow:0 10px 24px rgba(32,138,116,.35),inset 0 1px 0 rgba(255,255,255,.25);transition:transform .2s,box-shadow .2s}',
    '#v-webbrowser .wb-go:hover{transform:translateY(-2px);box-shadow:0 14px 30px rgba(32,138,116,.42),inset 0 1px 0 rgba(255,255,255,.25)}',
    '#v-webbrowser .wb-go:active{transform:scale(.95)}',
    '#v-webbrowser .wb-sep{flex:none;width:1px;height:28px;background:var(--line)}',
    '#v-webbrowser .wb-lab{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}',
    '#v-webbrowser .wb-links{display:flex;gap:10px;flex-wrap:wrap}',
    '#v-webbrowser .wb-chip{position:relative;display:inline-flex;align-items:center;gap:10px;height:44px;padding:0 14px 0 6px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--text);font:inherit;font-weight:700;font-size:13.5px;cursor:pointer;box-shadow:0 4px 12px rgba(39,126,143,.08);transition:transform .2s,box-shadow .2s,border-color .2s}',
    '#v-webbrowser .wb-chip:hover{transform:translateY(-2px);border-color:rgba(52,172,163,.45);box-shadow:0 10px 22px rgba(39,126,143,.16)}',
    '#v-webbrowser .wb-chip.on{color:#fff;border-color:transparent;background:linear-gradient(135deg,#3cc3a2,#208a74);box-shadow:0 10px 24px rgba(32,138,116,.35)}',
    '#v-webbrowser .wb-dot{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;color:#fff;font-weight:800;font-size:14px;text-transform:uppercase}',
    '#v-webbrowser .wb-chip.on .wb-dot{background:rgba(255,255,255,.25)!important}',
    '#v-webbrowser .wb-x{flex:none;margin-inline-start:2px;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:15px;line-height:1;opacity:.55}',
    '#v-webbrowser .wb-x:hover{opacity:1;background:rgba(229,72,77,.18);color:#e5484d}',
    '#v-webbrowser .wb-chip.on .wb-x:hover{color:#fff}',
    '#v-webbrowser .wb-none{color:var(--muted);font-size:13.5px;font-weight:600;padding:6px 2px}',
    '#v-webbrowser .wb-win{border-radius:24px;overflow:hidden;border:1px solid var(--line);background:var(--card);box-shadow:var(--sh)}',
    '#v-webbrowser .wb-head{position:relative;display:flex;align-items:center;gap:12px;height:44px;padding:0 16px;border-bottom:1px solid var(--line);background:linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,.1))}',
    ':root[data-theme="dark"] #v-webbrowser .wb-head{background:rgba(255,255,255,.03)}',
    '#v-webbrowser .wb-dots{display:flex;gap:6px;flex:none}',
    '#v-webbrowser .wb-dots i{width:10px;height:10px;border-radius:50%;background:#ff6b6b}',
    '#v-webbrowser .wb-dots i:nth-child(2){background:#ffc14d}',
    '#v-webbrowser .wb-dots i:nth-child(3){background:#3fb68f}',
    '#v-webbrowser .wb-host{flex:1;min-width:0;text-align:center;font-size:13px;font-weight:700;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;direction:ltr}',
    '#v-webbrowser .wb-state{flex:none;display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--muted)}',
    '#v-webbrowser .wb-state::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--muted);opacity:.5}',
    '#v-webbrowser .wb-win.is-load .wb-state::before{background:#ffc14d;opacity:1;animation:wbPulse 1s ease-in-out infinite}',
    '#v-webbrowser .wb-win.is-ready .wb-state::before{background:#3fb68f;opacity:1}',
    '#v-webbrowser .wb-prog{position:absolute;left:0;bottom:-1px;height:2px;width:0;background:linear-gradient(90deg,#3cc3a2,#7fd6ff);transition:width .3s}',
    '#v-webbrowser .wb-win.is-load .wb-prog{width:70%;transition:width 6s cubic-bezier(.1,.8,.3,1)}',
    '#v-webbrowser .wb-win.is-ready .wb-prog{width:100%;opacity:0;transition:width .2s,opacity .6s .2s}',
    '#v-webbrowser .wb-body{position:relative;height:clamp(480px,70vh,880px)}',
    '#v-webbrowser .wb-body iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#fff}',
    '#v-webbrowser .wb-empty{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;text-align:center;color:var(--muted);font-weight:600;background:radial-gradient(60% 50% at 50% 38%,rgba(60,195,162,.14),transparent 70%)}',
    '#v-webbrowser .wb-orb{width:92px;height:92px;border-radius:30px;display:grid;place-items:center;color:#16a99e;background:rgba(255,255,255,.5);border:1px solid rgba(52,172,163,.25);box-shadow:0 14px 30px rgba(27,150,149,.14)}',
    ':root[data-theme="dark"] #v-webbrowser .wb-orb{background:rgba(255,255,255,.05);color:#5fe0c8}',
    '#v-webbrowser .wb-orb svg{width:46px;height:46px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}',
    '#v-webbrowser .wb-hint{display:flex;align-items:flex-start;gap:8px;margin:0;color:var(--muted);font-size:12.5px;line-height:1.6}',
    '#v-webbrowser .wb-hint svg{width:16px;height:16px;margin-top:2px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}',
    '@keyframes wbPulse{0%,100%{opacity:1}50%{opacity:.35}}',
    '@media(max-width:560px){#v-webbrowser .wb-card{padding:12px;border-radius:20px}#v-webbrowser .wb-go span{display:none}#v-webbrowser .wb-go{padding:0 14px}#v-webbrowser .wb-sep{display:none}#v-webbrowser .wb-ib{width:42px;height:42px;border-radius:14px}#v-webbrowser .wb-go{height:42px}}'
  ].join('\n');

  var P = {
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    reload: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    go: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    save: '<path d="M6 4h12v17l-6-4-6 4z"/><path d="M12 8v5M9.5 10.5h5"/>',
    ext: '<path d="M7 17L17 7M8 7h9v9"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6h.01"/>'
  };

  function svg(name, cls) {
    return '<svg class="' + (cls || 'wb-i') + '" viewBox="0 0 24 24" aria-hidden="true">' + P[name] + '</svg>';
  }

  function lang() {
    return root.lang === 'ar' ? 'ar' : 'en';
  }

  function tx(k) {
    return T[lang()][k];
  }

  function readOn() {
    try {
      return localStorage.getItem(ON_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function writeOn(on) {
    try {
      localStorage.setItem(ON_KEY, on ? '1' : '0');
    } catch (e) {}
  }

  function readLinks() {
    var list = [];
    try {
      list = JSON.parse(localStorage.getItem(LINKS_KEY) || '[]');
    } catch (e) {}
    if (!Array.isArray(list)) return [];
    return list.filter(function (l) {
      return l && typeof l.n === 'string' && typeof l.u === 'string';
    });
  }

  function writeLinks(list) {
    try {
      localStorage.setItem(LINKS_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function allLinks() {
    var mine = readLinks();
    var base = DEFAULT_LINKS.filter(function (d) {
      return !mine.some(function (m) {
        return m.u === d.u;
      });
    }).map(function (d) {
      return { n: d.n, u: d.u, fixed: true };
    });
    return base.concat(mine);
  }

  function normalize(v) {
    v = String(v || '').trim();
    if (!v) return '';
    if (/^https?:\/\//i.test(v)) return v;
    if (/^[a-z][a-z0-9+.\-]*:/i.test(v) && !/^[^\s\/]+:\d+(\/|$)/.test(v)) return '';
    return 'https://' + v;
  }

  function hostOf(u) {
    try {
      return new URL(u).hostname.replace(/^www\./, '');
    } catch (e) {
      return u;
    }
  }

  function hue(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360;
    return h;
  }

  function setState(s) {
    var w = ui.win;
    w.classList.toggle('is-load', s === 'load');
    w.classList.toggle('is-ready', s === 'done');
    ui.state.textContent = tx(s === 'load' ? 'load' : s === 'done' ? 'done' : 'idle');
    ui.stateKey = s;
  }

  function applyText() {
    if (!ui) return;
    var nodes = ui.view.querySelectorAll('[data-wb]');
    for (var i = 0; i < nodes.length; i++) nodes[i].textContent = tx(nodes[i].dataset.wb);
    ui.navLabel.textContent = tx('nav');
    ui.input.placeholder = tx('ph');
    var tips = ui.view.querySelectorAll('[data-wb-tip]');
    for (var j = 0; j < tips.length; j++) {
      var s = tx(tips[j].dataset.wbTip);
      tips[j].title = s;
      tips[j].setAttribute('aria-label', s);
    }
    setState(ui.stateKey || 'idle');
    renderLinks();
  }

  function renderLinks() {
    if (!ui) return;
    var box = ui.links;
    box.textContent = '';
    var list = allLinks();
    ui.labRow.hidden = !list.length;
    if (!list.length) {
      var none = document.createElement('span');
      none.className = 'wb-none';
      none.textContent = tx('none');
      box.appendChild(none);
      return;
    }
    list.forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'wb-chip' + (l.u === active ? ' on' : '');
      var dot = document.createElement('span');
      dot.className = 'wb-dot';
      dot.style.background = 'linear-gradient(135deg,hsl(' + hue(l.n) + ',62%,58%),hsl(' + ((hue(l.n) + 40) % 360) + ',62%,42%))';
      dot.textContent = (l.n.trim().charAt(0) || '•');
      b.appendChild(dot);
      var label = document.createElement('span');
      label.textContent = l.n;
      b.appendChild(label);
      if (!l.fixed) {
        var x = document.createElement('i');
        x.className = 'wb-x';
        x.textContent = '×';
        x.addEventListener('click', function (e) {
          e.stopPropagation();
          if (!confirm(tx('del'))) return;
          writeLinks(readLinks().filter(function (m) {
            return m.u !== l.u;
          }));
          renderLinks();
        });
        b.appendChild(x);
      }
      b.addEventListener('click', function () {
        openUrl(l.u);
      });
      box.appendChild(b);
    });
  }

  function openUrl(raw) {
    var u = normalize(raw);
    if (!u) {
      ui.input.focus();
      return;
    }
    active = u;
    ui.input.value = u;
    ui.clear.hidden = false;
    ui.empty.hidden = true;
    ui.frame.hidden = false;
    ui.host.textContent = hostOf(u);
    setState('load');
    ui.frame.src = u;
    renderLinks();
  }

  function saveCurrent() {
    var u = normalize(ui.input.value);
    if (!u) {
      ui.input.focus();
      return;
    }
    var name = prompt(tx('name'), hostOf(u));
    if (name === null) return;
    name = name.trim() || hostOf(u);
    var list = readLinks().filter(function (m) {
      return m.u !== u;
    });
    list.push({ n: name.slice(0, 40), u: u });
    writeLinks(list);
    active = u;
    renderLinks();
  }

  function resetFrame() {
    ui.frame.hidden = true;
    ui.frame.src = 'about:blank';
    ui.empty.hidden = false;
    ui.input.value = '';
    ui.clear.hidden = true;
    ui.host.textContent = '';
    active = '';
    setState('idle');
  }

  function build() {
    var nav = document.getElementById('nav');
    var main = document.querySelector('.main');
    if (!nav || !main || document.getElementById('v-' + ID)) return;

    var style = document.createElement('style');
    style.id = 'nx-web-css';
    style.textContent = CSS;
    document.head.appendChild(style);

    var link = document.createElement('a');
    link.href = '#/' + ID;
    link.dataset.v = ID;
    link.innerHTML = '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + P.globe + '</svg><span></span>';
    var about = nav.querySelector('a[data-v="about"]');
    nav.insertBefore(link, about || null);

    var view = document.createElement('section');
    view.className = 'view';
    view.id = 'v-' + ID;
    view.innerHTML =
      '<div class="section-banner tasks-banner">' +
        '<div class="banner-orbit" aria-hidden="true"></div>' +
        '<div class="banner-copy"><span class="eyebrow" data-wb="eyebrow"></span><h1 class="pg" data-wb="title"></h1><p data-wb="sub"></p></div>' +
        '<div class="banner-mark" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="39"/><path d="M13 50h74M50 13c15 15 15 59 0 74M50 13c-15 15-15 59 0 74"/></svg></div>' +
      '</div>' +
      '<div class="card wb-card">' +
        '<form class="wb-bar" autocomplete="off">' +
          '<button type="button" class="wb-ib" data-a="reload" data-wb-tip="reload">' + svg('reload') + '</button>' +
          '<label class="wb-addr">' + svg('globe') +
            '<input class="wb-in" type="text" inputmode="url" spellcheck="false" autocapitalize="off" autocorrect="off">' +
            '<button type="button" class="wb-clear" data-a="clear" data-wb-tip="clear" hidden>×</button>' +
          '</label>' +
          '<button class="wb-go" type="submit">' + svg('go') + '<span data-wb="go"></span></button>' +
          '<span class="wb-sep" aria-hidden="true"></span>' +
          '<button type="button" class="wb-ib" data-a="save" data-wb-tip="save">' + svg('save') + '</button>' +
          '<button type="button" class="wb-ib" data-a="ext" data-wb-tip="ext">' + svg('ext') + '</button>' +
        '</form>' +
        '<div class="wb-lab"><span data-wb="saved"></span></div>' +
        '<div class="wb-links"></div>' +
      '</div>' +
      '<div class="wb-win">' +
        '<div class="wb-head"><span class="wb-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="wb-host"></span><span class="wb-state"></span><span class="wb-prog"></span></div>' +
        '<div class="wb-body">' +
          '<div class="wb-empty"><div class="wb-orb"><svg viewBox="0 0 24 24" aria-hidden="true">' + P.globe + '</svg></div><div data-wb="empty"></div></div>' +
          '<iframe hidden title="Browser" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads allow-presentation" allow="fullscreen; clipboard-write; autoplay; encrypted-media; picture-in-picture" referrerpolicy="no-referrer"></iframe>' +
        '</div>' +
      '</div>' +
      '<p class="wb-hint">' + svg('info', '') + '<span data-wb="hint"></span></p>';

    var chat = document.getElementById('v-chat');
    if (chat && chat.parentNode === main) main.insertBefore(view, chat.nextSibling);
    else main.appendChild(view);

    ui = {
      view: view,
      navLabel: link.querySelector('span'),
      input: view.querySelector('.wb-in'),
      clear: view.querySelector('.wb-clear'),
      links: view.querySelector('.wb-links'),
      labRow: view.querySelector('.wb-lab'),
      win: view.querySelector('.wb-win'),
      host: view.querySelector('.wb-host'),
      state: view.querySelector('.wb-state'),
      frame: view.querySelector('iframe'),
      empty: view.querySelector('.wb-empty'),
      stateKey: 'idle'
    };

    ui.input.addEventListener('input', function () {
      ui.clear.hidden = !ui.input.value;
    });

    ui.frame.addEventListener('load', function () {
      if (ui.frame.hidden || ui.frame.src === 'about:blank') return;
      setState('done');
    });

    view.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      openUrl(ui.input.value);
    });

    view.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]');
      if (!b) return;
      var a = b.dataset.a;
      if (a === 'reload' && !ui.frame.hidden && ui.frame.src) {
        setState('load');
        ui.frame.src = ui.frame.src;
      }
      if (a === 'save') saveCurrent();
      if (a === 'clear') {
        ui.input.value = '';
        ui.clear.hidden = true;
        ui.input.focus();
      }
      if (a === 'ext') {
        var u = normalize(ui.input.value);
        if (u) window.open(u, '_blank', 'noopener');
      }
    });

    applyText();
  }

  function flash(el) {
    if (!el) return;
    el.classList.remove('nx-flash');
    void el.offsetWidth;
    el.classList.add('nx-flash');
    setTimeout(function () {
      el.classList.remove('nx-flash');
    }, 1400);
  }

  function setOn(on) {
    writeOn(on);
    root.classList.toggle('nx-web-on', on);
    if (!on) {
      if (ui) {
        resetFrame();
        renderLinks();
      }
      if (location.hash.indexOf('#/' + ID) === 0) location.hash = '#/home';
    }
    try {
      if (navigator.vibrate) navigator.vibrate(25);
    } catch (e) {}
  }

  function guard() {
    if (!root.classList.contains('nx-web-on') && location.hash.indexOf('#/' + ID) === 0) location.replace('#/home');
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var box = t.closest('.hm-st.s2');
    if (!box) return;
    count++;
    clearTimeout(tGap);
    tGap = setTimeout(function () {
      var hit = count === CLICKS;
      count = 0;
      if (!hit) return;
      setOn(!root.classList.contains('nx-web-on'));
      flash(box);
    }, GAP);
  }, true);

  addEventListener('hashchange', guard);
  addEventListener('nexa:lang', applyText);
  new MutationObserver(applyText).observe(root, { attributes: true, attributeFilter: ['lang'] });

  root.classList.toggle('nx-web-on', readOn());
  build();
  guard();
  if (root.classList.contains('nx-web-on') && location.hash.indexOf('#/' + ID) === 0) {
    dispatchEvent(new Event('hashchange'));
  }
})();
