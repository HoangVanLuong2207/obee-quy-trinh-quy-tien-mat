(function () {
  var KEY = 'qtm-demo';
  var st = window.__QTM, REC = window.__QTM_REC || [];
  var marks = REC.filter(function (x) { return x.mark; });
  var isMut = function (x) { return x.m && x.m !== 'GET' && !/heartbeat|\/activity\//.test(x.p); };
  function segEnd(i) { for (var k = i + 1; k < REC.length; k++) if (isMut(REC[k]) || (REC[k].mark && REC[k].user !== REC[i].user)) return k - 1; return REC.length - 1; }
  function save() { sessionStorage.setItem(KEY, JSON.stringify(st)); }

  if (st.jump) {
    var mk = marks.filter(function (x) { return x.mark === st.step; })[0] || marks[0];
    st.step = mk.mark; st.user = mk.user; st.pos = segEnd(mk.i); st.jump = false; save();
    Object.keys(localStorage).forEach(function (k) { if (/^obee-vben|REMEMBER_ME|last-login/.test(k)) localStorage.removeItem(k); });
    Object.keys(mk.ls).forEach(function (k) { localStorage.setItem(k, mk.ls[k]); });
    var r = mk.route.replace(/^\/#/, '');
    if (location.hash.slice(1) !== r) location.replace(location.pathname + '#' + r);
  }

  // Đồng hồ của demo chạy từ lúc ghi, để ngày mặc định và kỳ báo cáo luôn khớp dữ liệu.
  var T0 = 0;
  REC.forEach(function (x) { if (x.b && (x.i <= st.pos || !T0)) (x.b.match(/"(?:created_at|updated_at|submitted_at|acted_at)":"[^"]+"/g) || []).forEach(function (s) { var v = Date.parse(s.split('":"')[1].slice(0, -1)); if (v > T0) T0 = v; }); });
  if (T0) {
    var RealDate = Date, shift = T0 + 60000 - RealDate.now();
    var DemoDate = function () { var a = arguments; if (!new.target) return new RealDate(RealDate.now() + shift).toString(); return Reflect.construct(RealDate, a.length ? a : [RealDate.now() + shift], new.target); };
    DemoDate.prototype = RealDate.prototype; Object.setPrototypeOf(DemoDate, RealDate); DemoDate.now = function () { return RealDate.now() + shift; }; DemoDate.UTC = RealDate.UTC; DemoDate.parse = RealDate.parse;
    RealDate.prototype.constructor = DemoDate; window.Date = DemoDate;
  }

  function find(m, path, q) {
    var mine = REC.filter(function (x) { return x.m && x.user === st.user; });
    if (m === 'GET') {
      var tries = [function (x) { return x.m === m && x.p === path && x.q === q; }, function (x) { return x.m === m && x.p === path; }];
      for (var t = 0; t < tries.length; t++) {
        var hit = mine.filter(tries[t]);
        if (!hit.length) hit = REC.filter(function (x) { return x.m && tries[t](x); });
        if (!hit.length) continue;
        var before = hit.filter(function (x) { return x.i <= st.pos; });
        return before.length ? before[before.length - 1] : hit[0];
      }
      return null;
    }
    if (/heartbeat|\/activity\//.test(path)) return { s: 204, b: '', ct: '' };
    var next = mine.filter(function (x) { return x.i > (st.done || -1) && x.m === m && x.p === path; })[0];
    if (!next) return null;
    st.done = next.i; st.pos = Math.max(st.pos, segEnd(next.i)); save();
    return next;
  }
  function answer(method, url) {
    var u = new URL(url, location.href);
    var path = u.pathname.replace(/^.*?(\/(api|sanctum|broadcasting)\/)/, '$1');
    if (/^\/sanctum\//.test(path)) return { s: 204, b: '', ct: '' };
    if (/^\/broadcasting\//.test(path)) return { s: 403, b: '{}', ct: 'application/json' };
    var hit = find(method, path, u.search);
    if (hit) return hit;
    console.warn('[demo] chưa ghi', method, path + u.search);
    return { s: method === 'GET' ? 404 : 409, ct: 'application/problem+json', b: JSON.stringify({ type: 'about:blank', title: 'Demo', status: method === 'GET' ? 404 : 409, detail: 'Bản demo chỉ đi theo luồng đã ghi; thao tác này không có trong luồng.' }) };
  }
  var MATCH = /\/(api|sanctum|broadcasting)\//;
  function bodyOf(r, type) {
    if (r.b64) { var bin = atob(r.b64), a = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return type === 'arraybuffer' ? a.buffer : new Blob([a], { type: r.ct }); }
    if (type === 'blob') return new Blob([r.b || ''], { type: r.ct });
    if (type === 'json') { try { return JSON.parse(r.b); } catch (e) { return null; } }
    return r.b || '';
  }

  var RealXHR = window.XMLHttpRequest;
  function FakeXHR() {
    var real = new RealXHR(), self = this, fake = false, method, url, headers = {}, listeners = {}, res = null;
    this.readyState = 0; this.status = 0; this.statusText = ''; this.responseType = ''; this.timeout = 0; this.withCredentials = false;
    this.upload = { addEventListener: function () {}, removeEventListener: function () {} };
    function fire(type) {
      var ev = { type: type, target: self, currentTarget: self, lengthComputable: false, loaded: 0, total: 0 };
      if (typeof self['on' + type] === 'function') self['on' + type](ev);
      (listeners[type] || []).forEach(function (f) { f.call(self, ev); });
    }
    this.addEventListener = function (t, f) { if (fake) (listeners[t] = listeners[t] || []).push(f); else real.addEventListener(t, f); };
    this.removeEventListener = function (t, f) { listeners[t] = (listeners[t] || []).filter(function (g) { return g !== f; }); real.removeEventListener(t, f); };
    this.open = function (m, u) {
      method = String(m).toUpperCase(); url = String(u); fake = MATCH.test(url);
      if (!fake) {
        real.open.apply(real, arguments);
        ['readystatechange', 'load', 'loadend', 'error', 'abort', 'timeout', 'progress', 'loadstart'].forEach(function (t) {
          real.addEventListener(t, function () {
            ['readyState', 'status', 'statusText', 'responseURL'].forEach(function (k) { self[k] = real[k]; });
            if (real.readyState === 4) { self.response = real.response; if (real.responseType === '' || real.responseType === 'text') self.responseText = real.responseText; }
            if (typeof self['on' + t] === 'function') self['on' + t]({ type: t, target: self });
          });
        });
        listeners = {};
        return;
      }
      self.readyState = 1;
    };
    this.setRequestHeader = function (k, v) { if (fake) headers[k] = v; else real.setRequestHeader(k, v); };
    this.getAllResponseHeaders = function () { return fake ? (res ? 'content-type: ' + (res.ct || 'application/json') + '\r\n' : '') : real.getAllResponseHeaders(); };
    this.getResponseHeader = function (k) { return fake ? (/content-type/i.test(k) && res ? res.ct : null) : real.getResponseHeader(k); };
    this.overrideMimeType = function () {};
    this.abort = function () { if (!fake) return real.abort(); res = null; fire('abort'); fire('loadend'); };
    this.send = function (body) {
      if (!fake) { real.responseType = self.responseType; real.timeout = self.timeout; real.withCredentials = self.withCredentials; return real.send(body); }
      setTimeout(function () {
        res = answer(method, url);
        self.status = res.s; self.statusText = String(res.s); self.responseURL = url;
        self.response = bodyOf(res, self.responseType);
        if (self.responseType === '' || self.responseType === 'text') self.responseText = self.response;
        self.readyState = 4;
        fire('readystatechange'); fire('load'); fire('loadend');
      }, 120 + Math.random() * 180);
    };
  }
  window.XMLHttpRequest = FakeXHR;

  var realFetch = window.fetch;
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : input.url;
    if (!MATCH.test(url)) return realFetch.apply(this, arguments);
    var method = ((init && init.method) || (input.method) || 'GET').toUpperCase();
    var r = answer(method, url);
    return new Promise(function (ok) { setTimeout(function () { ok(new Response(r.s === 204 ? null : bodyOf(r, 'blob'), { status: r.s, headers: { 'content-type': r.ct || 'application/json' } })); }, 150); });
  };
  window.WebSocket = function () { var w = { readyState: 3, send: function () {}, close: function () {}, addEventListener: function () {}, removeEventListener: function () {} }; return w; };
  window.WebSocket.CONNECTING = 0; window.WebSocket.OPEN = 1; window.WebSocket.CLOSING = 2; window.WebSocket.CLOSED = 3;

  window.__QTM_GO = function (step) { st.step = step; st.jump = true; save(); location.reload(); };
  window.__QTM_INFO = function () { return { tl: st.tl, step: st.step, user: st.user, pos: st.pos, marks: marks.map(function (x) { return x.mark; }) }; };
  addEventListener('message', function (e) { if (e.data && e.data.qtmGo) { st.tl = e.data.qtmGo.tl || st.tl; st.step = e.data.qtmGo.step; st.jump = true; save(); location.reload(); } });
})();
