(function () {
  'use strict';

  var VISIBLE_POLL_MS = 2500;
  var HIDDEN_POLL_MS = 6000;
  var lastPollAt = 0;
  var lastTickAt = 0;
  var cachedPoll = null;
  var nativeFetch = window.fetch.bind(window);
  var nativeSetInterval = window.setInterval.bind(window);

  window.setInterval = function (callback, delay) {
    var safeDelay = delay === 200 || delay === 400 ? 1000 : delay;
    return nativeSetInterval(callback, safeDelay);
  };

  function inKahroba() {
    return !!document.getElementById('kbTm');
  }

  function jsonResponse(text, status) {
    return new Response(text, {
      status: status || 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  function requestMeta(input, init) {
    var url = typeof input === 'string' ? input : input && input.url;
    var body = init && init.body;
    var payload = null;
    try { payload = body ? JSON.parse(body) : null; } catch (_) {}
    return { url: String(url || ''), payload: payload };
  }

  window.fetch = function (input, init) {
    var meta = requestMeta(input, init);
    if (!inKahroba()) return nativeFetch(input, init);

    var isPoll = /\/rest\/v1\/rpc\/kb_poll(?:\?|$)/.test(meta.url);
    var isTick = /\/functions\/v1\/kb(?:\?|$)/.test(meta.url) && meta.payload && meta.payload.op === 'tick';
    if (!isPoll && !isTick) return nativeFetch(input, init);

    var now = Date.now();
    var floor = document.hidden ? HIDDEN_POLL_MS : VISIBLE_POLL_MS;
    if (isPoll && cachedPoll && now - lastPollAt < floor) {
      return Promise.resolve(jsonResponse(cachedPoll.text, cachedPoll.status));
    }
    if (isTick && now - lastTickAt < floor) {
      return Promise.resolve(jsonResponse(JSON.stringify({ ok: true, status: 'play' })));
    }

    if (isPoll) lastPollAt = now;
    if (isTick) lastTickAt = now;
    return nativeFetch(input, init).then(function (response) {
      if (!isPoll) return response;
      return response.clone().text().then(function (text) {
        cachedPoll = { text: text, status: response.status };
        lastPollAt = Date.now();
        return response;
      });
    });
  };

  function updateLowPowerMode() {
    document.documentElement.classList.toggle('mb-kb-low-power', inKahroba());
  }

  document.addEventListener('visibilitychange', updateLowPowerMode);
  new MutationObserver(updateLowPowerMode).observe(document.documentElement, { childList: true, subtree: true });
  updateLowPowerMode();
}());
