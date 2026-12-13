/* NEXUS — shared focus timer room.
   Host owns the state and broadcasts it over a Supabase Realtime channel (nx-timer-<3 digits>).
   Guests mirror it. A guest's attempt to change anything becomes a request the host approves. */
(function () {
  'use strict';

  var BUCKET = 'timer-share';
  var MAXP = 12;
  var MAX_AUDIO = 25 * 1024 * 1024;
  var HEARTBEAT = 10000;
  var HOST_GRACE = 15000;
  var REQ_TTL = 30000;
  var AUDIO_EXT = { 'audio/mpeg': 'mp3', 'audio/mp3': 'mp3', 'audio/mp4': 'm4a', 'audio/x-m4a': 'm4a', 'audio/aac': 'aac', 'audio/wav': 'wav', 'audio/x-wav': 'wav', 'audio/ogg': 'ogg', 'audio/webm': 'webm', 'audio/flac': 'flac' };
  var SOUNDS = ['off', 'lofi', 'space', 'rain', 'ocean', 'fire'];
  var BGS = ['cine', 'dawn', 'space', 'aurora', 'sunset'];

  var R = null;
  var busy = false;
  var reqSeq = 0;

  function $(s) { return document.querySelector(s); }
  function ar() { return document.documentElement.lang === 'ar'; }
  function T(en, a) { return ar() ? a : en; }
  function toast(m) { if (window.NXTOAST) window.NXTOAST(m); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function rid() { return Math.random().toString(36).slice(2, 8); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sb() { return window.NXAuth && window.NXAuth.sb; }
  function me() {
    var A = window.NXAuth || {};
    var u = A.session && A.session.user;
    var nm = (A.profile && A.profile.name) || ($('#uname') && $('#uname').textContent) || 'Student';
    return { uid: u ? u.id : '', name: String(nm).slice(0, 24) };
  }
  function signedIn() { var A = window.NXAuth; return !!(A && A.sb && A.session && A.session.user); }

  /* ---------- transport ---------- */

  function newChannel(code, key) {
    var ch = sb().channel('nx-timer-' + code, { config: { broadcast: { self: false }, presence: { key: key } } });
    ch.on('broadcast', { event: 'm' }, function (e) { onMsg(ch, e.payload || {}); });
    ch.on('presence', { event: 'sync' }, function () { if (R && R.ch === ch) onPresence(); });
    return ch;
  }
  function subscribe(ch) {
    return new Promise(function (ok, no) {
      var done = false;
      ch.subscribe(function (st) {
        if (done) return;
        if (st === 'SUBSCRIBED') { done = true; ok(); }
        else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT' || st === 'CLOSED') { done = true; no(new Error(st)); }
      });
      setTimeout(function () { if (!done) { done = true; no(new Error('timeout')); } }, 8000);
    });
  }
  function send(p) {
    if (!R) return;
    try { R.ch.send({ type: 'broadcast', event: 'm', payload: p }); } catch (e) {}
  }
  function members(ch) {
    var st = {};
    try { st = ch.presenceState() || {}; } catch (e) {}
    var out = [];
    Object.keys(st).forEach(function (k) {
      var m = (st[k] && st[k][0]) || {};
      out.push({ key: k, role: m.role, name: m.name || '?', t: m.t || 0 });
    });
    return out;
  }
  function hostsOf(ch) { return members(ch).filter(function (m) { return m.role === 'host'; }); }

  /* ---------- create / join / leave ---------- */

  async function create() {
    if (busy || R) return;
    if (!signedIn()) return toast(T('Sign in to start a shared session', 'سجّل الدخول لإنشاء جلسة مشتركة'));
    busy = true; ui();
    var p = me();
    try {
      for (var i = 0; i < 14; i++) {
        var code = String(100 + Math.floor(Math.random() * 900));
        var key = p.uid + '.' + rid();
        var ch = newChannel(code, key);
        try { await subscribe(ch); } catch (e) { sb().removeChannel(ch); throw e; }
        await sleep(650);
        if (hostsOf(ch).length) { sb().removeChannel(ch); continue; }
        var t = Date.now();
        await ch.track({ role: 'host', name: p.name, t: t });
        await sleep(450);
        var hs = hostsOf(ch).sort(function (a, b) { return a.t - b.t || (a.key < b.key ? -1 : 1); });
        if (hs.length > 1 && hs[0].key !== key) { sb().removeChannel(ch); continue; }
        R = { role: 'host', code: code, ch: ch, key: key, uid: p.uid, name: p.name, rev: 0, sig: '', track: null, bgShare: null, paths: [], pend: {}, reqs: [], timers: [], mem: [] };
        R.timers.push(setInterval(function () { broadcastState(true); }, HEARTBEAT));
        broadcastState(true);
        onPresence();
        toast(T('Session ' + code + ' is live', 'الجلسة ' + code + ' جاهزة'));
        busy = false; ui();
        return;
      }
      toast(T('Could not find a free code, try again', 'تعذّر إيجاد رقم متاح، حاول مجدداً'));
    } catch (e) {
      toast(T('Could not start the session. Check your connection.', 'تعذّر إنشاء الجلسة. تحقق من الاتصال.'));
    }
    busy = false; ui();
  }

  async function join(code) {
    if (busy || R) return;
    code = String(code || '').trim();
    if (!/^\d{3}$/.test(code)) return toast(T('Enter the 3-digit session number', 'أدخل رقم الجلسة المكوّن من ثلاثة أرقام'));
    if (!signedIn()) return toast(T('Sign in to join a shared session', 'سجّل الدخول للانضمام إلى جلسة مشتركة'));
    busy = true; ui();
    var p = me();
    var key = p.uid + '.' + rid();
    var ch = newChannel(code, key);
    try {
      await subscribe(ch);
      await ch.track({ role: 'guest', name: p.name, t: Date.now() });
      var found = false;
      for (var i = 0; i < 12 && !found; i++) { await sleep(150); found = hostsOf(ch).length > 0; }
      if (!found) { sb().removeChannel(ch); busy = false; ui(); return toast(T('No session with that number', 'لا توجد جلسة بهذا الرقم')); }
      var all = members(ch).sort(function (a, b) { return a.t - b.t || (a.key < b.key ? -1 : 1); });
      var rank = all.findIndex(function (m) { return m.key === key; });
      if (rank >= MAXP) { sb().removeChannel(ch); busy = false; ui(); return toast(T('This session is full', 'الجلسة ممتلئة')); }
    } catch (e) {
      try { sb().removeChannel(ch); } catch (x) {}
      busy = false; ui();
      return toast(T('Could not join. Check your connection.', 'تعذّر الانضمام. تحقق من الاتصال.'));
    }
    var snap = window.NXFocus.snap();
    window.NXFocus.enter(snap);
    R = { role: 'guest', code: code, ch: ch, key: key, uid: p.uid, name: p.name, rev: -1, snap: snap, off: 0, best: 1e9, got: false, pend: {}, curBgu: null, lastReq: 0, timers: [], mem: [] };
    R.timers.push(setInterval(function () { if (R) send({ k: 'ping', c: Date.now(), from: R.key }); }, 60000));
    var tries = 0;
    R.timers.push(setInterval(function () {
      if (!R || R.got || tries++ > 6) return;
      send({ k: 'hello', from: R.key, name: R.name });
    }, 1800));
    send({ k: 'hello', from: key, name: p.name });
    for (var j = 0; j < 4; j++) setTimeout(function () { if (R) send({ k: 'ping', c: Date.now(), from: R.key }); }, 250 * j);
    onPresence();
    busy = false; ui();
  }

  function leave(why) {
    if (!R) return;
    var r = R;
    R = null;
    r.timers.forEach(function (t) { clearInterval(t); clearTimeout(t); });
    try {
      if (r.role === 'host') {
        r.ch.send({ type: 'broadcast', event: 'm', payload: { k: 'end' } });
        if (r.paths.length) sb().storage.from(BUCKET).remove(r.paths).then(function () {}, function () {});
      }
    } catch (e) {}
    setTimeout(function () { try { sb().removeChannel(r.ch); } catch (e) {} }, 250);
    if (r.role === 'guest') {
      try { window.NXFocus.leave(r.snap); } catch (e) {}
      try { window.NXFocusBg.restore(); } catch (e) {}
    }
    clearReqs();
    if (why === 'ended') toast(T('The session has ended', 'انتهت الجلسة'));
    else if (why === 'full') toast(T('This session is full', 'الجلسة ممتلئة'));
    ui();
  }

  /* ---------- presence ---------- */

  function onPresence() {
    if (!R) return;
    R.mem = members(R.ch);
    var hs = R.mem.filter(function (m) { return m.role === 'host'; });
    if (R.role === 'guest') {
      if (!hs.length) {
        if (!R.hostGone) R.hostGone = setTimeout(function () { if (R && !R.mem.some(function (m) { return m.role === 'host'; })) leave('ended'); }, HOST_GRACE);
      } else if (R.hostGone) { clearTimeout(R.hostGone); R.hostGone = 0; }
    }
    ui();
  }

  /* ---------- messages ---------- */

  function onMsg(ch, m) {
    if (!R || R.ch !== ch) return;
    if (R.role === 'host') {
      if (m.k === 'hello') broadcastState(true);
      else if (m.k === 'ping') send({ k: 'pong', c: m.c, h: Date.now(), to: m.from });
      else if (m.k === 'req') onRequest(m);
    } else {
      if (m.k === 'state') applyState(m);
      else if (m.k === 'pong' && m.to === R.key) onPong(m);
      else if (m.k === 'res' && m.to === R.key) onResponse(m);
      else if (m.k === 'end') leave('ended');
    }
  }

  /* ---------- host: state broadcast ---------- */

  function snapshot() {
    var g = window.NXFocus.get();
    var s = { fm: g.fm, f: g.f, s: g.s, l: g.l, run: g.run, act: g.act, end: g.end, rem: g.rem, skin: g.skin, auto: g.auto, snd: g.snd };
    if (g.snd === 'mine') {
      if (R.track && R.track.url) { s.snd = 'shared'; s.url = R.track.url; s.tn = R.track.name; }
      else s.snd = 'off';
    }
    var bg = window.NXFocusBg ? window.NXFocusBg.get() : 'cine';
    if (bg && bg.indexOf('c:') === 0) {
      if (R.bgShare && R.bgShare.key === bg && R.bgShare.url) { s.bg = 'shared'; s.bgu = R.bgShare.url; }
      else s.bg = R.lastBuiltinBg || 'cine';
    } else { s.bg = bg; R.lastBuiltinBg = bg; }
    return s;
  }
  function sigOf(s) {
    var c = {}; Object.keys(s).forEach(function (k) { c[k] = s[k]; });
    if (c.run) delete c.rem;
    return JSON.stringify(c);
  }
  function broadcastState(force) {
    if (!R || R.role !== 'host') return;
    var s = snapshot(), sg = sigOf(s);
    if (!force && sg === R.sig) return;
    R.sig = sg; R.rev++;
    send({ k: 'state', s: s, h: Date.now(), rev: R.rev });
  }
  function onLocalChange() {
    if (!R || R.role !== 'host') return;
    if (window.NXFocusBg && window.NXFocusBg.isCustom()) shareBg();
    broadcastState(false);
  }

  /* ---------- host: media sharing ---------- */

  async function upload(blob, ext, mime) {
    var path = R.code + '/' + R.key.slice(-6) + '-' + Date.now() + '.' + ext;
    var r = await sb().storage.from(BUCKET).upload(path, blob, { contentType: mime, upsert: false, cacheControl: '3600' });
    if (r.error) throw r.error;
    if (R) R.paths.push(path);
    return sb().storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
  }
  async function shareTrack(tr) {
    if (!R || R.role !== 'host' || !tr || !tr.blob) return;
    if (R.track && R.track.id === tr.id) return;
    var rr = R;
    if (tr.blob.size > MAX_AUDIO) {
      R.track = null;
      return toast(T('This song is over 25 MB, so it will not be shared', 'هذه الأغنية أكبر من 25 ميجابايت ولن تُشارك'));
    }
    R.track = { id: tr.id, name: tr.name, url: null };
    toast(T('Sharing your song with the session…', 'جاري مشاركة أغنيتك مع الجلسة…'));
    try {
      var mime = tr.blob.type || 'audio/mpeg';
      var url = await upload(tr.blob, AUDIO_EXT[mime] || 'mp3', mime);
      if (R === rr && R.track && R.track.id === tr.id) { R.track.url = url; broadcastState(false); }
    } catch (e) {
      if (R === rr) R.track = null;
      toast(T('Could not share the song', 'تعذّرت مشاركة الأغنية'));
    }
  }
  async function shrinkImg(blob) {
    var src = await createImageBitmap(blob);
    var k = Math.min(1, 1920 / Math.max(src.width, src.height));
    var c = document.createElement('canvas');
    c.width = Math.round(src.width * k); c.height = Math.round(src.height * k);
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
    return await new Promise(function (r) { c.toBlob(r, 'image/webp', .85); });
  }
  async function shareBg() {
    if (!R || R.role !== 'host') return;
    var key = window.NXFocusBg.get();
    if (R.bgShare && R.bgShare.key === key) return;
    if (R.bgBusy === key) return;
    R.bgBusy = key;
    var rr = R;
    try {
      var raw = await window.NXFocusBg.blob();
      if (!raw) return;
      var small = await shrinkImg(raw);
      var url = await upload(small, 'webp', 'image/webp');
      if (R === rr) { R.bgShare = { key: key, url: url }; broadcastState(false); }
    } catch (e) {
      if (R === rr) toast(T('Could not share your background image', 'تعذّرت مشاركة صورة الخلفية'));
    }
    if (R === rr) R.bgBusy = null;
  }

  /* ---------- guest: apply state / clock ---------- */

  function onPong(m) {
    var n = Date.now(), rtt = n - m.c;
    if (rtt < 0 || rtt >= R.best) return;
    R.best = rtt;
    R.off = m.h + rtt / 2 - n;
    if (R.last) applyState(R.last);
  }
  function applyState(m) {
    if (!R || R.role !== 'guest') return;
    if (!R.got) { R.got = true; if (!R.best || R.best > 1e8) R.off = m.h - Date.now(); }
    if (m.rev < R.rev) return;
    R.rev = m.rev; R.last = m;
    var s = m.s;
    try {
      window.NXFocus.set(s, R.off);
      if (s.bg === 'shared' && s.bgu) {
        if (R.curBgu !== s.bgu) { window.NXFocusBg.setUrl(s.bgu); R.curBgu = s.bgu; }
      } else if (s.bg) {
        if (R.curBgu || window.NXFocusBg.get() !== s.bg) window.NXFocusBg.set(s.bg, false);
        R.curBgu = null;
      }
    } catch (e) {}
    ui();
  }

  /* ---------- requests (guest -> host) ---------- */

  function describe(c) {
    var nm = { f: T('Focus', 'تركيز'), s: T('Short break', 'استراحة قصيرة'), l: T('Long break', 'استراحة طويلة') };
    var sn = { off: T('no sound', 'بدون صوت'), lofi: 'Lofi chill', space: 'Deep space', rain: 'Rain', ocean: 'Ocean waves', fire: 'Fireplace' };
    var bn = { cine: 'Deep space', dawn: T('Dawn', 'الفجر'), space: 'Starfield', aurora: 'Aurora', sunset: T('Sunset', 'الغروب') };
    switch (c.t) {
      case 'toggle': return window.NXFocus.get().run ? T('pause the timer', 'إيقاف المؤقت') : T('start the timer', 'بدء المؤقت');
      case 'reset': return T('reset the timer', 'إعادة ضبط المؤقت');
      case 'skip': return T('skip to the next mode', 'الانتقال للوضع التالي');
      case 'mode': return T('switch to ', 'التبديل إلى ') + (nm[c.m] || '');
      case 'len': return T('set the time to ' + c.v + ' min', 'ضبط الوقت على ' + c.v + ' دقيقة');
      case 'skin': return T('change the timer style', 'تغيير شكل المؤقت');
      case 'snd': return T('play ', 'تشغيل ') + (sn[c.id] || '');
      case 'bg': return T('change the background to ', 'تغيير الخلفية إلى ') + (bn[c.m] || '');
      case 'auto': return c.v ? T('turn on auto-start', 'تفعيل التشغيل التلقائي') : T('turn off auto-start', 'إيقاف التشغيل التلقائي');
    }
    return '';
  }
  function clean(c) {
    if (!c || typeof c !== 'object') return null;
    switch (c.t) {
      case 'toggle': case 'reset': case 'skip': case 'skin': return { t: c.t };
      case 'mode': return ['f', 's', 'l'].indexOf(c.m) > -1 ? { t: 'mode', m: c.m } : null;
      case 'len': var v = Math.round(+c.v); return v > 0 && v <= 360 ? { t: 'len', v: v } : null;
      case 'snd': return SOUNDS.indexOf(c.id) > -1 ? { t: 'snd', id: c.id } : null;
      case 'bg': return BGS.indexOf(c.m) > -1 ? { t: 'bg', m: c.m } : null;
      case 'auto': return { t: 'auto', v: c.v ? 1 : 0 };
    }
    return null;
  }
  function sendReq(c) {
    if (!R || R.role !== 'guest') return;
    var n = Date.now();
    if (n - R.lastReq < 1500) return;
    R.lastReq = n;
    var id = R.key + ':' + (++reqSeq);
    R.pend[id] = setTimeout(function () { if (R) delete R.pend[id]; }, REQ_TTL + 5000);
    send({ k: 'req', id: id, from: R.key, name: R.name, c: c });
    toast(T('Request sent to the host', 'تم إرسال طلبك إلى المنشئ'));
  }
  function onResponse(m) {
    if (!R.pend[m.id]) return;
    clearTimeout(R.pend[m.id]); delete R.pend[m.id];
    if (m.ok) toast(T('The host approved your request', 'وافق المنشئ على طلبك'));
    else if (m.why === 'locked') toast(T('Time is locked while a session is running', 'الوقت مقفل أثناء الجلسة الجارية'));
    else toast(T('The host declined your request', 'رفض المنشئ طلبك'));
  }

  /* ---------- host: approve / decline ---------- */

  function onRequest(m) {
    var c = clean(m.c);
    if (!c) return;
    if (R.reqs.length >= 6) return send({ k: 'res', id: m.id, to: m.from, ok: false, why: 'busy' });
    var q = { id: m.id, from: m.from, name: String(m.name || '?').slice(0, 24), c: c };
    q.timer = setTimeout(function () { resolve(q, false); }, REQ_TTL);
    R.reqs.push(q);
    drawReqs();
  }
  function perform(c) {
    var a = window.NXFocus.act;
    switch (c.t) {
      case 'toggle': a.toggle(); return true;
      case 'reset': a.reset(); return true;
      case 'skip': a.skip(); return true;
      case 'mode': a.mode(c.m); return true;
      case 'len': return a.len(c.v);
      case 'skin': a.skin(); return true;
      case 'snd': a.snd(c.id); return true;
      case 'auto': a.auto(c.v); return true;
      case 'bg': window.NXFocusBg.set(c.m, true); return true;
    }
    return false;
  }
  function resolve(q, accept) {
    if (!R) return;
    var i = R.reqs.indexOf(q);
    if (i < 0) return;
    R.reqs.splice(i, 1);
    clearTimeout(q.timer);
    var ok = false, why = '';
    if (accept) { try { ok = perform(q.c); } catch (e) { ok = false; } if (!ok) why = 'locked'; }
    send({ k: 'res', id: q.id, to: q.from, ok: ok, why: why });
    if (accept && !ok) toast(T('Time is locked while a session is running', 'الوقت مقفل أثناء الجلسة الجارية'));
    drawReqs();
    broadcastState(true);
  }
  function clearReqs() {
    var box = $('#fxRoomReqs');
    if (box) box.innerHTML = '';
  }
  function drawReqs() {
    var box = $('#fxRoomReqs');
    if (!box) return;
    if (!R || !R.reqs.length) { box.innerHTML = ''; return; }
    box.innerHTML = R.reqs.map(function (q, i) {
      return '<div class="fxr-rq"><span><b>' + esc(q.name) + '</b> ' + T('wants to ', 'يطلب ') + esc(describe(q.c)) + '</span>' +
        '<button type="button" class="ok" data-rq="' + i + '" data-a="1">' + T('Accept', 'قبول') + '</button>' +
        '<button type="button" data-rq="' + i + '" data-a="0">' + T('Decline', 'رفض') + '</button></div>';
    }).join('');
  }

  /* ---------- guest interception ---------- */

  function classify(t, type) {
    var el;
    if (type === 'click') {
      if ((el = t.closest('#fxGo'))) return { t: 'toggle' };
      if ((el = t.closest('#fxReset'))) return { t: 'reset' };
      if ((el = t.closest('#fxSkip'))) return { t: 'skip' };
      if ((el = t.closest('#fxTabs button'))) return { t: 'mode', m: el.dataset.m };
      if ((el = t.closest('#fxPre button'))) return { t: 'len', v: +el.dataset.v };
      if ((el = t.closest('#fxSkin'))) return { t: 'skin' };
      if ((el = t.closest('#fxSt [data-s]'))) return { t: 'snd', id: el.dataset.s };
      if ((el = t.closest('.fx-menu [data-w]'))) return { t: 'bg', m: el.dataset.w, x: true };
    } else if (type === 'change') {
      if ((el = t.closest('#fxMin'))) return { t: 'len', v: +el.value, sync: 'min' };
      if ((el = t.closest('#fxAuto'))) return { t: 'auto', v: el.checked ? 1 : 0, sync: 'auto' };
    }
    return null;
  }
  function intercept(e) {
    if (!R || R.role !== 'guest' || !e.target || !e.target.closest) return;
    if (!e.target.closest('#fxStage')) return;
    var c = classify(e.target, e.type);
    if (!c) return;
    e.stopImmediatePropagation();
    e.preventDefault();
    if (c.sync) {
      var g = window.NXFocus.get();
      if (c.sync === 'min') e.target.value = g[g.fm];
      else e.target.checked = !!g.auto;
    }
    var v = clean(c);
    if (v) sendReq(v);
  }
  function blockRing(e) {
    if (!R || R.role !== 'guest' || !e.target || !e.target.closest) return;
    if (!e.target.closest('.fx-ring')) return;
    e.stopImmediatePropagation();
    if (e.type !== 'keydown') e.preventDefault();
  }

  /* ---------- UI ---------- */

  var ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8.5" r="3.2"/><path d="M3.2 19c.4-3.3 2.8-5.2 5.8-5.2s5.4 1.9 5.8 5.2"/><circle cx="17" cy="9.5" r="2.4"/><path d="M16.6 14c2.6.1 4.3 1.6 4.7 4.2"/></svg>';
  var XICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

  function build() {
    var st = $('#fxStage'), tools = $('.fx-tools');
    if (!st || !tools || $('#fxRoomBtn')) return !!$('#fxRoomBtn');
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'fxRoomBtn'; b.className = 'fx-ib';
    b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-expanded', 'false');
    b.innerHTML = ICON;
    tools.insertBefore(b, tools.firstChild);

    var chip = document.createElement('button');
    chip.type = 'button'; chip.id = 'fxRoomChip'; chip.className = 'fxr-chip'; chip.hidden = true;
    st.appendChild(chip);

    var reqs = document.createElement('div');
    reqs.id = 'fxRoomReqs'; reqs.className = 'fxr-reqs';
    st.appendChild(reqs);

    var p = document.createElement('div');
    p.id = 'fxRoomPanel'; p.className = 'fxr-panel'; p.hidden = true; p.setAttribute('role', 'dialog');
    st.appendChild(p);

    b.onclick = chip.onclick = function () { togglePanel(); };
    p.addEventListener('click', onPanelClick);
    p.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.id === 'fxrCode') join(e.target.value); });
    p.addEventListener('input', function (e) { if (e.target.id === 'fxrCode') e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3); });
    reqs.addEventListener('click', function (e) {
      var x = e.target.closest('[data-rq]');
      if (!x || !R) return;
      var q = R.reqs[+x.dataset.rq];
      if (q) resolve(q, x.dataset.a === '1');
    });
    window.addEventListener('nexa:fxmenu', function (e) { if (e.detail !== 'room') closePanel(); });
    window.addEventListener('nexa:lang', ui);
    document.addEventListener('pointerdown', function (e) {
      var pn = $('#fxRoomPanel');
      if (pn && !pn.hidden && !pn.contains(e.target) && !e.target.closest('#fxRoomBtn') && !e.target.closest('#fxRoomChip')) closePanel();
    });
    ui();
    return true;
  }
  function togglePanel() {
    var p = $('#fxRoomPanel');
    if (!p) return;
    if (p.hidden) {
      window.dispatchEvent(new CustomEvent('nexa:fxmenu', { detail: 'room' }));
      p.hidden = false; $('#fxRoomBtn').setAttribute('aria-expanded', 'true'); ui();
    } else closePanel();
  }
  function closePanel() {
    var p = $('#fxRoomPanel');
    if (!p || p.hidden) return;
    p.hidden = true; $('#fxRoomBtn').setAttribute('aria-expanded', 'false');
  }
  function onPanelClick(e) {
    var a = e.target.closest('[data-a]');
    if (!a) return;
    var act = a.dataset.a;
    if (act === 'close') closePanel();
    else if (act === 'create') create();
    else if (act === 'join') join(($('#fxrCode') || {}).value);
    else if (act === 'leave') leave();
    else if (act === 'copy' && R) {
      try { navigator.clipboard.writeText(R.code); toast(T('Code copied', 'تم نسخ الرقم')); } catch (x) {}
    }
  }
  function ui() {
    var st = $('#fxStage'), p = $('#fxRoomPanel'), btn = $('#fxRoomBtn'), chip = $('#fxRoomChip');
    if (!st || !p) return;
    var guest = !!R && R.role === 'guest';
    st.classList.toggle('fxr-on', !!R);
    st.classList.toggle('fx-room-guest', guest);
    btn.classList.toggle('live', !!R);
    btn.title = btn.ariaLabel = T('Shared session', 'جلسة مشتركة');
    btn.setAttribute('aria-label', btn.title);
    if (R) {
      chip.hidden = false;
      chip.innerHTML = '<i></i>' + R.code + ' · ' + Math.max(1, R.mem.length);
      chip.title = guest ? T('Shared session — the host controls it', 'جلسة مشتركة — المنشئ يتحكم بها') : T('Your shared session', 'جلستك المشتركة');
    } else chip.hidden = true;

    var h = '<div class="fxr-h"><b>' + ICON + T('Shared session', 'جلسة مشتركة') + '</b><button type="button" class="fxr-x" data-a="close" aria-label="' + T('Close', 'إغلاق') + '">' + XICON + '</button></div>';
    if (!R) {
      h += '<button type="button" class="fxr-main" data-a="create"' + (busy ? ' disabled' : '') + '>' + (busy ? T('Please wait…', 'لحظة…') : T('Create a new session', 'إنشاء جلسة جديدة')) + '</button>' +
        '<div class="fxr-or"><span>' + T('or', 'أو') + '</span></div>' +
        '<div class="fxr-join"><input id="fxrCode" inputmode="numeric" maxlength="3" autocomplete="off" placeholder="000" aria-label="' + T('Session number', 'رقم الجلسة') + '"><button type="button" data-a="join"' + (busy ? ' disabled' : '') + '>' + T('Join', 'انضمام') + '</button></div>' +
        '<p class="fxr-hint">' + T('Everyone sees the same time, look and sound. Only the host changes them; others can ask for the host’s approval.', 'الجميع يرى نفس الوقت والمظهر والصوت. المنشئ وحده يغيّرها، ولغيره أن يطلب موافقته.') + '</p>';
    } else {
      h += '<div class="fxr-code"><span dir="ltr">' + R.code + '</span><button type="button" data-a="copy" aria-label="' + T('Copy', 'نسخ') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8"/></svg></button></div>' +
        '<div class="fxr-role">' + (guest ? T('You joined as a guest', 'انضممت كضيف') : T('You are the host', 'أنت المنشئ')) + '</div>' +
        '<div class="fxr-mem">' + R.mem.slice().sort(function (a, b) { return (a.role === 'host' ? -1 : 0) - (b.role === 'host' ? -1 : 0) || a.t - b.t; }).map(function (m) {
          return '<div class="' + (m.role === 'host' ? 'host' : '') + '"><i></i><span>' + esc(m.name) + '</span>' + (m.role === 'host' ? '<em>' + T('Host', 'المنشئ') + '</em>' : '') + '</div>';
        }).join('') + '</div>' +
        '<p class="fxr-hint">' + (guest ? T('Anything you change is sent to the host for approval.', 'أي تغيير تطلبه يُرسل إلى المنشئ للموافقة عليه.') : T('Share this number. Guests’ requests appear here for you to accept.', 'شارك هذا الرقم. طلبات الضيوف تظهر لك لتقبلها أو ترفضها.')) + '</p>' +
        '<button type="button" class="fxr-leave" data-a="leave">' + (guest ? T('Leave session', 'مغادرة الجلسة') : T('End session', 'إنهاء الجلسة')) + '</button>';
    }
    var keep = $('#fxrCode') ? $('#fxrCode').value : '';
    p.innerHTML = h;
    if (!R && keep && $('#fxrCode')) $('#fxrCode').value = keep;
  }

  /* ---------- boot ---------- */

  function boot() {
    window.NXFocus = window.NXFocus || {};
    window.NXFocus._r = onLocalChange;
    window.NXFocus._t = shareTrack;
    ['click', 'change'].forEach(function (ev) { document.addEventListener(ev, intercept, true); });
    ['pointerdown', 'wheel', 'keydown'].forEach(function (ev) { document.addEventListener(ev, blockRing, { capture: true, passive: false }); });
    var n = 0;
    (function tryBuild() {
      if (build() || n++ > 40) return;
      setTimeout(tryBuild, 250);
    })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
