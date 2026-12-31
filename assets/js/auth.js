(function () {
  'use strict';
  var CFG = window.NX_CHAT || {};
  var SITE_KEY = 'nexa.site.v1';
  var APPLIED = 'nx.auth.applied';
  var PHOTO_DONE = 'nx.auth.photo.';
  var KEEP = 'nx.auth.keep';
  var GUEST_KEY = 'nx.offline.guest';
  var PHOTO_KEY = 'nexa-profile-photo-v1';
  var root = document.documentElement;
  var A = window.NXAuth = { enabled: !!(CFG.SUPABASE_URL && CFG.SUPABASE_ANON_KEY), failed: false, sb: null, session: null, profile: null, listeners: [] };
  var busy = false, manualOut = false, offlineGateOpen = false;

  var isAr = function () { return document.documentElement.lang === 'ar'; };
  var wrap = function (s) {
    return {
      get: function (k) { try { return s.getItem(k); } catch (e) { return null; } },
      set: function (k, v) { try { s.setItem(k, v); } catch (e) {} },
      del: function (k) { try { s.removeItem(k); } catch (e) {} }
    };
  };
  var ls = wrap(window.localStorage), ss = wrap(window.sessionStorage);
  var D = {
    ar: {
      f0: 'مساحة دراسة هادئة وبسيطة', f1: 'مكتبة كتبك', f2: 'مؤقت التركيز', f3: 'السبورة الذكية',
      pLogin: 'تسجيل الدخول', pSignup: 'إنشاء حساب جديد', pPhoto: 'صورتك الشخصية',
      user: 'اسم المستخدم', loginId: 'اسم المستخدم / البريد الإلكتروني', mail: 'البريد الإلكتروني', checkEmail: 'تم إرسال رمز التحقق إلى بريدك الإلكتروني.', otpTitle: 'تحقق من بريدك الإلكتروني', otpHint: 'أدخل رمز التحقق المكوّن من 8 أرقام الذي أرسلناه إلى بريدك.', otpSpam: 'إذا لم تجد الرسالة في صندوق الوارد، فتحقق من مجلد الرسائل غير المرغوب فيها (Spam).', otpCode: 'رمز التحقق', otpVerify: 'تأكيد الرمز', otpResend: 'إعادة إرسال الرمز', otpSent: 'تم إرسال رمز جديد إلى بريدك الإلكتروني.', otpBad: 'أدخل رمزًا صحيحًا مكوّنًا من 8 أرقام.', otpWrong: 'الرمز غير صحيح. تحقق منه وحاول مرة أخرى.', otpExpired: 'انتهت صلاحية الرمز. أعد إرسال رمز جديد.', otpChangeEmail: 'تغيير البريد الإلكتروني', emailUnchanged: 'لم تغيّر البريد الإلكتروني. عدّل العنوان أولاً أو ارجع إلى إدخال رمز التحقق.', confirmRequired: 'أكد بريدك الإلكتروني أولاً ثم حاول تسجيل الدخول.', pass: 'كلمة المرور', pass2: 'تأكيد كلمة المرور',
      terms: 'أوافق على الشروط والأحكام', go: 'تسجيل الدخول', create: 'إنشاء الحساب', or: 'أو',
      google: 'التسجيل باستخدام Google', googleIn: 'الدخول باستخدام Google',
      haveAcc: 'لديك حساب بالفعل؟', noAcc: 'ليس لديك حساب؟', toLogin: 'تسجيل الدخول', toSignup: 'إنشاء حساب',
      show: 'إظهار كلمة المرور', cancel: 'إلغاء', lang: 'English',
      offTitle: 'لا يوجد اتصال بالإنترنت', offDesc: 'لم نتمكن من الاتصال بالإنترنت. تحقق من اتصالك ثم أعد المحاولة، أو تابع الآن بنسخة بدون اتصال (الدردشة لن تكون متاحة).', retry: 'إعادة المحاولة', useOffline: 'المتابعة بدون اتصال', stillOffline: 'ما زال لا يوجد اتصال بالإنترنت',
      eName: 'اكتب اسم مستخدم من حرفين على الأقل', ePass: 'كلمة المرور 6 أحرف على الأقل', eMatch: 'كلمتا المرور غير متطابقتين',
      eTerms: 'يجب الموافقة على الشروط والأحكام', eMail: 'البريد الإلكتروني غير صحيح', taken: 'اسم المستخدم مأخوذ، جرّب اسماً آخر', emailExists: 'هذا البريد الإلكتروني لديه حساب بالفعل. جرّب تسجيل الدخول.',
      wrong: 'اسم المستخدم أو كلمة المرور غير صحيحة', fail: 'حدث خطأ، حاول مرة أخرى', net: 'تعذّر الاتصال بالخادم، تحقق من الإنترنت',
      eGoogle: 'تعذّر الدخول عبر Google حالياً', eImg: 'تعذّر قراءة هذه الصورة، اختر صورة أخرى',
      hi: 'أهلاً {n} 👋', photoSub: 'أضف صورة لتظهر في الدردشة وفي كل أجزاء الموقع، أو تخطَّ الآن وأضفها لاحقاً من الإعدادات.',
      pick: 'اختيار صورة', pickOther: 'اختيار صورة أخرى', save: 'حفظ ومتابعة', skip: 'تخطي', drag: 'اسحب الصورة لضبطها', zoom: 'تكبير الصورة'
    },
    en: {
      f0: 'A calm, simple space to study', f1: 'Your library', f2: 'Focus timer', f3: 'Smart board',
      pLogin: 'Log in', pSignup: 'Create new account', pPhoto: 'Your profile photo',
      user: 'Username', loginId: 'Username / Email', mail: 'Email', checkEmail: 'A verification code has been sent to your email.', otpTitle: 'Verify your email', otpHint: 'Enter the 8-digit verification code we sent to your email.', otpSpam: 'If you can’t find the email in your inbox, check your Spam folder.', otpCode: 'Verification code', otpVerify: 'Verify code', otpResend: 'Resend code', otpSent: 'A new code has been sent to your email.', otpBad: 'Enter a valid 8-digit code.', otpWrong: 'The code is incorrect. Check it and try again.', otpExpired: 'This code has expired. Request a new one.', otpChangeEmail: 'Change email address', emailUnchanged: 'The email address has not changed. Edit it first or return to the verification code.', confirmRequired: 'Confirm your email before signing in.', pass: 'Password', pass2: 'Confirm password',
      terms: 'I agree to the Terms & Conditions', go: 'Log in', create: 'Create account', or: 'or',
      google: 'Sign up with Google', googleIn: 'Continue with Google',
      haveAcc: 'Already have an account?', noAcc: "Don't have an account?", toLogin: 'Log in', toSignup: 'Sign up',
      show: 'Show password', cancel: 'Cancel', lang: 'العربية',
      offTitle: 'No internet connection', offDesc: 'We couldn’t reach the internet. Check your connection and retry, or continue now with the offline version (chat won’t be available).', retry: 'Retry', useOffline: 'Continue offline', stillOffline: 'Still no internet connection',
      eName: 'Enter a username of at least 2 characters', ePass: 'Password must be at least 6 characters', eMatch: 'Passwords do not match',
      eTerms: 'You must accept the Terms & Conditions', eMail: 'Invalid email address', taken: 'Username is taken, try another one', emailExists: 'An account already exists with this email. Try logging in.',
      wrong: 'Wrong username or password', fail: 'Something went wrong, try again', net: 'Cannot reach the server, check your connection',
      eGoogle: 'Google sign-in is unavailable right now', eImg: 'This image cannot be read, choose another one',
      hi: 'Hi {n} 👋', photoSub: 'Add a photo to show in chat and across the site, or skip now and add it later from Settings.',
      pick: 'Choose photo', pickOther: 'Choose another photo', save: 'Save & continue', skip: 'Skip', drag: 'Drag the photo to adjust it', zoom: 'Zoom'
    }
  };
  var T = {};
  var gl = document.documentElement.lang === 'ar' ? 'ar' : 'en';
  Object.assign(T, D[gl]);
  window.addEventListener('nexa:lang', function (ev) {
    gl = ev.detail === 'ar' ? 'ar' : 'en';
    Object.assign(T, D[gl]);
    if (A.refreshLanguage) A.refreshLanguage();
  });
  var TS = {
    ar: { accT: 'الحساب', accOn: 'أنت مسجّل الدخول', accOff: 'تصفّح بدون حساب', accHint: 'سجّل الدخول لتستخدم الدردشة', tLogin: 'تسجيل الدخول', out: 'تسجيل الخروج' },
    en: { accT: 'Account', accOn: 'You are logged in', accOff: 'Browsing without an account', accHint: 'Log in to use chat', tLogin: 'Log in', out: 'Log out' }
  };
  var ts = function (k) { return TS[isAr() ? 'ar' : 'en'][k]; };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var load = function (src) { return new Promise(function (ok, no) { var s = document.createElement('script'), timer = setTimeout(function () { s.onload = s.onerror = null; if (s.parentNode) s.parentNode.removeChild(s); no(new Error('script_load_timeout')); }, 15000); s.src = src; s.onload = function () { clearTimeout(timer); ok(); }; s.onerror = function () { clearTimeout(timer); if (s.parentNode) s.parentNode.removeChild(s); no(new Error('script_load_failed: ' + src)); }; document.head.appendChild(s); }); };
  function isNetworkError(e) {
    var m = String(e && (e.message || e.name || e.code) || e || '');
    return /failed to fetch|network request failed|networkerror|load failed|err_network|connection (?:refused|reset|timed out)|script_load_(?:failed|timeout)/i.test(m);
  }
  function retryableError(e) {
    var status = Number(e && (e.status || e.statusCode));
    return isNetworkError(e) || status >= 500 || status === 429;
  }
  function wait(ms) { return new Promise(function (resolve) { setTimeout(resolve, ms); }); }
  var loadTries = 0;
  async function loadSupabase() {
    if (window.supabase && window.supabase.createClient) return;
    // A failed script request can be remembered by the page, so a retry asks for the file again under a new address
    var bust = loadTries++ ? 'nxr=' + Date.now() + '_' + loadTries : '';
    var urls = [
      'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js',
      'https://unpkg.com/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js'
    ], last;
    for (var i = 0; i < urls.length; i++) {
      try {
        await load(bust ? urls[i] + '?' + bust : urls[i]);
        if (window.supabase && window.supabase.createClient) return;
        throw new Error('supabase_global_missing');
      } catch (e) { last = e; }
    }
    throw last || new Error('supabase_load_failed');
  }
  var loadImg = function (src, cors) {
    return new Promise(function (ok) {
      var i = new Image();
      if (cors) i.crossOrigin = 'anonymous';
      i.onload = function () { ok(i); };
      i.onerror = function () { ok(null); };
      i.src = src;
    });
  };

  var IC = {
    user: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="7.5" r="4.2"/><path d="M3.8 21c0-4.6 3.6-7.4 8.2-7.4s8.2 2.8 8.2 7.4z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3.5 4.5h17A1.5 1.5 0 0 1 22 6v12a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18V6a1.5 1.5 0 0 1 1.5-1.5zm.6 2 7.9 6.2 7.9-6.2zM4 8.7V17.5h16V8.7l-8 6.3z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7.5a5 5 0 0 1 10 0V10h.5A1.5 1.5 0 0 1 19 11.5v8a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5v-8A1.5 1.5 0 0 1 6.5 10zm2 0h6V7.5a3 3 0 0 0-6 0z"/><circle cx="12" cy="15" r="1.6" fill="#033a42"/></svg>',
    userPlus: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9.5" cy="7.5" r="4.2"/><path d="M1.5 21c0-4.6 3.4-7.4 8-7.4 1.7 0 3.2.4 4.4 1.1V21z"/><path d="M19 11v3h-3v2h3v3h2v-3h3v-2h-3v-3z"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 3 7.2 5H4.5A2.5 2.5 0 0 0 2 7.5v11A2.5 2.5 0 0 0 4.5 21h15a2.5 2.5 0 0 0 2.5-2.5v-11A2.5 2.5 0 0 0 19.5 5h-2.7L15 3zm3 5.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/></svg>',
    google: '<svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z"/><path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>',
    wifiOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 2l20 20"/><path d="M8.5 16.5a5 5 0 0 1 6 0"/><path d="M5 13a10 10 0 0 1 3.5-2.4M12.5 8.1A10 10 0 0 1 19 13"/><path d="M2 8.5A15 15 0 0 1 6.3 5.8M16 5.3A15 15 0 0 1 22 8.5"/><circle cx="12" cy="19.5" r="1.2" fill="currentColor" stroke="none"/></svg>'
  };

  var seed = function () {
    return { tasks: [], books: [], subjects: ['Arabic', 'English', 'Physics', 'Chemistry', 'Biology'], name: '', lang: 'en', sound: true, vol: 60, nid: 1 };
  };

  var clean = function (v) { return String(v || '').replace(/\s+/g, ' ').trim().slice(0, 30); };
  var cyrb = function (s, seedv) {
    var h1 = 0xdeadbeef ^ seedv, h2 = 0x41c6ce57 ^ seedv;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return ('00000000' + (h1 >>> 0).toString(16)).slice(-8) + ('00000000' + (h2 >>> 0).toString(16)).slice(-8);
  };
  var keyOf = function (name) {
    var norm = clean(name).toLowerCase();
    var handle = /^[a-z0-9_]{3,20}$/.test(norm) ? norm : ('u' + cyrb(norm, 7) + cyrb(norm, 19)).slice(0, 20);
    return { handle: handle, email: handle + '@nexus.app' };
  };
  var autoHandle = function (h) { return /^u[0-9a-f]{19}$/.test(h || ''); };

  A.onChange = function (fn) { A.listeners.push(fn); };
  function emit() {
    A.listeners.forEach(function (fn) { try { fn(A.session, A.profile); } catch (e) {} });
    renderAccount();
  }

  async function ensureProfile(u) {
    var last;
    for (var attempt = 0; attempt < 3; attempt++) {
      try {
        var p = await A.sb.from('profiles').select('*').eq('id', u.id).maybeSingle();
        if (p.error) throw p.error;
        if (p.data) return p.data;
        var m = u.user_metadata || {};
        var base = (u.email || 'user').split('@')[0];
        var nm = clean(m.display_name || m.full_name || m.name || base);
        if (nm.length < 2) nm = 'User';
        var hd = (base.replace(/\W/g, '_') + '_' + u.id.slice(0, 4)).toLowerCase().slice(0, 20);
        if (hd.length < 3) hd = 'user_' + u.id.slice(0, 4);
        var q = await A.sb.from('profiles').upsert({ id: u.id, name: nm, handle: hd }).select().single();
        if (q.error) throw q.error;
        if (q.data) return q.data;
        throw new Error('profile_missing');
      } catch (e) {
        last = e;
        if (attempt === 2 || !retryableError(e)) throw e;
        await wait(500 * (attempt + 1));
      }
    }
    throw last || new Error('profile_missing');
  }

  function applyToSite(p) {
    var j = null;
    try { j = JSON.parse(ls.get(SITE_KEY) || 'null'); } catch (e) { j = null; }
    var fresh = !j || !j.tasks;
    if (fresh) j = seed();
    j.name = p.name;
    if (fresh) j.lang = 'en';
    if (p.avatar) { j.avatar = p.avatar; ls.set(PHOTO_KEY, p.avatar); }
    else { delete j.avatar; ls.del(PHOTO_KEY); }
    ls.set(SITE_KEY, JSON.stringify(j));
    ls.set(APPLIED, A.session.user.id);
  }

  function cleanUrl() {
    try {
      var u = new URL(location.href), hit = false;
      ['code', 'error', 'error_code', 'error_description'].forEach(function (k) { if (u.searchParams.has(k)) { u.searchParams.delete(k); hit = true; } });
      if (hit) history.replaceState(null, '', u.pathname + u.search);
    } catch (e) {}
  }

  var keepSession = function (s) {
    if (s && s.access_token && s.refresh_token) ls.set(KEEP, JSON.stringify({ a: s.access_token, r: s.refresh_token }));
  };
  var hasStored = function () {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (/^sb-.+-auth-token$/.test(k) && /refresh_token/.test(localStorage.getItem(k) || '')) return true;
      }
    } catch (e) {}
    return false;
  };

  var dropStored = function () {
    try {
      Object.keys(localStorage).forEach(function (k) { if (/^sb-.+-auth-token/.test(k)) localStorage.removeItem(k); });
    } catch (e) {}
  };
  // The account was permanently deleted on the server
  var userGone = function (e) {
    return !!e && /user_not_found|user from sub claim.*does not exist|user not found/i.test(String(e.code || '') + ' ' + String(e.message || ''));
  };
  // Errors that mean the saved session can never work again (anything else is temporary)
  var sessionDead = function (e) {
    return userGone(e) || /refresh.token.*(not.found|already.used|revoked)|invalid refresh token|session_not_found|session.*does not exist|auth session missing/i.test(String(e && e.code || '') + ' ' + String(e && e.message || ''));
  };
  async function restoreSession() {
    var kp = null;
    try { kp = JSON.parse(ls.get(KEEP) || 'null'); } catch (e) {}
    if (!kp) return null;
    var r;
    try { r = await A.sb.auth.setSession({ access_token: kp.a, refresh_token: kp.r }); } catch (e) { r = { error: e }; }
    if (r.data && r.data.session) { keepSession(r.data.session); return r.data.session; }
    if (sessionDead(r.error)) { ls.del(KEEP); return null; }
    throw new Error('failed to fetch'); // keep the saved copy and try again later
  }
  async function accountDeleted() {
    try { var r = await A.sb.auth.getUser(); return userGone(r.error); } catch (e) { return false; }
  }
  async function removeDeletedAccount() {
    manualOut = true;
    ls.del(APPLIED);
    ls.del(KEEP);
    try { await A.sb.auth.signOut({ scope: 'local' }); } catch (e) {}
    dropStored();
    location.reload();
  }
  async function checkAccount() {
    if (document.visibilityState === 'hidden' || !A.sb || !A.session) return;
    if (await accountDeleted()) await removeDeletedAccount();
  }
  document.addEventListener('visibilitychange', checkAccount);
  addEventListener('online', checkAccount);

  A.signOut = async function () {
    manualOut = true;
    ls.del(APPLIED);
    ls.del(KEEP);
    try { if (A.sb) await A.sb.auth.signOut({ scope: 'local' }); } catch (e) {}
    dropStored(); // makes logout work even when offline
    location.reload();
  };

  A.needsPassword = function () {
    var u = A.session && A.session.user, m = (u && u.app_metadata) || {};
    return !!u && ((m.providers || []).indexOf('email') > -1 || m.provider === 'email');
  };

  A.changeName = async function (newName, pass) {
    var nm = clean(newName);
    var fail = function (c) { var e = new Error(c); e.code = c; return e; };
    if (nm.length < 2) throw fail('short');
    if (!A.sb || !A.session) throw fail('net');
    var k = keyOf(nm), r;
    try {
      r = await A.sb.rpc('change_username', { p_name: nm, p_handle: k.handle, p_email: k.email, p_pass: pass || '' });
    } catch (e) { throw fail('net'); }
    if (r.error) {
      var m = String(r.error.message || '');
      if (/wrong_password/.test(m)) throw fail('wrong');
      if (/name_taken/.test(m) || r.error.code === '23505') throw fail('taken');
      if (/failed to fetch|network/i.test(m)) throw fail('net');
      throw fail('fail');
    }
    try { var rs = await A.sb.auth.refreshSession(); if (rs.data && rs.data.session) { A.session = rs.data.session; keepSession(A.session); } } catch (e) {}
    A.profile = Object.assign({}, A.profile, { name: nm, handle: k.handle });
    emit();
    return A.profile;
  };

  function gateEl() {
    var el = document.getElementById('nxGate');
    if (!el) {
      el = document.createElement('div');
      el.id = 'nxGate';
      el.className = 'nxg';
      el.setAttribute('dir', gl === 'ar' ? 'rtl' : 'ltr');
      el.setAttribute('lang', gl);
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      document.body.appendChild(el);
      root.classList.add('nx-gate');
    }
    return el;
  }
  function fitGate() {
    var el = document.getElementById('nxGate');
    if (!el) return;
    var w = el.querySelector('.nxg-wrap');
    if (!w) return;
    w.style.transform = '';
    var cs = getComputedStyle(el);
    var availH = el.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    var availW = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var k = Math.min(1, availH / w.offsetHeight, availW / w.offsetWidth);
    if (k < 0.97) w.style.transform = 'scale(' + Math.max(k, 0.4).toFixed(3) + ')';
    if (k < 0.97) {
      var r = w.getBoundingClientRect(), er = el.getBoundingClientRect();
      var want = er.top + parseFloat(cs.paddingTop) + Math.max(0, (availH - r.height) / 2);
      var dy = want - r.top;
      if (Math.abs(dy) > 1) w.style.transform = 'translateY(' + dy.toFixed(1) + 'px) scale(' + Math.max(k, 0.4).toFixed(3) + ')';
    }
  }
  addEventListener('resize', fitGate);
  addEventListener('orientationchange', function () { setTimeout(fitGate, 120); });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', fitGate);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitGate);

  function closeGate() {
    offlineGateOpen = false;
    A.refreshLanguage = null;
    var el = document.getElementById('nxGate');
    if (el) el.remove();
    root.classList.remove('nx-gate');
  }
  function brand() {
    return '<div class="nxg-brand"><img src="assets/img/emblem.webp?v=4" alt=""><div class="nxg-name">NEXUS</div><div class="nxg-tag"><i></i><span>Your Study Zone</span><i></i></div><p class="nxg-lead">' + T.f0 + '</p><ul class="nxg-feat"><li>' + T.f1 + '</li><li>' + T.f2 + '</li><li>' + T.f3 + '</li></ul></div>';
  }
  function fld(name, type, ph, icon, ac, ltr, eye) {
    return '<label class="nxg-fld' + (eye ? ' has-eye' : '') + '"><span class="nxg-ic">' + icon + '</span><input name="' + name + '" type="' + type + '" placeholder=" " aria-label="' + ph + '" autocomplete="' + ac + '"' + (ltr ? ' class="ltr" autocapitalize="none" spellcheck="false"' : '') + ' maxlength="' + (type === 'password' ? 72 : (name === 'n' ? 254 : 60)) + '"><span class="nxg-lb">' + ph + '</span><i class="nxg-ul"></i>' + (eye ? '<button type="button" class="nxg-eye" data-eye="1" aria-label="' + T.show + '">' + IC.eye + '</button>' : '') + '</label>';
  }
  var coarse = function () { return window.matchMedia && matchMedia('(pointer:coarse)').matches; };

  function errText(e, mode) {
    var m = String(e ? (String(e.message || '') + ' ' + String(e.code || '')) : '');
    if (/otp_expired|token expired|expired otp/i.test(m)) return T.otpExpired;
    if (/invalid.*(otp|token)|otp.*invalid|token.*invalid|invalid_token/i.test(m)) return T.otpWrong;
    if (/email not confirmed|email_not_confirmed/i.test(m)) return T.confirmRequired;
    if (isNetworkError(e)) return T.net;
    if (/email_registered/.test(m)) return T.emailExists;
    if (/username_taken|name_taken|already registered|already been registered|duplicate|23505/i.test(m) || (e && e.code === '23505')) return T.taken;
    if (mode === 'login' || /invalid login/i.test(m)) return T.wrong;
    return /[\u0600-\u06FF]/.test(m) ? m : T.fail;
  }

  function openGate(o) {
    offlineGateOpen = false;
    o = o || {};
    var st = { signup: o.mode === 'signup', closable: !!o.closable, otp: false, otpEmail: '', resendUntil: 0, resendTimer: null, changedFromOtpEmail: '', formData: {} };
    var el = gateEl();
    el.onkeydown = function (e) { if (e.key === 'Escape' && st.closable) closeGate(); };

    function leave() {
      closeGate();
    }

    function saveForm() {
      var f = el.querySelector('#nxgF');
      if (!f) return;
      ['n', 'e', 'p', 'c'].forEach(function (name) {
        var field = f.querySelector('[name="' + name + '"]');
        if (field) st.formData[name] = field.value;
      });
      var terms = f.querySelector('[name="t"]');
      if (terms) st.formData.t = terms.checked;
    }

    function restoreForm() {
      var f = el.querySelector('#nxgF');
      if (!f) return;
      Object.keys(st.formData).forEach(function (name) {
        var field = f.querySelector('[name="' + name + '"]');
        if (!field) return;
        if (name === 't') field.checked = !!st.formData[name];
        else {
          field.value = st.formData[name];
          field.dispatchEvent(new Event('input', { bubbles: true }));
          field.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
    }

    A.refreshLanguage = function () { saveForm(); draw(); restoreForm(); };

    function draw() {
      el.setAttribute('dir', gl === 'ar' ? 'rtl' : 'ltr');
      el.setAttribute('lang', gl);
      if (st.otp) {
        el.innerHTML = '<div class="nxg-wrap is-signup">' + brand() + '<form class="nxg-card" id="nxgOtpF" novalidate><div class="nxg-pill"><span>' + T.otpTitle + '</span></div><p class="nxg-sub">' + T.otpHint + '</p><p style="margin:7px 0 10px;color:#2876c7;font-size:12px;line-height:1.6;text-align:center">' + T.otpSpam + '</p><p class="nxg-sub" dir="ltr">' + esc(st.otpEmail) + '</p><label class="nxg-fld"><span class="nxg-ic">' + IC.mail + '</span><input name="token" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="8" minlength="8" pattern="[0-9]{8}" placeholder=" " aria-label="' + T.otpCode + '" required><span class="nxg-lb">' + T.otpCode + '</span><i class="nxg-ul"></i></label><p class="nxg-err" id="nxgE" role="alert"></p><button class="nxg-btn" id="nxgOtpGo" type="submit"><span class="nxg-bt">' + T.otpVerify + '</span></button><div style="display:flex;align-items:center;justify-content:center;gap:9px;flex-wrap:wrap;margin-top:12px"><button class="nxg-link" id="nxgOtpResend" type="button">' + T.otpResend + '</button><span id="nxgOtpTimer" dir="ltr" style="font-size:12px;color:#78928a;min-width:38px;text-align:center">01:30</span></div><button class="nxg-link" id="nxgOtpChange" type="button">' + T.otpChangeEmail + '</button></form></div>';
        el.querySelector('#nxgOtpF').onsubmit = verifyCode;
        el.querySelector('#nxgOtpResend').onclick = resendCode;
        startResendCooldown();
        el.querySelector('#nxgOtpChange').onclick = function () { if (st.resendTimer) clearInterval(st.resendTimer); st.resendTimer = null; st.resendUntil = 0; st.changedFromOtpEmail = st.otpEmail; st.otp = false; st.signup = true; draw(); restoreForm(); var em = el.querySelector('input[name="e"]'); if (em) { em.value = st.otpEmail; em.dispatchEvent(new Event('input', { bubbles: true })); } };
        var otpInput = el.querySelector('input[name="token"]');
        otpInput.addEventListener('input', function () { otpInput.value = otpInput.value.replace(/\D/g, '').slice(0, 8); });
        fitGate(); setTimeout(fitGate, 80);
        var ti = el.querySelector('input[name="token"]');
        if (!coarse() && ti) ti.focus({ preventScroll: true });
        return;
      }
      var s = st.signup;
      el.innerHTML = '<div class="nxg-wrap' + (s ? ' is-signup' : '') + '">' + brand() +
        '<form class="nxg-card" id="nxgF" novalidate aria-label="' + (s ? T.pSignup : T.pLogin) + '">' +
        '<div class="nxg-tabs" role="tablist"><button type="button" role="tab" class="nxg-tab" data-m="login" aria-selected="' + (!s) + '">' + T.pLogin + '</button><button type="button" role="tab" class="nxg-tab" data-m="signup" aria-selected="' + s + '">' + T.toSignup + '</button></div>' +
        fld('n', 'text', s ? T.user : T.loginId, IC.user, 'username', false, false) +
        (s ? fld('e', 'email', T.mail, IC.mail, 'email', true, false) : '') +
        fld('p', 'password', T.pass, IC.lock, s ? 'new-password' : 'current-password', true, true) +
        (s ? fld('c', 'password', T.pass2, IC.lock, 'new-password', true, true) : '') +
        (s ? '<label class="nxg-terms"><input type="checkbox" name="t"><span>' + T.terms + '</span></label>' : '') +
        '<p class="nxg-err" id="nxgE" role="alert"></p>' +
        '<button class="nxg-btn" id="nxgGo" type="submit"><span class="nxg-bt">' + (s ? T.create : T.go) + '</span><span class="nxg-ar" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M16.172 11 10.808 5.636l1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z" fill="currentColor"/></svg></span></button>' +
        '<div class="nxg-or">' + T.or + '</div>' +
        '<button class="nxg-btn nxg-ghost" id="nxgG" type="button">' + IC.google + '<span>' + (s ? T.google : T.googleIn) + '</span></button>' +
        '<div class="nxg-sw"><span>' + (s ? T.haveAcc : T.noAcc) + '</span><button type="button" id="nxgTg">' + (s ? T.toLogin : T.toSignup) + '</button></div>' +
        (st.closable ? '<button type="button" class="nxg-link" id="nxgLv">' + T.cancel + '</button>' : '') +
        '</form></div>';
      var f = el.querySelector('#nxgF');
      var emailField = f.querySelector('input[name="e"]');
      if (emailField) emailField.required = true;
      f.onsubmit = submit;
      el.querySelector('#nxgTg').onclick = function () { saveForm(); st.signup = !st.signup; draw(); restoreForm(); };
      Array.prototype.forEach.call(el.querySelectorAll('.nxg-tab'), function (b) {
        b.onclick = function () { var m = b.getAttribute('data-m') === 'signup'; if (m !== st.signup) { saveForm(); st.signup = m; draw(); restoreForm(); } };
      });
      el.querySelector('#nxgG').onclick = google;
      var lv = el.querySelector('#nxgLv');
      if (lv) lv.onclick = leave;
      Array.prototype.forEach.call(el.querySelectorAll('[data-eye]'), function (b) {
        b.onclick = function () { var i = b.parentNode.querySelector('input'); i.type = i.type === 'password' ? 'text' : 'password'; };
      });
      fitGate(); setTimeout(fitGate, 80); setTimeout(fitGate, 450);
      if (!coarse()) { var first = f.querySelector('input'); if (first) first.focus({ preventScroll: true }); }
    }

    async function google() {
      var err = el.querySelector('#nxgE');
      err.textContent = '';
      if (!A.sb && sbWait) { try { await sbWait; } catch (x) {} }
      if (!A.sb) { err.textContent = T.net; return; }
      try {
        var r = await A.sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
        if (r.error) throw r.error;
      } catch (e) {
        err.textContent = /failed to fetch|network/i.test(String(e && e.message)) ? T.net : T.eGoogle;
      }
    }

    function startResendCooldown() {
      if (st.resendTimer) clearInterval(st.resendTimer);
      if (arguments.length && arguments[0] === true || !st.resendUntil || st.resendUntil <= Date.now()) st.resendUntil = Date.now() + 90000;
      var b = el.querySelector('#nxgOtpResend'), t = el.querySelector('#nxgOtpTimer');
      function tick() {
        var left = Math.max(0, st.resendUntil - Date.now());
        if (b) { b.disabled = left > 0; b.style.color = left > 0 ? '#244b40' : ''; b.style.fontWeight = left > 0 ? '700' : ''; }
        if (t) {
          var seconds = Math.ceil(left / 1000);
          t.textContent = String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
        }
        if (!left && st.resendTimer) { clearInterval(st.resendTimer); st.resendTimer = null; }
      }
      tick();
      st.resendTimer = setInterval(tick, 250);
    }

    async function verifyCode(ev) {
      ev.preventDefault();
      var form = ev.target, input = form.querySelector('input[name="token"]');
      var token = String(input.value || '').replace(/\D/g, '');
      var err = el.querySelector('#nxgE'), btn = el.querySelector('#nxgOtpGo');
      if (!/^\d{8}$/.test(token)) { err.classList.remove('is-info'); err.textContent = T.otpBad; return; }
      btn.disabled = true; btn.classList.add('is-load'); err.textContent = '';
      try {
        var v = await A.sb.auth.verifyOtp({ email: st.otpEmail, token: token, type: 'signup' });
        if (v.error) throw v.error;
        if (!v.data || !v.data.session || !v.data.user) throw new Error('Verification did not create a session');
        A.session = v.data.session;
        A.profile = await ensureProfile(v.data.user);
        if (!A.profile) throw new Error('profile');
        st.otp = false;
        await finishLogin();
      } catch (e) {
        err.classList.remove('is-info');
        err.textContent = errText(e, 'signup');
        btn.disabled = false; btn.classList.remove('is-load');
      }
    }

    async function resendCode() {
      var b = el.querySelector('#nxgOtpResend'), err = el.querySelector('#nxgE');
      if (b && b.disabled) return;
      b.disabled = true; err.textContent = ''; err.classList.remove('is-info');
      try {
        var r = await A.sb.auth.resend({ type: 'signup', email: st.otpEmail });
        if (r.error) throw r.error;
        err.textContent = T.otpSent; err.classList.add('is-info');
        startResendCooldown(true);
      } catch (e) {
        err.classList.remove('is-info'); err.textContent = errText(e, 'signup');
        b.disabled = false;
      }
    }

    async function submit(ev) {
      ev.preventDefault();
      var f = ev.target, s = st.signup, err = el.querySelector('#nxgE'), btn = el.querySelector('#nxgGo');
      saveForm();
      var name = clean(f.n.value), loginId = String(f.n.value || '').trim(), pass = f.p.value;
      var bad = function (m) { err.textContent = m; };
      err.textContent = '';
      if (s ? name.length < 2 : loginId.length < 2) return bad(T.eName);
      if (pass.length < 6) return bad(T.ePass);
      var em = '';
      if (s) {
        if (pass !== f.c.value) return bad(T.eMatch);
        em = String(f.e.value || '').trim().toLowerCase();
        if (!em || em.indexOf('@') < 1 || em.lastIndexOf('.') < em.indexOf('@') + 2 || em.indexOf(' ') > -1) return bad(T.eMail);
        if (st.changedFromOtpEmail && em === st.changedFromOtpEmail.toLowerCase()) { st.otp = true; draw(); return; }
        if (!f.t.checked) return bad(T.eTerms);
      } else if (loginId.indexOf('@') > -1 && (loginId.indexOf('@') < 1 || loginId.lastIndexOf('.') < loginId.indexOf('@') + 2 || loginId.indexOf(' ') > -1)) {
        return bad(T.eMail);
      }
      if (!A.sb && sbWait) { btn.classList.add('is-load'); try { await sbWait; } catch (x) {} btn.classList.remove('is-load'); }
      if (!A.sb) return bad(T.net);
      var k = keyOf(name), ok = false, pending = false;
      btn.disabled = true; btn.classList.add('is-load'); busy = true;
      try {
        if (s) {
          var nameCheck = await A.sb.rpc('nexus_username_taken', { p_handle: k.handle });
          if (nameCheck.error) throw nameCheck.error;
          if (nameCheck.data === true) throw new Error('username_taken');
          var r = await A.sb.auth.signUp({ email: em, password: pass, options: { emailRedirectTo: location.origin + location.pathname, data: { display_name: name, handle: k.handle } } });
          if (r.error) throw r.error;
          if (r.data && r.data.user && Array.isArray(r.data.user.identities) && r.data.user.identities.length === 0) throw new Error('email_registered');
          if (!r.data.session) {
            pending = true;
            st.otpEmail = em;
          } else {
            A.session = r.data.session;
            A.profile = await ensureProfile(r.data.user);
            if (!A.profile) throw new Error('profile');
            ok = true;
          }
        } else {
          var loginEmail = loginId.toLowerCase();
          if (loginId.indexOf('@') < 0) {
            var lookup = await A.sb.rpc('nexus_login_email', { p_handle: keyOf(loginId).handle, p_password: pass });
            if (lookup.error) throw lookup.error;
            if (!lookup.data) throw new Error('invalid login');
            loginEmail = lookup.data;
          }
          var l = await A.sb.auth.signInWithPassword({ email: loginEmail, password: pass });
          if (l.error) throw l.error;
          A.session = l.data.session;
          A.profile = await ensureProfile(l.data.user);
          if (!A.profile) throw new Error('profile');
          ok = true;
        }
      } catch (e) {
        bad(errText(e, s ? 'signup' : 'login'));
      } finally {
        busy = false;
        btn.disabled = false; btn.classList.remove('is-load');
      }
      if (pending) { st.otp = true; draw(); }
      if (ok) await finishLogin();
    }
    draw();
  }

  function openOfflineGate() {
    offlineGateOpen = true;
    var el = gateEl();
    el.onkeydown = null;
    A.refreshLanguage = function () { draw(); };
    function draw() {
      el.setAttribute('dir', gl === 'ar' ? 'rtl' : 'ltr');
      el.setAttribute('lang', gl);
      el.innerHTML = '<div class="nxg-wrap">' + brand() +
        '<div class="nxg-card" style="align-items:center;text-align:center">' +
        '<div class="nxg-pill">' + IC.wifiOff + '<span>' + T.offTitle + '</span></div>' +
        '<p class="nxg-sub">' + T.offDesc + '</p>' +
        '<p class="nxg-err" id="nxgE" role="alert"></p>' +
        '<button class="nxg-btn" id="nxgRetry" type="button"><span class="nxg-bt">' + T.retry + '</span></button>' +
        '<button class="nxg-btn nxg-ghost" id="nxgGuest" type="button"><span>' + T.useOffline + '</span></button>' +
        '</div></div>';
      el.querySelector('#nxgRetry').onclick = async function (ev) {
        var b = ev.currentTarget, err = el.querySelector('#nxgE');
        b.disabled = true; b.classList.add('is-load'); err.textContent = '';
        try {
          await connect();
          A.failed = false;
          renderAccount();
        } catch (e) {
          err.textContent = isNetworkError(e) ? T.stillOffline : T.fail;
          b.disabled = false; b.classList.remove('is-load');
        }
      };
      el.querySelector('#nxgGuest').onclick = function () {
        offlineGateOpen = false;
        A.failed = false;
        ss.set(GUEST_KEY, '1');
        var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.classList.add('is-out');
        setTimeout(closeGate, reduce ? 0 : 650);
      };
      fitGate(); setTimeout(fitGate, 80); setTimeout(fitGate, 450);
    }
    draw();
  }

  function photoStep(name, presetImg) {
    return new Promise(function (resolve) {
      var el = gateEl();
      var letter = (name || 'N').trim().charAt(0).toUpperCase() || 'N';
      el.onkeydown = null;
      el.innerHTML = '<div class="nxg-wrap">' + brand() +
        '<div class="nxg-card">' +
        '<div class="nxg-pill">' + IC.camera + '<span>' + T.pPhoto + '</span></div>' +
        '<p class="nxg-hi">' + esc(T.hi.replace('{n}', name)) + '</p>' +
        '<p class="nxg-sub">' + T.photoSub + '</p>' +
        '<div class="nxg-crop" id="nxgCr"><canvas width="480" height="480"></canvas><div class="nxg-ph">' + esc(letter) + '</div></div>' +
        '<input class="nxg-zoom" id="nxgZ" type="range" min="1" max="3" step="0.01" value="1" aria-label="' + T.zoom + '">' +
        '<p class="nxg-drag" id="nxgD">' + T.drag + '</p>' +
        '<input id="nxgFile" type="file" accept="image/*" hidden>' +
        '<p class="nxg-err" id="nxgE" role="alert"></p>' +
        '<button class="nxg-btn nxg-ghost" id="nxgPick" type="button">' + IC.camera + '<span>' + T.pick + '</span></button>' +
        '<button class="nxg-btn" id="nxgSave" type="button" disabled><span>' + T.save + '</span></button>' +
        '<button class="nxg-link" id="nxgSkip" type="button">' + T.skip + '</button>' +
        '</div></div>';
      fitGate(); setTimeout(fitGate, 80); setTimeout(fitGate, 450);
      var cr = el.querySelector('#nxgCr'), cv = cr.querySelector('canvas'), cx = cv.getContext('2d');
      var zm = el.querySelector('#nxgZ'), dg = el.querySelector('#nxgD'), file = el.querySelector('#nxgFile');
      var pick = el.querySelector('#nxgPick'), save = el.querySelector('#nxgSave'), skip = el.querySelector('#nxgSkip'), err = el.querySelector('#nxgE');
      var st = { img: null, x: 0, y: 0, z: 1 };

      function clamp() {
        var half = Math.min(st.img.naturalWidth, st.img.naturalHeight) / st.z / 2;
        st.x = Math.min(Math.max(st.x, half), st.img.naturalWidth - half);
        st.y = Math.min(Math.max(st.y, half), st.img.naturalHeight - half);
      }
      function paint(ctx, size) {
        var b = size / Math.min(st.img.naturalWidth, st.img.naturalHeight) * st.z;
        clamp();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size, size);
        ctx.drawImage(st.img, size / 2 - st.x * b, size / 2 - st.y * b, st.img.naturalWidth * b, st.img.naturalHeight * b);
      }
      function setImg(img) {
        st.img = img; st.x = img.naturalWidth / 2; st.y = img.naturalHeight / 2; st.z = 1; zm.value = 1;
        cr.classList.add('has-img'); zm.classList.add('on'); dg.classList.add('on');
        save.disabled = false;
        pick.querySelector('span').textContent = T.pickOther;
        paint(cx, cv.width);
      }
      if (presetImg) setImg(presetImg);

      var drag = null;
      cv.onpointerdown = function (e) { if (!st.img) return; drag = { x: e.clientX, y: e.clientY }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} };
      cv.onpointermove = function (e) {
        if (!drag || !st.img) return;
        var k = cv.width / cv.clientWidth, b = cv.width / Math.min(st.img.naturalWidth, st.img.naturalHeight) * st.z;
        st.x -= (e.clientX - drag.x) * k / b;
        st.y -= (e.clientY - drag.y) * k / b;
        drag = { x: e.clientX, y: e.clientY };
        paint(cx, cv.width);
      };
      cv.onpointerup = cv.onpointercancel = function () { drag = null; };
      zm.oninput = function () { st.z = parseFloat(zm.value) || 1; paint(cx, cv.width); };
      pick.onclick = function () { file.click(); };
      file.onchange = async function () {
        var f = file.files && file.files[0];
        file.value = '';
        if (!f) return;
        err.textContent = '';
        if (!/^image\//.test(f.type)) { err.textContent = T.eImg; return; }
        var url = URL.createObjectURL(f);
        var img = await loadImg(url, false);
        URL.revokeObjectURL(url);
        if (!img) { err.textContent = T.eImg; return; }
        setImg(img);
      };
      save.onclick = function () {
        if (!st.img) return;
        save.disabled = true; save.classList.add('is-load');
        var out = document.createElement('canvas');
        out.width = out.height = 320;
        paint(out.getContext('2d'), 320);
        var d = out.toDataURL('image/jpeg', 0.86);
        if (d.length > 150000) d = out.toDataURL('image/jpeg', 0.7);
        resolve(d);
      };
      skip.onclick = function () { resolve(null); };
      if (!coarse()) pick.focus();
    });
  }

  function leaveToSite() {
    ss.set('nx.arrive', '1');
    var el = document.getElementById('nxGate');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (el) el.classList.add('is-out');
    return new Promise(function (ok) { setTimeout(ok, el && !reduce ? 720 : 0); });
  }

  async function finishLogin() {
    var u = A.session.user, p = A.profile;
    if (!p.avatar && !ls.get(PHOTO_DONE + u.id)) {
      var preset = null;
      var m = u.user_metadata || {};
      var pu = m.avatar_url || m.picture;
      if (pu && /^https:\/\//.test(pu)) preset = await loadImg(pu, true);
      var res = await photoStep(p.name, preset);
      if (res) {
        try { await A.sb.from('profiles').update({ avatar: res }).eq('id', u.id); } catch (e) {}
        A.profile = Object.assign({}, p, { avatar: res });
      }
      ls.set(PHOTO_DONE + u.id, '1');
    }
    applyToSite(A.profile);
    await leaveToSite();
    location.reload();
  }

  A.open = function (o) {
    o = o || {};
    if (!A.enabled || !A.sb) return;
    openGate({ mode: o.mode === 'signup' ? 'signup' : 'login', closable: true });
  };

  var sbWait = null, hooked = false;

  async function connect() {
    if (!sbWait) {
      sbWait = (async function () {
        await loadSupabase();
        if (!A.sb) A.sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true, autoRefreshToken: true } });
      })().catch(function (e) { sbWait = null; throw e; });
    }
    await sbWait;
    var r = await A.sb.auth.getSession();
    var session = r.data && r.data.session;
    if (!session) session = await restoreSession();
    if (!session && r.error && hasStored()) throw new Error('failed to fetch');
    if (!hooked) {
      hooked = true;
      A.sb.auth.onAuthStateChange(function (ev, s) {
        if (busy) return;
        if (ev !== 'SIGNED_OUT') { if (s) { A.session = s; keepSession(s); } return; }
        if (!A.session || manualOut) return;
        // Run outside the callback: calling auth methods inside it can deadlock supabase-js
        setTimeout(async function () {
          try {
            var restored = await restoreSession();
            if (restored) { A.session = restored; return; }
          } catch (e) { openOfflineGate(); return; }
          A.session = null; A.profile = null; ls.del(APPLIED);
          emit();
          openGate({ mode: 'login' });
        }, 0);
      });
    }
    cleanUrl();
    if (session) {
      ss.del(GUEST_KEY);
      A.session = session;
      keepSession(A.session);
      if (await accountDeleted()) { await removeDeletedAccount(); return new Promise(function () {}); }
      // Ask the browser not to evict the saved login when storage runs low
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {}
      A.profile = await ensureProfile(A.session.user);
      if (!A.profile) throw new Error('profile');
      if (ls.get(APPLIED) !== A.session.user.id) {
        await finishLogin();
        return new Promise(function () {});
      }
      A.failed = false;
      closeGate();
      return;
    }
    if (offlineGateOpen || !document.getElementById('nxGate')) openGate({ mode: 'login' });
  }

  A.ready = (async function () {
    if (!A.enabled) { root.classList.remove('nx-gate'); return; }
    var guestFlag = ss.get(GUEST_KEY) === '1';
    if (root.classList.contains('nx-gate') && !guestFlag) openGate({ mode: 'login' });
    await connect();
  })().catch(function (e) {
    A.failed = true;
    A.session = null;
    A.profile = null;
    if (retryableError(e)) openOfflineGate();
    else {
      openGate({ mode: 'login' });
      var msg = document.getElementById('nxgE');
      if (msg) msg.textContent = T.fail;
    }
  });

  addEventListener('online', function () {
    // the "no connection" window is open: try again by itself as soon as the network is back
    var rb = offlineGateOpen && document.getElementById('nxgRetry');
    if (rb && !rb.disabled) { rb.click(); return; }
    if (offlineGateOpen || A.failed || (ss.get(GUEST_KEY) === '1' && !A.session)) A.reconnect();
  });

  A.reconnect = async function () {
    try {
      await connect();
      A.failed = false;
      renderAccount();
      return true;
    } catch (e) {
      A.failed = true;
      return false;
    }
  };

  function renderAccount() {
    var c = document.getElementById('nxAccount'); if (!c) return;
    var p = A.profile, ok = !!(A.session && p);
    c.innerHTML = '<div class="set-hd"><span class="set-ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg></span><div><h3>' + ts('accT') + '</h3><p>' + ts(ok ? 'accOn' : 'accOff') + '</p></div></div>' +
      (!A.enabled || A.failed ? '' : ok
        ? '<div class="fld"><span>' + esc(p.name) + '</span><button class="btn ghost" type="button" id="nxaOut">' + ts('out') + '</button></div>'
        : '<div class="fld"><span>' + ts('accHint') + '</span><button class="btn ghost" type="button" id="nxaIn">' + ts('tLogin') + '</button></div>');
    var o = c.querySelector('#nxaOut'), i = c.querySelector('#nxaIn');
    if (o) o.onclick = function () { A.signOut(); };
    if (i) i.onclick = function () { A.open({ mode: 'login', from: 'settings' }); };
  }

  new MutationObserver(function () { renderAccount(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  renderAccount();
  A.ready.then(function () { renderAccount(); });
})();
