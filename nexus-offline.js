if (typeof window === 'undefined') {
  const CACHE = 'nexus-app-v1';
  const origin = self.location.origin;
  const SKIP = /\/assets\/audio\//;
  const ASSET_LITERAL = /assets\/[A-Za-z0-9_.\/-]+\.(?:js|css|webp|png|svg|jpe?g|ico|woff2?|ttf|mp3|ogg|wav)/g;

  const hasAppFlag = u => {
    try { return new URL(u).searchParams.has('app'); } catch (e) { return false; }
  };
  const isAppRequest = req => req.mode === 'navigate'
    ? hasAppFlag(req.url)
    : !!req.referrer && hasAppFlag(req.referrer);

  const cacheOpen = () => caches.open(CACHE);
  const indexUrl = () => new URL('index.html', self.registration.scope).href;

  async function navigate(req) {
    const cache = await cacheOpen();
    const hit = await cache.match(indexUrl());
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok) cache.put(indexUrl(), res.clone());
    return res;
  }

  async function asset(req) {
    const cache = await cacheOpen();
    const hit = await cache.match(req.url);
    if (hit) return hit;
    try {
      const res = await fetch(req.url);
      if (res.ok && res.status === 200) cache.put(req.url, res.clone());
      return res;
    } catch (e) {
      const loose = await cache.match(req.url, { ignoreSearch: true });
      if (loose) return loose;
      throw e;
    }
  }

  const absUrl = (v, base) => {
    if (!v || v.startsWith('#')) return null;
    try {
      const u = new URL(v, base);
      if (u.origin !== origin) return null;
      u.hash = '';
      return u.href;
    } catch (e) { return null; }
  };

  const htmlRefs = (html, base) => {
    const out = [];
    const re = /(?:src|href)="([^"]+)"/g;
    let m;
    while ((m = re.exec(html))) {
      const u = absUrl(m[1], base);
      if (u) out.push(u);
    }
    return out;
  };

  const cssRefs = (text, base) => {
    const out = [];
    const re = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
    let m;
    while ((m = re.exec(text))) {
      const u = absUrl(m[2].trim(), base);
      if (u) out.push(u);
    }
    return out;
  };

  const jsRefs = (text, base) => {
    const out = [];
    const found = text.match(ASSET_LITERAL) || [];
    for (const v of found) {
      const u = absUrl(v, base);
      if (u) out.push(u);
    }
    return out;
  };

  const manifestRefs = (text, base) => {
    const out = [];
    try {
      for (const icon of JSON.parse(text).icons || []) {
        const u = absUrl(icon.src, base);
        if (u) out.push(u);
      }
    } catch (e) {}
    return out;
  };

  async function syncShell(force, progress) {
    const cache = await cacheOpen();
    const idx = indexUrl();
    const cachedIdx = force ? null : await cache.match(idx);
    let html;
    if (cachedIdx) {
      html = await cachedIdx.text();
    } else {
      const r = await fetch(idx, { cache: 'no-store' });
      if (!r.ok) throw new Error('index');
      html = await r.text();
    }

    const writes = [{ url: idx, body: html, type: 'text/html', write: !cachedIdx }];
    const scope = self.registration.scope;
    const skip = u => !force && SKIP.test(u);
    const queue = htmlRefs(html, idx).filter(u => !skip(u));
    const seen = new Set(queue);

    for (let i = 0; i < queue.length; i++) {
      if (progress) progress(i, queue.length);
      const url = queue[i];
      if (skip(url)) continue;
      const hit = force ? null : await cache.match(url);
      let body, type, write;
      if (hit) {
        body = await hit.blob();
        type = hit.headers.get('content-type') || '';
        write = false;
      } else {
        const r = await fetch(url, { cache: 'no-store' });
        if (!r.ok) continue;
        body = await r.blob();
        type = r.headers.get('content-type') || '';
        write = true;
      }
      writes.push({ url, body, type, write });

      let found = [];
      if (/\.css(\?|$)/.test(url)) found = cssRefs(await body.text(), url);
      else if (/\.webmanifest(\?|$)/.test(url)) found = manifestRefs(await body.text(), url);
      else if (/\.js(\?|$)/.test(url)) found = jsRefs(await body.text(), scope);
      for (const c of found) {
        if (!seen.has(c) && !skip(c)) {
          seen.add(c);
          queue.push(c);
        }
      }
    }

    if (progress) progress(queue.length, queue.length);
    for (const w of writes) {
      if (w.write) await cache.put(w.url, new Response(w.body, { headers: { 'Content-Type': w.type } }));
    }
  }

  self.addEventListener('install', () => self.skipWaiting());
  self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));

  self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method !== 'GET') return;
    if (new URL(req.url).origin !== origin) return;
    if (!isAppRequest(req)) return;
    event.respondWith(req.mode === 'navigate' ? navigate(req) : asset(req));
  });

  self.addEventListener('message', event => {
    const type = event.data && event.data.type;
    const reply = ok => event.source && event.source.postMessage({ type: 'REFRESH_DONE', ok });
    if (type === 'PRECACHE') {
      event.waitUntil(syncShell(false).catch(() => {}));
    } else if (type === 'REFRESH') {
      const src = event.source;
      const prog = (done, total) => src && src.postMessage({ type: 'REFRESH_PROGRESS', done, total });
      event.waitUntil(syncShell(true, prog).then(() => reply(true), () => reply(false)));
    }
  });
} else {
  (() => {
    const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    const params = new URLSearchParams(location.search);
    const applyParams = p => {
      const u = new URL(location.href);
      u.search = p.toString();
      location.replace(u.href);
    };

    if (!standalone()) {
      if (params.has('app')) {
        params.delete('app');
        applyParams(params);
      }
      return;
    }
    if (!params.has('app')) {
      params.set('app', '1');
      applyParams(params);
      return;
    }

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready
        .then(reg => reg.active && reg.active.postMessage({ type: 'PRECACHE' }))
        .catch(() => {});
    }

    const TEXT = {
      ar: {
        title: 'العمل بدون إنترنت',
        desc: 'تحديث النسخة المحفوظة من التطبيق على هذا الجهاز',
        label: 'آخر نسخة من الموقع',
        btn: 'جلب آخر نسخة',
        busy: 'جاري التحديث…',
        reload: 'إعادة تحميل الصفحة',
        ok: 'اكتمل التحديث. اضغط إعادة تحميل الصفحة لتطبيقه',
        fail: 'تعذّر التحديث، تأكد من الاتصال وحاول مجدداً',
        stuck: 'التطبيق لم يستجب للتحديث. أغلقه تماماً ثم أعد فتحه وحاول مجدداً'
      },
      en: {
        title: 'Offline use',
        desc: 'Update the copy of the app saved on this device',
        label: 'Latest version of the site',
        btn: 'Fetch latest version',
        busy: 'Updating…',
        reload: 'Reload page',
        ok: 'Update complete. Press Reload to apply it.',
        fail: 'Update failed. Check your connection and try again.',
        stuck: 'The app did not respond. Fully close it, reopen it and try again.'
      }
    };

    const build = () => {
      const body = document.querySelector('#v-settings .set-body');
      if (!body || document.getElementById('nxOffline')) return;

      const card = document.createElement('div');
      card.className = 'set-sec set-c6';
      card.id = 'nxOffline';
      card.innerHTML =
        '<div class="set-hd"><span class="set-ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/></svg></span>' +
        '<div><h3 id="nxOfflineT"></h3><p id="nxOfflineD"></p></div></div>' +
        '<div class="fld"><span id="nxOfflineL"></span><button type="button" class="btn ghost" id="nxOfflineB"></button></div>' +
        '<div id="nxOfflineW" hidden style="margin:10px 0"><progress id="nxOfflineP" max="1" value="0" style="width:100%"></progress><span id="nxOfflinePct" style="font-size:.85em"></span></div>' +
        '<p id="nxOfflineM" aria-live="polite"></p>';
      // before the Reset section, which stays last
      body.insertBefore(card, document.getElementById('set-reset'));

      const $ = id => card.querySelector('#' + id);
      const btn = $('nxOfflineB');
      const msg = $('nxOfflineM');
      const wrap = $('nxOfflineW');
      const bar = $('nxOfflineP');
      const pct = $('nxOfflinePct');
      let texts = TEXT.en;

      const idleLabel = () => btn.dataset.mode === 'reload' ? texts.reload : texts.btn;

      const paint = () => {
        texts = document.documentElement.lang === 'ar' ? TEXT.ar : TEXT.en;
        $('nxOfflineT').textContent = texts.title;
        $('nxOfflineD').textContent = texts.desc;
        $('nxOfflineL').textContent = texts.label;
        if (!btn.disabled) btn.textContent = idleLabel();
      };
      paint();
      addEventListener('nexa:lang', paint);

      let watchdog = null;
      const resetUi = text => {
        clearTimeout(watchdog);
        wrap.hidden = true;
        btn.disabled = false;
        btn.dataset.mode = '';
        btn.textContent = texts.btn;
        if (text) msg.textContent = text;
      };
      const armWatchdog = () => {
        clearTimeout(watchdog);
        watchdog = setTimeout(() => resetUi(texts.stuck), 20000);
      };

      const showProgress = (done, total) => {
        const max = total || 1;
        wrap.hidden = false;
        bar.max = max;
        bar.value = Math.min(done, max);
        pct.textContent = Math.round(Math.min(done, max) / max * 100) + '%';
      };

      btn.addEventListener('click', async () => {
        if (btn.dataset.mode === 'reload') {
          location.reload();
          return;
        }
        btn.disabled = true;
        btn.textContent = texts.busy;
        msg.textContent = '';
        showProgress(0, 1);
        armWatchdog();
        try {
          const reg = await navigator.serviceWorker.ready;
          if (!reg.active) throw new Error('no worker');
          reg.active.postMessage({ type: 'REFRESH' });
        } catch (e) {
          resetUi(texts.fail);
        }
      });

      navigator.serviceWorker.addEventListener('message', event => {
        const data = event.data || {};
        if (data.type === 'REFRESH_PROGRESS') {
          armWatchdog();
          showProgress(data.done, data.total);
          return;
        }
        if (data.type !== 'REFRESH_DONE') return;
        clearTimeout(watchdog);
        if (data.ok) {
          showProgress(1, 1);
          msg.textContent = texts.ok;
          btn.dataset.mode = 'reload';
          btn.disabled = false;
          btn.textContent = texts.reload;
        } else {
          resetUi(texts.fail);
        }
      });
    };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
    else build();
  })();
}
