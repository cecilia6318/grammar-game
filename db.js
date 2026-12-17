// 공통 데이터 계층: Firebase Realtime Database 또는 체험 모드(localStorage)
(function () {
  const cfg = window.FIREBASE_CONFIG || {};
  const useFirebase = !!(cfg.apiKey && cfg.databaseURL && window.firebase);

  if (useFirebase) {
    firebase.initializeApp(cfg);
    const db = firebase.database();
    let offset = 0;
    db.ref(".info/serverTimeOffset").on("value", (s) => { offset = s.val() || 0; });
    window.GameDB = {
      mode: "firebase",
      now: () => Date.now() + offset,
      ref(path) {
        const r = db.ref(path);
        return {
          on(cb) { const h = (s) => cb(s.val()); r.on("value", h); return () => r.off("value", h); },
          get: () => r.get().then((s) => s.val()),
          set: (v) => r.set(v),
          update: (o) => r.update(o),
          remove: () => r.remove(),
          transaction: (fn) => r.transaction(fn).then((res) => ({ committed: res.committed, value: res.snapshot.val() })),
        };
      },
    };
    return;
  }

  // ---------- 체험 모드 ----------
  const KEY = "grammar-game-db";
  const listeners = new Set();
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const parts = (p) => p.split("/").filter(Boolean);
  const getAt = (t, p) => parts(p).reduce((o, k) => (o == null ? undefined : o[k]), t);
  function putAt(t, p, v) {
    const ks = parts(p); let o = t;
    for (let i = 0; i < ks.length - 1; i++) {
      if (typeof o[ks[i]] !== "object" || o[ks[i]] === null) o[ks[i]] = {};
      o = o[ks[i]];
    }
    const last = ks[ks.length - 1];
    if (v === null || v === undefined) delete o[last]; else o[last] = v;
  }
  function fire() {
    const t = read();
    listeners.forEach((l) => {
      const v = getAt(t, l.p); const s = JSON.stringify(v === undefined ? null : v);
      if (s !== l.last) { l.last = s; l.cb(JSON.parse(s)); }
    });
  }
  const write = (t) => { localStorage.setItem(KEY, JSON.stringify(t)); fire(); };
  window.addEventListener("storage", (e) => { if (e.key === KEY) fire(); });
  window.GameDB = {
    mode: "local",
    now: () => Date.now(),
    ref(p) {
      return {
        on(cb) { const l = { p, cb, last: undefined }; listeners.add(l); setTimeout(fire, 0); return () => listeners.delete(l); },
        get() { const v = getAt(read(), p); return Promise.resolve(v === undefined ? null : JSON.parse(JSON.stringify(v))); },
        set(v) { const t = read(); putAt(t, p, v); write(t); return Promise.resolve(); },
        update(o) { const t = read(); for (const k in o) putAt(t, p + "/" + k, o[k]); write(t); return Promise.resolve(); },
        remove() { const t = read(); putAt(t, p, null); write(t); return Promise.resolve(); },
        transaction(fn) {
          const t = read(); const cur = getAt(t, p);
          const nv = fn(cur === undefined ? null : JSON.parse(JSON.stringify(cur)));
          if (nv === undefined) return Promise.resolve({ committed: false, value: cur });
          putAt(t, p, nv); write(t); return Promise.resolve({ committed: true, value: nv });
        },
      };
    },
  };
})();
