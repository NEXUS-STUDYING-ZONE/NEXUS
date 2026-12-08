(function () {
  'use strict';
  var KEY = 'nx.chat.on';
  var GAP = 900;
  var IDLE = 12000;
  var root = document.documentElement;
  var stage = 0;
  var count = 0;
  var tGap = 0;
  var tIdle = 0;

  function isOn() {
    return root.classList.contains('nx-chat-on');
  }

  function setOn(on) {
    try {
      localStorage.setItem(KEY, on ? '1' : '0');
    } catch (e) {}
    root.classList.toggle('nx-chat-on', on);
    if (window.NXCHAT) window.NXCHAT.set(on);
    if (!on && location.hash.indexOf('#/chat') === 0) location.hash = '#/home';
    try {
      if (navigator.vibrate) navigator.vibrate(25);
    } catch (e) {}
  }

  function guard() {
    if (!isOn() && location.hash.indexOf('#/chat') === 0) location.replace('#/home');
  }

  function reset() {
    stage = 0;
    count = 0;
    clearTimeout(tGap);
    clearTimeout(tIdle);
  }

  function arm() {
    clearTimeout(tIdle);
    tIdle = setTimeout(reset, IDLE);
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

  function settle(need, next) {
    clearTimeout(tGap);
    tGap = setTimeout(function () {
      if (count === need) next();else reset();
    }, GAP);
  }

  function sideVisible() {
    var el = document.querySelector('.side-profile');
    return !!(el && el.getClientRects().length);
  }

  function bottomHit(t) {
    return sideVisible() ? t.closest('.side-profile') : t.closest('.hm-st.s3');
  }

  function bottomFlash() {
    return sideVisible() ? document.getElementById('sideName') : document.querySelector('.hm-st.s3');
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;

    if (t.closest('.hm-st.s1')) {
      if (stage !== 0) reset();
      count++;
      settle(5, function () {
        stage = 1;
        count = 0;
        flash(document.getElementById('uname'));
        arm();
      });
      return;
    }

    if (stage === 1 && t.closest('.top a.user')) {
      e.preventDefault();
      e.stopImmediatePropagation();
      clearTimeout(tIdle);
      count++;
      settle(4, function () {
        stage = 2;
        count = 0;
        flash(bottomFlash());
        arm();
      });
      return;
    }

    if (stage === 2) {
      if (t.closest('.top a.user')) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      if (bottomHit(t)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        clearTimeout(tIdle);
        count++;
        settle(3, function () {
          reset();
          setOn(!isOn());
        });
        return;
      }
    }
  }, true);

  addEventListener('hashchange', guard);
  guard();
})();

(function () {
  try {
    localStorage.removeItem('nx.web.on');
    localStorage.removeItem('nx.web.links');
    document.documentElement.classList.remove('nx-web-on');
  } catch (e) {}
  ['assets/js/calc-float.js?v=2', 'assets/js/pdf-tabs.js?v=7'].forEach(function (src) {
    var s = document.createElement('script');
    s.src = src;
    s.async = true;
    document.head.appendChild(s);
  });
})();
