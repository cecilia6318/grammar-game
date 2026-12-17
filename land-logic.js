// 땅따먹기 공통 규칙 (100칸 버전)
window.LAND = {
  SIZE: 10,               // 10 × 10 = 100칸, 칸마다 문제 1개
  CELLS: 100,
  DEFAULT_MIN: 15,        // 기본 게임 시간(분)
  STAR_POINTS: 2,         // ★칸(단답형) 점수. 1로 바꾸면 모든 칸이 1점
  WRONG_LOCK_MS: 3000,    // 오답 시 대기 시간(밀리초). 대기를 없애려면 0으로 바꾸세요.
  cellNo: (i) => String(i + 1),
  isStar: (q) => !!(q && q.kind === "B"),
  // 모둠별 { cells: 차지한 칸 수, points: 점수 }
  tally(cells, deck, qmap) {
    const r = TEAMS.map(() => ({ cells: 0, points: 0 }));
    for (let i = 0; i < LAND.CELLS; i++) {
      const o = cells[i] && cells[i].owner;
      if (o >= 0) { r[o].cells++; r[o].points += LAND.isStar(qmap[deck[i]]) ? LAND.STAR_POINTS : 1; }
    }
    return r;
  },
  emptyCells() { const c = {}; for (let i = 0; i < LAND.CELLS; i++) c[i] = { owner: -1 }; return c; },
  // 단답 채점: 대소문자·앞뒤 공백·마침표 무시, "were → was"처럼 쓰면 화살표 뒤만 봄
  norm(s) {
    s = String(s || "").replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
    const m = s.split(/→|->|=>/); s = m[m.length - 1];
    return s.toLowerCase().replace(/[.,!?;:"]/g, " ").replace(/\s+/g, " ").trim();
  },
  check(q, input) { const v = LAND.norm(input); return q.accept.some((a) => LAND.norm(a) === v); },
};
