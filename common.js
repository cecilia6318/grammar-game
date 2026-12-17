// 공통 도우미
window.TEAMS = [
  { name: "1모둠", color: "#E63946" }, { name: "2모둠", color: "#F4A261", ink: "#3b2508" },
  { name: "3모둠", color: "#E9C46A", ink: "#3b2f08" }, { name: "4모둠", color: "#8AC926", ink: "#1f3305" },
  { name: "5모둠", color: "#2A9D8F" }, { name: "6모둠", color: "#457B9D" },
  { name: "7모둠", color: "#6A4C93" }, { name: "8모둠", color: "#F15BB5" },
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
  if (window.GameDB && GameDB.mode === "local") {
    const b = document.createElement("div");
    b.className = "mode-banner";
    b.textContent = "체험 모드: 이 컴퓨터의 브라우저 탭끼리만 연결됩니다. 휴대폰으로 하려면 config.js에 Firebase 설정을 넣으세요.";
    document.body.prepend(b);
  }
};
window.makeQR = (el, url) => {
  el.innerHTML = "";
  if (window.QRCode) new QRCode(el, { text: url, width: 180, height: 180, correctLevel: QRCode.CorrectLevel.M });
  else el.textContent = url;
};
window.playUrl = (page, room) => {
  const u = new URL(page, location.href); u.search = "?room=" + room; return u.toString();
};
