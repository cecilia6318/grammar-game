// 공통 도우미
window.TEAMS = [
  { name: "1모둠", color: "#E63946" },                  // 빨강
  { name: "2모둠", color: "#F77F00", ink: "#2b1600" },  // 주황
  { name: "3모둠", color: "#FFD60A", ink: "#2b2400" },  // 노랑
  { name: "4모둠", color: "#38B000", ink: "#0f2b00" },  // 초록
  { name: "5모둠", color: "#4CC9F0", ink: "#06283a" },  // 하늘
  { name: "6모둠", color: "#1D4ED8" },                  // 파랑
  { name: "7모둠", color: "#7B2CBF" },                  // 보라
  { name: "8모둠", color: "#F15BB5" },                  // 분홍
];
window.$ = (s, el) => (el || document).querySelector(s);
window.esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
window.qs = (k) => new URLSearchParams(location.search).get(k);
window.newRoomCode = () => String(Math.floor(1000 + Math.random() * 9000));
window.shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
window.fmtTime = (ms) => { ms = Math.max(0, ms); const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
window.fmtDur = (ms) => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}분 ${String(s % 60).padStart(2, "0")}초`; };

// "{{a / b}}" → 선택지 강조, "__x__" → 밑줄
window.renderSentence = (t) => esc(t)
  .replace(/\{\{(.+?)\}\}/g, '<span class="choice">[ $1 ]</span>')
  .replace(/__(.+?)__/g, '<u class="target">$1</u>');
// 지문: {n|x} 밑줄 번호, {A|x / y} 네모
window.renderPassage = (t, tappable) => {
  const C = "①②③④⑤";
  return esc(t)
    .replace(/\{(\d)\|([^}]*)\}/g, (m, n, w) => tappable
      ? `<button class="ul" data-n="${n}">${C[n - 1]}<u>${w}</u></button>`
      : `${C[n - 1]}<u>${w}</u>`)
    .replace(/\{([ABC])\|([^}]*)\}/g, '($1) <span class="bx">$2</span>');
};

window.modeBanner = () => {
  if (!(window.GameDB && GameDB.mode === "local")) return;
  const cfg = window.FIREBASE_CONFIG || {};
  let why;
  if (location.protocol === "file:") why = "컴퓨터에 저장된 파일로 열었습니다. GitHub 주소(https://...github.io/...)로 열어 주세요.";
  else if (!cfg.apiKey) why = "config.js에 Firebase 설정값이 비어 있습니다. 설정값이 들어간 config.js를 다시 올려 주세요.";
  else if (!cfg.databaseURL) why = "config.js에 databaseURL이 없습니다.";
  else if (!window.firebase) why = "Firebase 연결 파일(gstatic.com)을 불러오지 못했습니다. 학교망 차단이나 광고 차단 기능을 확인해 주세요.";
  else why = "알 수 없는 이유로 Firebase에 연결하지 못했습니다.";
  const b = document.createElement("div");
  b.className = "mode-banner";
  b.textContent = "체험 모드 · " + why;
  document.body.prepend(b);
};
window.makeQR = (el, url) => {
  el.innerHTML = "";
  if (window.QRCode) new QRCode(el, { text: url, width: 180, height: 180, correctLevel: QRCode.CorrectLevel.M });
  else el.textContent = url;
};
window.playUrl = (page, room) => {
  const u = new URL(page, location.href); u.search = "?room=" + room; return u.toString();
};
