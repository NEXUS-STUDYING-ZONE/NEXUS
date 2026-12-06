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
      title: 'Browser',
      sub: 'Open your saved sites right here and keep your timer on top.',
      ph: 'Type a link or a website…',
      go: 'Open',
      save: 'Save link',
      ext: 'Open in a new tab',
      reload: 'Reload',
      empty: 'Pick a saved link or type an address to start.',
      none: 'No saved links yet',
      hint: 'Some sites do not allow being opened inside other pages. Use the arrow button to open them in a new tab.',
      name: 'Name for this link',
      del: 'Remove this link?'
    },
    ar: {
      nav: 'المتصفح',
      eyebrow: 'مساحتك الشخصية',
      title: 'المتصفح',
      sub: 'افتح مواقعك المحفوظة هنا وأكمل مذاكرتك والتايمر ظاهر فوقها.',
      ph: 'اكتب رابطاً أو عنوان موقع…',
      go: 'فتح',
      save: 'حفظ الرابط',
      ext: 'فتح في تبويب جديد',
      reload: 'إعادة تحميل',
      empty: 'اختر رابطاً محفوظاً أو اكتب عنواناً للبدء.',
      none: 'لا توجد روابط محفوظة بعد',
      hint: 'بعض المواقع لا تسمح بفتحها داخل صفحات أخرى. استخدم زر السهم لفتحها في تبويب جديد.',
      name: 'اسم هذا الرابط',
      del: 'حذف هذا الرابط؟'
    }
  };

  var CSS = [
    'html:not(.nx-web-on) #nav a[data-v="webbrowser"],html:not(.nx-web-on) #v-webbrowser{display:none!important}',
    '#v-webbrowser [hidden]{display:none!important}',
    '#v-webbrowser .wb-card{display:flex;flex-direction:column;gap:12px;padding:14px}',
    '#v-webbrowser .wb-bar{display:flex;gap:8px;align-items:center;margin:0}',
    '#v-webbrowser .wb-in{flex:1;min-width:0;height:44px;padding:0 14px;border-radius:14px;border:1px solid var(--line);background:var(--bg2);color:var(--text);font:inherit;outline:none;direction:ltr;text-align:left}',
    '#v-webbrowser .wb-in:focus{border-color:var(--acc)}',
    '#v-webbrowser .wb-go{flex:none;height:44px;padding:0 18px;border-radius:14px}',
    '#v-webbrowser .wb-ib{flex:none;width:44px;height:44px;padding:0;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--text);display:grid;place-items:center;cursor:pointer}',
    '#v-webbrowser .wb-ib:hover{background:var(--act)}',
    '#v-webbrowser .wb-ib svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}',
    '#v-webbrowser .wb-links{display:flex;gap:8px;flex-wrap:wrap}',
    '#v-webbrowser .wb-chip{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--text);font:inherit;font-weight:700;font-size:13px;cursor:pointer}',
    '#v-webbrowser .wb-chip.on{color:#fff;border-color:transparent;background:linear-gradient(135deg,#3cc3a2,#208a74)}',
    '#v-webbrowser .wb-chip i{font-style:normal;opacity:.6;font-size:15px;line-height:1}',
    '#v-webbrowser .wb-chip i:hover{opacity:1}',
    '#v-webbrowser .wb-none{color:var(--muted);font-size:13px}',
    '#v-webbrowser .wb-frame{position:relative;padding:0;overflow:hidden;height:clamp(480px,72vh,900px)}',
    '#v-webbrowser .wb-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#fff}',
    '#v-webbrowser .wb-empty{position:absolute;inset:0;display:grid;place-items:center;padding:24px;text-align:center;color:var(--muted);font-weight:600}',
    '#v-webbrowser .wb-hint{margin:0;color:var(--muted);font-size:12.5px}'
  ].join('\n');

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

  function icon(path) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + path + '</svg>';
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
    renderLinks();
  }

  function renderLinks() {
    if (!ui) return;
    var box = ui.links;
    box.textContent = '';
    var list = allLinks();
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
      var label = document.createElement('span');
      label.textContent = l.n;
      b.appendChild(label);
      if (!l.fixed) {
        var x = document.createElement('i');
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
    ui.empty.hidden = true;
    ui.frame.hidden = false;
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
    link.innerHTML = '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg><span></span>';
    var about = nav.querySelector('a[data-v="about"]');
    nav.insertBefore(link, about || null);

    var view = document.createElement('section');
    view.className = 'view';
    view.id = 'v-' + ID;
    view.innerHTML =
      '<div class="section-banner tasks-banner">' +
        '<div class="banner-orbit" aria-hidden="true"></div>' +
        '<div class="banner-copy"><span class="eyebrow" data-wb="eyebrow"></span><h1 class="pg" data-wb="title"></h1><p data-wb="sub"></p></div>' +
      '</div>' +
      '<div class="card wb-card">' +
        '<form class="wb-bar" autocomplete="off">' +
          '<button type="button" class="wb-ib" data-a="reload" data-wb-tip="reload">' + icon('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>') + '</button>' +
          '<input class="wb-in" type="text" inputmode="url" spellcheck="false" autocapitalize="off" autocorrect="off">' +
          '<button class="btn wb-go" type="submit"><span data-wb="go"></span></button>' +
          '<button type="button" class="wb-ib" data-a="save" data-wb-tip="save">' + icon('<path d="M12 5v14M5 12h14"/>') + '</button>' +
          '<button type="button" class="wb-ib" data-a="ext" data-wb-tip="ext">' + icon('<path d="M7 17L17 7M8 7h9v9"/>') + '</button>' +
        '</form>' +
        '<div class="wb-links"></div>' +
      '</div>' +
      '<div class="card wb-frame">' +
        '<div class="wb-empty" data-wb="empty"></div>' +
        '<iframe hidden title="Browser" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads allow-presentation" allow="fullscreen; clipboard-write; autoplay; encrypted-media; picture-in-picture" referrerpolicy="no-referrer"></iframe>' +
      '</div>' +
      '<p class="wb-hint" data-wb="hint"></p>';

    var chat = document.getElementById('v-chat');
    if (chat && chat.parentNode === main) main.insertBefore(view, chat.nextSibling);
    else main.appendChild(view);

    ui = {
      view: view,
      navLabel: link.querySelector('span'),
      input: view.querySelector('.wb-in'),
      links: view.querySelector('.wb-links'),
      frame: view.querySelector('iframe'),
      empty: view.querySelector('.wb-empty')
    };

    view.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      openUrl(ui.input.value);
    });

    view.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]');
      if (!b) return;
      var a = b.dataset.a;
      if (a === 'reload' && !ui.frame.hidden && ui.frame.src) ui.frame.src = ui.frame.src;
      if (a === 'save') saveCurrent();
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
        ui.frame.hidden = true;
        ui.frame.src = 'about:blank';
        ui.empty.hidden = false;
        ui.input.value = '';
      }
      active = '';
      renderLinks();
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
