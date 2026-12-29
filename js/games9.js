/* Arcade Local — Lote 2 (2026-12-18): jogos estilo LinkedIn que faltavam
   (Queens, Zip, Mini Sudoku, Patches, Sumbreak, Pinpoint, Crossclimb, Wend;
   o Tango já existia) + 8 Ball Pool. Framework de games2.js. */
(() => {
const K = window.ArcadeKit, A = window.ArcadeGames;
if (!K || !A) return;
const { arcade, sfx, clamp, rnd } = K;
const shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const fmtT = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
const bg = (x, c1, c2) => { const g = x.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, c1); g.addColorStop(1, c2); x.fillStyle = g; x.fillRect(0, 0, 480, 640); };
const title = (x, t, col) => { x.fillStyle = col || "#e2e8f0"; x.font = "900 26px sans-serif"; x.textAlign = "center"; x.fillText(t, 240, 52); };
const btnDraw = (x, bx, by, bw, t, col, dis) => {
  x.fillStyle = dis ? "rgba(30,41,59,.7)" : "rgba(2,6,23,.6)"; x.strokeStyle = dis ? "#475569" : col; x.lineWidth = 2;
  x.beginPath(); x.roundRect(bx, by, bw, 40, 12); x.fill(); x.stroke();
  x.fillStyle = dis ? "#64748b" : "#e2e8f0"; x.font = "800 15px sans-serif"; x.textAlign = "center"; x.fillText(t, bx + bw / 2, by + 26);
};
const inBtn = (px, py, bx, by, bw) => px >= bx && px <= bx + bw && py >= by && py <= by + 40;

/* ═══════════ QUEENS ═══════════ */
const QCOL = ["#f59e0b", "#38bdf8", "#4ade80", "#f472b6", "#a78bfa", "#fb7185", "#2dd4bf", "#facc15", "#93c5fd", "#fdba74"];
const qGen = n => {
  let cols;
  for (let tries = 0; tries < 5000; tries++) {
    cols = shuf([...Array(n).keys()]);
    if (cols.every((c, r) => r === 0 || Math.abs(c - cols[r - 1]) > 1)) break;
  }
  const reg = Array.from({ length: n }, () => Array(n).fill(-1));
  const frontier = [];
  cols.forEach((c, r) => { reg[r][c] = r; frontier.push([r, c]); });
  while (frontier.length) {
    const i = Math.floor(Math.random() * frontier.length), [r, c] = frontier[i];
    const nb = shuf([[1, 0], [-1, 0], [0, 1], [0, -1]]).map(([dr, dc]) => [r + dr, c + dc]).filter(([rr, cc]) => rr >= 0 && rr < n && cc >= 0 && cc < n && reg[rr][cc] < 0);
    if (!nb.length) { frontier.splice(i, 1); continue; }
    const [rr, cc] = nb[0]; reg[rr][cc] = reg[r][c]; frontier.push([rr, cc]);
  }
  return { cols, reg };
};
const queens = arcade({
  id: "queens", title: "Queens", W: 480, H: 640, def: "Normal",
  hud: [["RAINHAS", "0/8"], ["TEMPO", "0:00"], ["PONTOS", "0"]],
  diffs: { "Fácil": { n: 7 }, "Normal": { n: 8 }, "Difícil": { n: 9 } },
  instr: ["Coloque uma rainha 👑 em cada linha, cada coluna e cada região colorida. Rainhas não podem se tocar, nem na diagonal.",
    "Botão esquerdo marca ✕ (segure e arraste pra marcar vários). Botão direito coloca a coroa 👑. No celular: toque marca ✕, toque de novo põe a coroa. Dica custa 50 pontos."],
  create(api) {
    const x = api.ctx, n = api.D.n, CS = Math.min(56, Math.floor(420 / n)), OX = (480 - CS * n) / 2, OY = 96;
    let reg, sol, st, tm, over, endT, hints, score;
    const queensAt = () => { const q = []; st.forEach((row, r) => row.forEach((v, c) => { if (v === 2) q.push([r, c]); })); return q; };
    const bad = () => { const q = queensAt(), s = new Set();
      q.forEach(([r, c], i) => q.forEach(([r2, c2], j) => { if (i < j && (r === r2 || c === c2 || reg[r][c] === reg[r2][c2] || (Math.abs(r - r2) <= 1 && Math.abs(c - c2) <= 1))) { s.add(r + "," + c); s.add(r2 + "," + c2); } }));
      return s; };
    const hudAll = () => { api.hud(0, queensAt().length + "/" + n); api.hud(2, Math.max(0, score)); };
    const init = () => { const g = qGen(n); reg = g.reg; sol = g.cols; st = Array.from({ length: n }, () => Array(n).fill(0)); tm = 0; over = false; endT = 0; hints = 0; score = 1000; hudAll(); };
    const check = () => { if (queensAt().length === n && !bad().size) { over = true; endT = 0; phase = "over"; score = Math.max(100, score - Math.floor(tm) * 2); sfx(880, .4, "triangle", .3); } hudAll(); };
    init();
    return {
      start() { init(); api.msg(""); }, idle() { init(); },
      dbg: () => ({ n, reg, sol, st, over, queens: queensAt().length, bad: bad().size }),
      ptr(type, px, py, e) {
        if (over) return;
        if (type === "up") { this._paint = null; return; }
        if (type === "move") {
          if (this._paint == null) return;
          const c = Math.floor((px - OX) / CS), r = Math.floor((py - OY) / CS);
          if (r < 0 || r >= n || c < 0 || c >= n || st[r][c] === 2) return;
          if (st[r][c] !== this._paint) { st[r][c] = this._paint; check(); }
          return;
        }
        if (type !== "down") return;
        if (inBtn(px, py, 170, 572, 140)) { // dica
          const rows = sol.map((c, r) => r).filter(r => st[r][sol[r]] !== 2);
          if (!rows.length) return;
          const r = pick(rows); st[r] = st[r].map(() => 0); st.forEach(row => { if (row[sol[r]] === 2) row[sol[r]] = 0; });
          st[r][sol[r]] = 2; hints++; score -= 50; sfx(660, .1, "triangle", .2); check(); return;
        }
        const c = Math.floor((px - OX) / CS), r = Math.floor((py - OY) / CS);
        if (r < 0 || r >= n || c < 0 || c >= n) return;
        if (e && e.button === 2) { st[r][c] = st[r][c] === 2 ? 0 : 2; sfx(740, .05, "triangle", .15); check(); return; }
        if (e && e.pointerType === "touch") { st[r][c] = (st[r][c] + 1) % 3; check(); return; }
        if (st[r][c] === 2) return;
        this._paint = st[r][c] === 1 ? 0 : 1; st[r][c] = this._paint;
        sfx(420, .05, "triangle", .15); check();
      },
      update(dt) { if (!over) { tm += dt; api.hud(1, fmtT(tm)); }
        if (over) { endT += dt; if (endT > 1.2) api.finish(score, "win", { title: "QUEENS RESOLVIDO! 👑", lines: ["Tempo: " + fmtT(tm) + "  •  Dicas usadas: " + hints] }); } },
      draw() {
        bg(x, "#1e1b4b", "#0f172a"); title(x, "👑 Queens", "#fde047");
        const b = bad();
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
          x.fillStyle = QCOL[reg[r][c]] + "55"; x.fillRect(OX + c * CS, OY + r * CS, CS, CS);
          x.strokeStyle = "rgba(15,23,42,.8)"; x.lineWidth = 1; x.strokeRect(OX + c * CS, OY + r * CS, CS, CS);
          if (c + 1 < n && reg[r][c] !== reg[r][c + 1]) { x.strokeStyle = "#e2e8f0"; x.lineWidth = 2.5; x.beginPath(); x.moveTo(OX + (c + 1) * CS, OY + r * CS); x.lineTo(OX + (c + 1) * CS, OY + (r + 1) * CS); x.stroke(); }
          if (r + 1 < n && reg[r][c] !== reg[r + 1][c]) { x.strokeStyle = "#e2e8f0"; x.lineWidth = 2.5; x.beginPath(); x.moveTo(OX + c * CS, OY + (r + 1) * CS); x.lineTo(OX + (c + 1) * CS, OY + (r + 1) * CS); x.stroke(); }
          x.textAlign = "center";
          if (st[r][c] === 1) { x.fillStyle = "rgba(226,232,240,.75)"; x.font = "700 " + CS * .45 + "px sans-serif"; x.fillText("✕", OX + c * CS + CS / 2, OY + r * CS + CS * .68); }
          if (st[r][c] === 2) { x.font = CS * .62 + "px sans-serif"; if (b.has(r + "," + c)) { x.fillStyle = "rgba(239,68,68,.45)"; x.fillRect(OX + c * CS, OY + r * CS, CS, CS); } x.fillText("👑", OX + c * CS + CS / 2, OY + r * CS + CS * .74); }
        }
        x.strokeStyle = "#e2e8f0"; x.lineWidth = 3; x.strokeRect(OX, OY, CS * n, CS * n);
        btnDraw(x, 170, 572, 140, "💡 Dica (−50)", "#fde047", over);
      }
    };
  }
});

/* ═══════════ ZIP ═══════════ */
const zipGen = n => {
  let path = [];
  for (let r = 0; r < n; r++) { const row = [...Array(n).keys()].map(c => [r, c]); if (r % 2) row.reverse(); path.push(...row); }
  const idxOf = new Map(path.map((p, i) => [p[0] + "," + p[1], i]));
  for (let k = 0; k < n * n * 30; k++) { // backbite: embaralha mantendo caminho que cobre tudo
    const end = Math.random() < .5 ? 0 : path.length - 1, [er, ec] = path[end];
    const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dr, dc]) => [er + dr, ec + dc]).filter(([r, c]) => r >= 0 && r < n && c >= 0 && c < n);
    if (!nb.length) continue;
    const [r, c] = pick(nb), i = idxOf.get(r + "," + c);
    if (end === 0) { if (i <= 1) continue; path = path.slice(0, i).reverse().concat(path.slice(i)); }
    else { if (i >= path.length - 2) continue; path = path.slice(0, i + 1).concat(path.slice(i + 1).reverse()); }
    path.forEach((p, j) => idxOf.set(p[0] + "," + p[1], j));
  }
  return path;
};
const zip = arcade({
  id: "zip", title: "Zip", W: 480, H: 640, def: "Normal",
  hud: [["CASAS", "0/36"], ["TEMPO", "0:00"], ["PONTOS", "0"]],
  diffs: { "Fácil": { n: 5 }, "Normal": { n: 6 }, "Difícil": { n: 7 } },
  instr: ["Desenhe um caminho único que passe por TODAS as casas, ligando os números em ordem: comece no 1, depois o 2, o 3... até o último.",
    "Arraste o dedo ou o mouse pelas casas vizinhas (sem diagonal). Para desfazer, volte arrastando por cima do próprio caminho."],
  create(api) {
    const x = api.ctx, n = api.D.n, CS = Math.min(64, Math.floor(420 / n)), OX = (480 - CS * n) / 2, OY = 110;
    let marks, total, path, tm, over, endT, dragging;
    const key = (r, c) => r + "," + c;
    const nextMark = () => { let m = 1; const inPath = new Set(path.map(p => key(p[0], p[1]))); while (m <= total && [...marks].some(([k, v]) => v === m && inPath.has(k))) m++; return m; };
    const hudAll = () => { api.hud(0, path.length + "/" + n * n); api.hud(2, Math.max(0, 1000 - Math.floor(tm) * 2)); };
    const init = () => {
      const sol = zipGen(n); marks = new Map(); total = 0;
      const step = Math.max(4, Math.floor(n * n / 8));
      for (let i = 0; i < sol.length; i += step) marks.set(key(sol[i][0], sol[i][1]), ++total);
      if (![...marks.keys()].includes(key(sol[sol.length - 1][0], sol[sol.length - 1][1]))) marks.set(key(sol[sol.length - 1][0], sol[sol.length - 1][1]), ++total);
      path = []; tm = 0; over = false; endT = 0; dragging = false; hudAll();
    };
    const cellAt = (px, py) => { const c = Math.floor((px - OX) / CS), r = Math.floor((py - OY) / CS); return r >= 0 && r < n && c >= 0 && c < n ? [r, c] : null; };
    const tryAdd = cell => {
      if (!cell || over) return;
      const [r, c] = cell, k = key(r, c);
      if (path.length && key(path[path.length - 1][0], path[path.length - 1][1]) === k) return;
      if (path.length >= 2 && key(path[path.length - 2][0], path[path.length - 2][1]) === k) { path.pop(); sfx(300, .04, "triangle", .12); hudAll(); return; }
      if (!path.length) { if (marks.get(k) === 1) { path.push(cell); sfx(520, .06, "triangle", .18); } else { api.msg("Comece na casa do número 1"); sfx(140, .08, "sine", .15); } hudAll(); return; }
      const [lr, lc] = path[path.length - 1];
      if (Math.abs(r - lr) + Math.abs(c - lc) !== 1) return;
      if (path.some(p => key(p[0], p[1]) === k)) return;
      const m = marks.get(k);
      if (m && m !== nextMark()) { api.msg("Ainda não: o próximo número é o " + nextMark()); sfx(140, .08, "sine", .15); return; }
      path.push(cell); sfx(m ? 780 : 460, .05, "triangle", .15); hudAll();
      if (path.length === n * n) { over = true; endT = 0; sfx(880, .4, "triangle", .3); }
    };
    init();
    return {
      start() { init(); api.msg(""); }, idle() { init(); },
      dbg: () => ({ n, marks: [...marks], path, over }),
      ptr(type, px, py) {
        if (over) return;
        if (type === "down") { if (inBtn(px, py, 170, 572, 140)) { path = []; hudAll(); return; } dragging = true; const cell = cellAt(px, py);
          if (cell && path.length && key(cell[0], cell[1]) !== key(path[path.length - 1][0], path[path.length - 1][1]) && !path.some(p => key(p[0], p[1]) === key(cell[0], cell[1]))) { /* continua da ponta */ }
          tryAdd(cell); }
        else if (type === "move" && dragging) tryAdd(cellAt(px, py));
        else if (type === "up") dragging = false;
      },
      update(dt) { if (!over) { tm += dt; api.hud(1, fmtT(tm)); hudAll(); }
        if (over) { endT += dt; if (endT > 1.2) api.finish(Math.max(100, 1000 - Math.floor(tm) * 2), "win", { title: "ZIP COMPLETO! ⚡", lines: ["Tempo: " + fmtT(tm)] }); } },
      draw() {
        bg(x, "#082f49", "#0f172a"); title(x, "⚡ Zip", "#7dd3fc");
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
          x.fillStyle = (r + c) % 2 ? "#164e63" : "#155e75"; x.beginPath(); x.roundRect(OX + c * CS + 2, OY + r * CS + 2, CS - 4, CS - 4, 9); x.fill();
        }
        if (path.length) {
          x.strokeStyle = "#facc15"; x.lineWidth = CS * .42; x.lineCap = "round"; x.lineJoin = "round"; x.beginPath();
          path.forEach(([r, c], i) => { const px = OX + c * CS + CS / 2, py = OY + r * CS + CS / 2; i ? x.lineTo(px, py) : x.moveTo(px, py); });
          x.stroke();
          const [lr, lc] = path[path.length - 1]; x.fillStyle = "#fff"; x.beginPath(); x.arc(OX + lc * CS + CS / 2, OY + lr * CS + CS / 2, CS * .14, 0, 7); x.fill();
        }
        marks.forEach((m, k) => { const [r, c] = k.split(",").map(Number);
          x.fillStyle = "#0f172a"; x.beginPath(); x.arc(OX + c * CS + CS / 2, OY + r * CS + CS / 2, CS * .3, 0, 7); x.fill();
          x.strokeStyle = "#e2e8f0"; x.lineWidth = 2; x.stroke();
          x.fillStyle = "#fff"; x.font = "900 " + CS * .34 + "px sans-serif"; x.textAlign = "center"; x.fillText(m, OX + c * CS + CS / 2, OY + r * CS + CS * .62); });
        btnDraw(x, 170, 572, 140, "↶ Limpar caminho", "#7dd3fc", over || !path.length);
      }
    };
  }
});

/* ═══════════ MINI SUDOKU (6×6) ═══════════ */
const msGen = givens => {
  const base = (r, c) => (r * 2 + Math.floor(r / 3) + c) % 6;
  const rows = shuf([0, 1]).flatMap(b => shuf([0, 1, 2]).map(r => b * 3 + r));
  const cols = shuf([0, 1]).flatMap(b => shuf([0, 1, 2]).map(c => b * 3 + c));
  const digs = shuf([1, 2, 3, 4, 5, 6]);
  const sol = rows.map(r => cols.map(c => digs[base(r, c)]));
  const puz = sol.map(row => row.slice());
  shuf([...Array(36).keys()]).slice(0, 36 - givens).forEach(i => { puz[Math.floor(i / 6)][i % 6] = 0; });
  return { sol, puz };
};
const minisudoku = arcade({
  id: "minisudoku", title: "Mini Sudoku", W: 480, H: 640, def: "Normal",
  hud: [["PREENCHIDAS", "0/36"], ["TEMPO", "0:00"], ["PONTOS", "0"]],
  diffs: { "Fácil": { givens: 20 }, "Normal": { givens: 16 }, "Difícil": { givens: 12 } },
  instr: ["Sudoku pequeno, de 1 a 6: cada linha, cada coluna e cada bloco 2×3 precisa ter todos os números de 1 a 6, sem repetir.",
    "Toque numa casa vazia e depois no número embaixo. Número repetido na linha, coluna ou bloco fica vermelho."],
  create(api) {
    const x = api.ctx, CS = 62, OX = (480 - CS * 6) / 2, OY = 92;
    let sol, grid, given, sel, tm, over, endT, errs;
    const filled = () => grid.flat().filter(Boolean).length;
    const conflicts = () => { const s = new Set();
      for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const v = grid[r][c]; if (!v) continue;
        for (let k = 0; k < 6; k++) { if (k !== c && grid[r][k] === v) s.add(r + "," + c); if (k !== r && grid[k][c] === v) s.add(r + "," + c); }
        const br = Math.floor(r / 2) * 2, bc = Math.floor(c / 3) * 3;
        for (let rr = br; rr < br + 2; rr++) for (let cc = bc; cc < bc + 3; cc++) if ((rr !== r || cc !== c) && grid[rr][cc] === v) s.add(r + "," + c); }
      return s; };
    const hudAll = () => { api.hud(0, filled() + "/36"); api.hud(2, Math.max(0, 1000 - Math.floor(tm) * 2 - errs * 20)); };
    const init = () => { const g = msGen(api.D.givens); sol = g.sol; grid = g.puz.map(r => r.slice()); given = g.puz.map(r => r.map(Boolean)); sel = null; tm = 0; over = false; endT = 0; errs = 0; hudAll(); };
    const put = v => { if (!sel || over || given[sel[0]][sel[1]]) return; grid[sel[0]][sel[1]] = v;
      if (v && conflicts().has(sel[0] + "," + sel[1])) { errs++; sfx(140, .1, "sine", .2); } else sfx(560, .05, "triangle", .15);
      hudAll();
      if (filled() === 36 && !conflicts().size) { over = true; endT = 0; sfx(880, .4, "triangle", .3); } };
    init();
    return {
      start() { init(); api.msg(""); }, idle() { init(); },
      dbg: () => ({ sol, grid, given, over, errs }),
      ptr(type, px, py) {
        if (type !== "down" || over) return;
        const c = Math.floor((px - OX) / CS), r = Math.floor((py - OY) / CS);
        if (r >= 0 && r < 6 && c >= 0 && c < 6) { sel = [r, c]; sfx(420, .04, "triangle", .12); return; }
        if (py >= 510 && py <= 566) { const i = Math.floor((px - 42) / 58); if (i >= 0 && i < 7) put(i === 6 ? 0 : i + 1); }
      },
      key(e, down) { if (!down || over) return false; if (/^[1-6]$/.test(e.key)) { put(+e.key); return true; } if (e.key === "Backspace" || e.key === "0") { put(0); return true; } return false; },
      update(dt) { if (!over) { tm += dt; api.hud(1, fmtT(tm)); hudAll(); }
        if (over) { endT += dt; if (endT > 1.2) api.finish(Math.max(100, 1000 - Math.floor(tm) * 2 - errs * 20), "win", { title: "MINI SUDOKU RESOLVIDO!", lines: ["Tempo: " + fmtT(tm) + "  •  Conflitos: " + errs] }); } },
      draw() {
        bg(x, "#172554", "#0f172a"); title(x, "🔢 Mini Sudoku", "#93c5fd");
        const conf = conflicts(), sv = sel ? grid[sel[0]][sel[1]] : 0;
        for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
          const px = OX + c * CS, py = OY + r * CS;
          x.fillStyle = sel && sel[0] === r && sel[1] === c ? "#2563eb" : sel && (sel[0] === r || sel[1] === c || (Math.floor(sel[0] / 2) === Math.floor(r / 2) && Math.floor(sel[1] / 3) === Math.floor(c / 3))) ? "#1e3a5f" : "#16223a";
          x.fillRect(px, py, CS, CS);
          x.strokeStyle = "rgba(148,163,184,.35)"; x.lineWidth = 1; x.strokeRect(px, py, CS, CS);
          if (grid[r][c]) { x.fillStyle = conf.has(r + "," + c) ? "#f87171" : given[r][c] ? "#e2e8f0" : sv && grid[r][c] === sv ? "#fde047" : "#7dd3fc";
            x.font = (given[r][c] ? "900 " : "700 ") + "30px sans-serif"; x.textAlign = "center"; x.fillText(grid[r][c], px + CS / 2, py + CS * .68); }
        }
        x.strokeStyle = "#7dd3fc"; x.lineWidth = 3; x.strokeRect(OX, OY, CS * 6, CS * 6);
        x.lineWidth = 2.5; x.beginPath();
        x.moveTo(OX + CS * 3, OY); x.lineTo(OX + CS * 3, OY + CS * 6);
        x.moveTo(OX, OY + CS * 2); x.lineTo(OX + CS * 6, OY + CS * 2);
        x.moveTo(OX, OY + CS * 4); x.lineTo(OX + CS * 6, OY + CS * 4); x.stroke();
        for (let i = 0; i < 7; i++) { const bx = 42 + i * 58;
          x.fillStyle = "rgba(2,6,23,.6)"; x.strokeStyle = "#38bdf8"; x.lineWidth = 2;
          x.beginPath(); x.roundRect(bx, 510, 52, 56, 12); x.fill(); x.stroke();
          x.fillStyle = "#e2e8f0"; x.font = "900 26px sans-serif"; x.textAlign = "center"; x.fillText(i === 6 ? "⌫" : i + 1, bx + 26, 548); }
      }
    };
  }
});

/* ═══════════ PATCHES (Shikaku) ═══════════ */
const patchGen = n => {
  const rects = [];
  const split = (r, c, h, w, depth) => {
    if ((h * w <= 6 || depth > 4 || Math.random() < .35) && h * w >= 2) { rects.push({ r, c, h, w }); return; }
    if (w >= h && w > 1) { const cut = 1 + Math.floor(Math.random() * (w - 1)); split(r, c, h, cut, depth + 1); split(r, c + cut, h, w - cut, depth + 1); }
    else if (h > 1) { const cut = 1 + Math.floor(Math.random() * (h - 1)); split(r, c, cut, w, depth + 1); split(r + cut, c, h - cut, w, depth + 1); }
    else rects.push({ r, c, h, w });
  };
  split(0, 0, n, n, 0);
  return rects.map(q => ({ ...q, area: q.h * q.w, cr: q.r + Math.floor(Math.random() * q.h), cc: q.c + Math.floor(Math.random() * q.w) }));
};
const patches = arcade({
  id: "patches", title: "Patches", W: 480, H: 640, def: "Normal",
  hud: [["FORMAS", "0/0"], ["TEMPO", "0:00"], ["PONTOS", "0"]],
  diffs: { "Fácil": { n: 6 }, "Normal": { n: 7 }, "Difícil": { n: 8 } },
  instr: ["Divida a grade em retângulos: cada retângulo contém exatamente uma dica, e o número da dica é a quantidade de casas do retângulo.",
    "Arraste de um canto ao outro para desenhar o retângulo em volta da dica. Toque num retângulo pronto para apagá-lo. Cubra a grade inteira sem sobrepor."],
  create(api) {
    const x = api.ctx, n = api.D.n, CS = Math.min(60, Math.floor(420 / n)), OX = (480 - CS * n) / 2, OY = 104;
    let clues, placed, drag, tm, over, endT;
    const clueAt = (r, c) => clues.findIndex(q => q.cr === r && q.cc === c);
    const covered = () => { const s = new Set(); placed.forEach(q => { if (q) for (let r = q.r; r < q.r + q.h; r++) for (let c = q.c; c < q.c + q.w; c++) s.add(r + "," + c); }); return s; };
    const hudAll = () => { api.hud(0, placed.filter(Boolean).length + "/" + clues.length); api.hud(2, Math.max(0, 1000 - Math.floor(tm) * 2)); };
    const init = () => { clues = patchGen(n); placed = clues.map(() => null); drag = null; tm = 0; over = false; endT = 0; hudAll(); };
    const cellAt = (px, py) => { const c = Math.floor((px - OX) / CS), r = Math.floor((py - OY) / CS); return r >= 0 && r < n && c >= 0 && c < n ? [r, c] : null; };
    const rectOf = (a, b) => ({ r: Math.min(a[0], b[0]), c: Math.min(a[1], b[1]), h: Math.abs(a[0] - b[0]) + 1, w: Math.abs(a[1] - b[1]) + 1 });
    const valid = (i, q) => {
      if (q.h * q.w !== clues[i].area) return false;
      if (!(clues[i].cr >= q.r && clues[i].cr < q.r + q.h && clues[i].cc >= q.c && clues[i].cc < q.c + q.w)) return false;
      return clues.every((o, j) => j === i || !(o.cr >= q.r && o.cr < q.r + q.h && o.cc >= q.c && o.cc < q.c + q.w)) &&
        placed.every((o, j) => !o || j === i || q.r + q.h <= o.r || o.r + o.h <= q.r || q.c + q.w <= o.c || o.c + o.w <= q.c);
    };
    init();
    return {
      start() { init(); api.msg(""); }, idle() { init(); },
      dbg: () => ({ n, clues, placed, over, covered: covered().size }),
      ptr(type, px, py) {
        if (over) return;
        const cell = cellAt(px, py);
        if (type === "down" && cell) drag = { a: cell, b: cell };
        else if (type === "move" && drag && cell) drag.b = cell;
        else if (type === "up" && drag) {
          const q = rectOf(drag.a, drag.b);
          if (q.h === 1 && q.w === 1) {
            const j = placed.findIndex(o => o && q.r >= o.r && q.r < o.r + o.h && q.c >= o.c && q.c < o.c + o.w);
            if (j >= 0) { placed[j] = null; sfx(300, .06, "triangle", .15); }
          } else {
            const i = clues.findIndex(o => o.cr >= q.r && o.cr < q.r + q.h && o.cc >= q.c && o.cc < q.c + q.w);
            if (i >= 0 && valid(i, q)) { placed[i] = q; sfx(700, .08, "triangle", .2); }
            else { api.msg(i >= 0 ? "Retângulo inválido: precisa ter " + clues[i].area + " casas e só a dica dele" : "O retângulo precisa conter uma dica"); sfx(140, .1, "sine", .18); }
          }
          drag = null; hudAll();
          if (covered().size === n * n && placed.every(Boolean)) { over = true; endT = 0; sfx(880, .4, "triangle", .3); }
        }
      },
      update(dt) { if (!over) { tm += dt; api.hud(1, fmtT(tm)); hudAll(); }
        if (over) { endT += dt; if (endT > 1.2) api.finish(Math.max(100, 1000 - Math.floor(tm) * 2), "win", { title: "PATCHES COMPLETO! 🧩", lines: ["Tempo: " + fmtT(tm)] }); } },
      draw() {
        bg(x, "#3b0764", "#0f172a"); title(x, "🧩 Patches", "#d8b4fe");
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { x.fillStyle = (r + c) % 2 ? "#2e1065" : "#3b1470"; x.fillRect(OX + c * CS, OY + r * CS, CS, CS); }
        placed.forEach((q, i) => { if (!q) return;
          x.fillStyle = QCOL[i % QCOL.length] + "66"; x.fillRect(OX + q.c * CS + 2, OY + q.r * CS + 2, q.w * CS - 4, q.h * CS - 4);
          x.strokeStyle = QCOL[i % QCOL.length]; x.lineWidth = 3; x.strokeRect(OX + q.c * CS + 2, OY + q.r * CS + 2, q.w * CS - 4, q.h * CS - 4); });
        if (drag) { const q = rectOf(drag.a, drag.b), di = clues.findIndex(o => o.cr >= q.r && o.cr < q.r + q.h && o.cc >= q.c && o.cc < q.c + q.w), ok = di >= 0 && valid(di, q);
          x.fillStyle = ok ? "rgba(74,222,128,.4)" : "rgba(248,113,113,.35)"; x.fillRect(OX + q.c * CS + 2, OY + q.r * CS + 2, q.w * CS - 4, q.h * CS - 4);
          x.strokeStyle = ok ? "#4ade80" : "#f87171"; x.lineWidth = 3; x.strokeRect(OX + q.c * CS + 2, OY + q.r * CS + 2, q.w * CS - 4, q.h * CS - 4);
          x.fillStyle = "#fff"; x.font = "800 15px sans-serif"; x.textAlign = "center"; x.fillText(q.h * q.w + (di >= 0 ? "/" + clues[di].area : ""), OX + q.c * CS + q.w * CS / 2, OY + q.r * CS - 8); }
        clues.forEach((q, i) => { const px = OX + q.cc * CS + CS / 2, py = OY + q.cr * CS + CS / 2;
          x.fillStyle = placed[i] ? QCOL[i % QCOL.length] : "#f8fafc"; x.beginPath(); x.arc(px, py, CS * .32, 0, 7); x.fill();
          x.fillStyle = "#0f172a"; x.font = "900 " + CS * .36 + "px sans-serif"; x.textAlign = "center"; x.fillText(q.area, px, py + CS * .13); });
        x.strokeStyle = "#d8b4fe"; x.lineWidth = 3; x.strokeRect(OX, OY, CS * n, CS * n);
      }
    };
  }
});

/* ═══════════ SUMBREAK ═══════════ */
const sumGen = (n, tiles) => {
  const grid = Array.from({ length: n }, () => Array(n).fill(0));
  let r = Math.floor(n / 2), c = Math.floor(n / 2);
  grid[r][c] = Math.pow(2, tiles - 1);
  let count = 1, guard = 0;
  while (count < tiles && guard++ < 500) {
    const cells = [];
    grid.forEach((row, rr) => row.forEach((v, cc) => { if (v > 1) cells.push([rr, cc]); }));
    if (!cells.length) break;
    const [rr, cc] = pick(cells);
    const empty = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dr, dc]) => [rr + dr, cc + dc])
      .filter(([a, b]) => a >= 0 && a < n && b >= 0 && b < n && !grid[a][b]);
    if (!empty.length) continue;
    const [a, b] = pick(empty);
    grid[rr][cc] /= 2; grid[a][b] = grid[rr][cc]; count++;
  }
  return grid;
};
const sumbreak = arcade({
  id: "sumbreak", title: "Sumbreak", W: 480, H: 640, def: "Normal",
  hud: [["PEÇAS", "0"], ["TEMPO", "0:00"], ["PONTOS", "0"]],
  diffs: { "Fácil": { n: 4, tiles: 8 }, "Normal": { n: 5, tiles: 11 }, "Difícil": { n: 5, tiles: 14 } },
  instr: ["Junte números iguais vizinhos: toque numa peça e depois numa vizinha de mesmo valor para fundir as duas na soma.",
    "Continue fundindo até sobrar uma única peça. Se travar sem nenhum par igual vizinho, use o Desfazer ou reinicie."],
  create(api) {
    const x = api.ctx, n = api.D.n, CS = Math.min(76, Math.floor(420 / n)), OX = (480 - CS * n) / 2, OY = 110;
    let grid, sel, hist, tm, over, endT, moves, dead;
    const count = () => grid.flat().filter(Boolean).length;
    const hasMove = () => grid.some((row, r) => row.some((v, c) => v && [[1, 0], [0, 1]].some(([dr, dc]) => grid[r + dr] && grid[r + dr][c + dc] === v)));
    const hudAll = () => { api.hud(0, count()); api.hud(2, Math.max(0, 1000 - Math.floor(tm) * 2 - moves * 5)); };
    const init = () => { grid = sumGen(n, api.D.tiles); sel = null; hist = []; tm = 0; over = false; endT = 0; moves = 0; dead = false; hudAll(); };
    init();
    return {
      start() { init(); api.msg(""); }, idle() { init(); },
      dbg: () => ({ n, grid, over, dead, count: count() }),
      ptr(type, px, py) {
        if (type !== "down" || over) return;
        if (inBtn(px, py, 170, 572, 140)) { if (hist.length) { grid = JSON.parse(hist.pop()); sel = null; dead = false; moves = Math.max(0, moves - 1); hudAll(); sfx(300, .06, "triangle", .15); } return; }
        const c = Math.floor((px - OX) / CS), r = Math.floor((py - OY) / CS);
        if (r < 0 || r >= n || c < 0 || c >= n || !grid[r][c]) return;
        if (!sel) { sel = [r, c]; sfx(460, .05, "triangle", .15); return; }
        if (sel[0] === r && sel[1] === c) { sel = null; return; }
        if (Math.abs(sel[0] - r) + Math.abs(sel[1] - c) === 1 && grid[sel[0]][sel[1]] === grid[r][c]) {
          hist.push(JSON.stringify(grid));
          grid[r][c] *= 2; grid[sel[0]][sel[1]] = 0; sel = null; moves++;
          sfx(500 + Math.log2(grid[r][c]) * 40, .1, "triangle", .22); hudAll();
          if (count() === 1) { over = true; endT = 0; sfx(880, .4, "triangle", .3); }
          else if (!hasMove()) { dead = true; api.msg("Travou! Sem pares iguais vizinhos — desfaça ou reinicie"); sfx(140, .15, "sine", .2); }
        } else { sel = [r, c]; sfx(380, .05, "triangle", .12); }
      },
      update(dt) { if (!over) { tm += dt; api.hud(1, fmtT(tm)); hudAll(); }
        if (over) { endT += dt; if (endT > 1.2) api.finish(Math.max(100, 1000 - Math.floor(tm) * 2 - moves * 5), "win", { title: "SUMBREAK COMPLETO! ➕", lines: ["Tempo: " + fmtT(tm) + "  •  Fusões: " + moves] }); } },
      draw() {
        bg(x, "#431407", "#0f172a"); title(x, "➕ Sumbreak", "#fdba74");
        const colOf = v => ["#f59e0b", "#fb923c", "#f87171", "#e879f9", "#a78bfa", "#38bdf8", "#4ade80", "#facc15"][Math.min(7, Math.log2(v) - 1)] || "#f59e0b";
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
          const px = OX + c * CS, py = OY + r * CS, v = grid[r][c];
          x.fillStyle = "rgba(255,255,255,.06)"; x.beginPath(); x.roundRect(px + 3, py + 3, CS - 6, CS - 6, 12); x.fill();
          if (!v) continue;
          const isSel = sel && sel[0] === r && sel[1] === c;
          x.fillStyle = colOf(v); x.shadowColor = colOf(v); x.shadowBlur = isSel ? 20 : 6;
          x.beginPath(); x.roundRect(px + 5, py + 5, CS - 10, CS - 10, 14); x.fill(); x.shadowBlur = 0;
          if (isSel) { x.strokeStyle = "#fff"; x.lineWidth = 3; x.stroke(); }
          x.fillStyle = "#0f172a"; x.font = "900 " + (v >= 1000 ? CS * .3 : CS * .4) + "px sans-serif"; x.textAlign = "center";
          x.fillText(v, px + CS / 2, py + CS * .64);
        }
        btnDraw(x, 170, 572, 140, "↶ Desfazer", "#fdba74", !hist.length);
      }
    };
  }
});

/* ═══════════ PINPOINT (categoria) ═══════════ */
const PIN = [
  ["Frutas", ["Maçã", "Banana", "Uva", "Manga", "Abacaxi"]],
  ["Animais de estimação", ["Cachorro", "Gato", "Hamster", "Papagaio", "Peixe dourado"]],
  ["Cores do arco-íris", ["Vermelho", "Laranja", "Amarelo", "Verde", "Azul"]],
  ["Instrumentos musicais", ["Violão", "Piano", "Bateria", "Flauta", "Violino"]],
  ["Planetas", ["Mercúrio", "Vênus", "Marte", "Júpiter", "Saturno"]],
  ["Esportes com bola", ["Futebol", "Basquete", "Vôlei", "Tênis", "Handebol"]],
  ["Profissões da saúde", ["Médico", "Enfermeiro", "Dentista", "Farmacêutico", "Fisioterapeuta"]],
  ["Meios de transporte", ["Ônibus", "Metrô", "Avião", "Bicicleta", "Navio"]],
  ["Coisas da cozinha", ["Panela", "Frigideira", "Liquidificador", "Geladeira", "Fogão"]],
  ["Capitais do Brasil", ["São Paulo", "Salvador", "Fortaleza", "Manaus", "Curitiba"]],
  ["Animais da fazenda", ["Vaca", "Porco", "Galinha", "Cavalo", "Ovelha"]],
  ["Doces de festa", ["Brigadeiro", "Beijinho", "Cajuzinho", "Bolo", "Churros"]],
  ["Partes do corpo", ["Cabeça", "Braço", "Perna", "Olho", "Orelha"]],
  ["Ferramentas", ["Martelo", "Chave de fenda", "Alicate", "Serrote", "Furadeira"]],
  ["Estações do ano", ["Primavera", "Verão", "Outono", "Inverno", "Meia-estação"]],
  ["Bebidas quentes", ["Café", "Chá", "Chocolate quente", "Cappuccino", "Chimarrão"]],
  ["Super-heróis", ["Homem-Aranha", "Batman", "Mulher-Maravilha", "Hulk", "Flash"]],
  ["Matérias da escola", ["Matemática", "Português", "História", "Geografia", "Ciências"]],
  ["Coisas do banheiro", ["Escova de dentes", "Toalha", "Sabonete", "Espelho", "Chuveiro"]],
  ["Animais marinhos", ["Tubarão", "Golfinho", "Polvo", "Tartaruga marinha", "Baleia"]],
  ["Jogos de tabuleiro", ["Xadrez", "Damas", "Banco Imobiliário", "War", "Detetive"]],
  ["Frutas cítricas", ["Laranja", "Limão", "Tangerina", "Lima", "Toranja"]],
  ["Países da América do Sul", ["Argentina", "Chile", "Peru", "Colômbia", "Uruguai"]],
  ["Coisas que voam", ["Avião", "Pássaro", "Balão", "Helicóptero", "Pipa"]]
];
const pinpoint = arcade({
  id: "pinpoint", title: "Pinpoint", W: 480, H: 640, def: "Normal",
  hud: [["RODADA", "1/5"], ["DICAS", "1"], ["PONTOS", "0"]],
  diffs: { "Fácil": { rounds: 5, opts: 3 }, "Normal": { rounds: 5, opts: 4 }, "Difícil": { rounds: 8, opts: 4 } },
  instr: ["Descubra a categoria que liga as palavras. Começa com uma dica só: quanto menos dicas você revelar, mais pontos ganha.",
    "Toque em \"Revelar dica\" para ver a próxima palavra, ou escolha a categoria nos botões. Errar elimina a opção e revela a próxima dica."],
  create(api) {
    const x = api.ctx;
    let deck, round, cat, clues, shown, opts, dead, score, over, endT, feedback;
    const hudAll = () => { api.hud(0, Math.min(round + 1, api.D.rounds) + "/" + api.D.rounds); api.hud(1, shown); api.hud(2, score); };
    const next = () => {
      [cat, clues] = deck[round];
      const others = shuf(PIN.map(p => p[0]).filter(c => c !== cat)).slice(0, api.D.opts - 1);
      opts = shuf([cat, ...others]); shown = 1; dead = new Set(); feedback = "";
      hudAll();
    };
    const init = () => { deck = shuf(PIN.slice()); round = 0; score = 0; over = false; endT = 0; next(); };
    init();
    return {
      start() { init(); api.msg(""); }, idle() { init(); },
      dbg: () => ({ cat, shown, opts, round, score, over }),
      ptr(type, px, py) {
        if (type !== "down" || over) return;
        if (inBtn(px, py, 150, 470, 180) && shown < 5) { shown++; sfx(520, .06, "triangle", .18); hudAll(); return; }
        opts.forEach((o, i) => {
          const by = 516 + i * 0; // opções em grade 2 colunas abaixo
          const bx = i % 2 ? 248 : 24, yy = 516 + Math.floor(i / 2) * 48;
          if (px >= bx && px <= bx + 208 && py >= yy && py <= yy + 40 && !dead.has(o)) {
            if (o === cat) {
              const pts = [500, 400, 300, 200, 100][shown - 1];
              score += pts; feedback = "✔ " + cat + " (+" + pts + ")";
              sfx(780, .12, "triangle", .25);
              round++;
              if (round >= api.D.rounds) { over = true; endT = 0; hudAll(); }
              else setTimeout(() => { if (!over) next(); }, 650);
            } else {
              dead.add(o); feedback = "✕ Não é " + o;
              if (shown < 5) shown++;
              sfx(150, .12, "sine", .2);
              if (dead.size >= opts.length - 1) { // sobrou só a certa: revela e pontua mínimo
                score += 50; feedback = "Era " + cat + " (+50)"; round++;
                if (round >= api.D.rounds) { over = true; endT = 0; } else setTimeout(() => { if (!over) next(); }, 650);
              }
            }
            hudAll();
          }
        });
      },
      update(dt) { if (over) { endT += dt; if (endT > 1.4) api.finish(score, score >= api.D.rounds * 200 ? "win" : "loss", { title: "PINPOINT COMPLETO! 🎯", lines: [api.D.rounds + " categorias  •  " + score + " pontos"] }); } },
      draw() {
        bg(x, "#052e16", "#0f172a"); title(x, "🎯 Pinpoint", "#4ade80");
        x.fillStyle = "#bbf7d0"; x.font = "700 16px sans-serif"; x.textAlign = "center";
        x.fillText("Que categoria liga estas palavras?", 240, 88);
        for (let i = 0; i < 5; i++) {
          const by = 112 + i * 62;
          x.fillStyle = i < shown ? "rgba(34,197,94,.22)" : "rgba(255,255,255,.06)";
          x.strokeStyle = i < shown ? "#4ade80" : "rgba(148,163,184,.4)"; x.lineWidth = 2;
          x.beginPath(); x.roundRect(90, by, 300, 50, 14); x.fill(); x.stroke();
          x.fillStyle = i < shown ? "#f0fdf4" : "#64748b"; x.font = "800 21px sans-serif"; x.textAlign = "center";
          x.fillText(i < shown ? clues[i] : "• • •", 240, by + 33);
        }
        if (feedback) { x.fillStyle = feedback.startsWith("✔") ? "#4ade80" : "#fbbf24"; x.font = "800 17px sans-serif"; x.textAlign = "center"; x.fillText(feedback, 240, 452); }
        btnDraw(x, 150, 470, 180, "👁 Revelar dica", "#4ade80", shown >= 5 || over);
        opts.forEach((o, i) => {
          const bx = i % 2 ? 248 : 24, by = 516 + Math.floor(i / 2) * 48;
          x.fillStyle = dead.has(o) ? "rgba(127,29,29,.5)" : "rgba(2,6,23,.6)";
          x.strokeStyle = dead.has(o) ? "#7f1d1d" : "#38bdf8"; x.lineWidth = 2;
          x.beginPath(); x.roundRect(bx, by, 208, 40, 12); x.fill(); x.stroke();
          x.fillStyle = dead.has(o) ? "#f87171" : "#e2e8f0"; x.font = "800 14px sans-serif"; x.textAlign = "center";
          x.fillText(o.length > 24 ? o.slice(0, 23) + "…" : o, bx + 104, by + 26);
        });
      }
    };
  }
});

/* ═══════════ CROSSCLIMB (escada de palavras) ═══════════ */
const CROSS = [
  { words: ["CASA", "CAMA", "CARA", "CORA", "COLA"], clues: ["Onde a gente mora", "Onde a gente dorme", "Parte da frente da cabeça", "Fruta... não, é a ___-de-rosa? (flor)", "Gruda papel"], ext: "CATA", extClue: "Ele ___ o papel do chão" },
  { words: ["PATO", "PATA", "MATA", "MOTA", "MOLA"], clues: ["Ave que faz quá", "Pé do animal", "Floresta", "Poeirinha no olho", "Espiral de metal"], ext: "GATO", extClue: "Felino que mia" },
  { words: ["BOLA", "BOLO", "COLO", "COLA", "CALA"], clues: ["Redonda, do futebol", "De aniversário, com vela", "Aconchego da mãe", "Gruda papel", "Fica quieto"], ext: "MOLA", extClue: "Espiral de metal" },
  { words: ["FACA", "FALA", "MALA", "MOLA", "BOLA"], clues: ["Corta pão", "Conversa", "De viagem", "Espiral de metal", "Redonda, do futebol"], ext: "FADA", extClue: "Tem varinha mágica" },
  { words: ["PIPA", "PAPA", "MAPA", "MATA", "MOTA"], clues: ["Voa com linha no céu", "Comida de bebê", "Mostra ruas e cidades", "Floresta", "Poeirinha no olho"], ext: "RIPA", extClue: "Pedaço fino de madeira" },
  { words: ["SOLO", "COLO", "COLA", "CORA", "CARA"], clues: ["Chão, terra", "Aconchego da mãe", "Gruda papel", "Flor cor-de-___", "Parte da frente da cabeça"], ext: "BOLO", extClue: "De aniversário, com vela" },
  { words: ["GATO", "PATO", "PATA", "MATA", "MOTA"], clues: ["Felino que mia", "Ave que faz quá", "Pé do animal", "Floresta", "Poeirinha no olho"], ext: "RATO", extClue: "Roedor de esgoto" }
].filter(l => l.words.every((w, i) => i === 0 || [...w].filter((ch, j) => ch !== l.words[i - 1][j]).length === 1));
const crossclimb = arcade({
  id: "crossclimb", title: "Crossclimb", W: 480, H: 640, def: "Normal",
  hud: [["ESCADA", "0/5"], ["TEMPO", "0:00"], ["PONTOS", "0"]],
  diffs: { "Fácil": { rounds: 2 }, "Normal": { rounds: 3 }, "Difícil": { rounds: 4 } },
  instr: ["Monte a escada: toque nas palavras na ordem em que cada degrau muda só UMA letra em relação ao anterior.",
    "As dicas ajudam a identificar cada palavra. No fim da escada, acerte a palavra bônus que continua a sequência."],
  create(api) {
    const x = api.ctx;
    let deck, round, lad, bank, chosen, errs, tm, over, endT, score, bonus, bonusOpts;
    const hudAll = () => { api.hud(0, chosen.length + "/5"); api.hud(2, Math.max(0, score)); };
    const next = () => {
      lad = deck[round];
      bank = shuf(lad.words.map((w, i) => ({ w, clue: lad.clues[i], used: false })));
      chosen = []; bonus = false; bonusOpts = [];
      hudAll();
    };
    const init = () => { deck = shuf(CROSS.slice()); round = 0; errs = 0; tm = 0; over = false; endT = 0; score = 1000; next(); };
    const advance = () => { round++; if (round >= api.D.rounds) { over = true; endT = 0; score = Math.max(100, score - Math.floor(tm) * 2 - errs * 30); sfx(880, .4, "triangle", .3); } else next(); hudAll(); };
    init();
    return {
      start() { init(); api.msg(""); }, idle() { init(); },
      dbg: () => ({ lad, chosen, bonus, over, errs, round }),
      ptr(type, px, py) {
        if (type !== "down" || over) return;
        if (bonus) {
          bonusOpts.forEach((o, i) => { const by = 300 + i * 56;
            if (px >= 140 && px <= 340 && py >= by && py <= by + 44) {
              if (o === lad.ext) { score += 150; api.msg("✔ Bônus: " + lad.ext + " (+150)"); sfx(820, .12, "triangle", .25); }
              else { errs++; api.msg("✕ Era " + lad.ext); sfx(150, .12, "sine", .2); }
              bonus = false; setTimeout(advance, 600);
            } });
          return;
        }
        bank.forEach((b, i) => { const by = 300 + i * 56;
          if (!b.used && px >= 40 && px <= 440 && py >= by && py <= by + 44) {
            const expected = lad.words[chosen.length];
            const okOrder = chosen.length === 0 ? true : [...b.w].filter((ch, j) => ch !== chosen[chosen.length - 1][j]).length === 1;
            if (b.w === expected || (chosen.length === 0 && lad.words.includes(b.w) && okOrder && b.w === lad.words[0])) {
              b.used = true; chosen.push(b.w); score += 40; sfx(600 + chosen.length * 60, .08, "triangle", .2);
              if (chosen.length === 5) {
                bonus = true;
                const pool = shuf(CROSS.flatMap(l => l.words).filter(w => w !== lad.ext && [...w].filter((ch, j) => ch !== lad.words[0][j]).length <= 2));
                bonusOpts = shuf([lad.ext, pool[0], pool[1]]);
                api.msg("Escada pronta! Palavra bônus: " + lad.extClue);
              }
            } else { errs++; api.msg(chosen.length === 0 ? "Essa não é a primeira da escada" : "Tem que mudar só uma letra do degrau anterior"); sfx(150, .12, "sine", .2); }
            hudAll();
          } });
      },
      update(dt) { if (!over) { tm += dt; api.hud(1, fmtT(tm)); }
        if (over) { endT += dt; if (endT > 1.3) api.finish(score, "win", { title: "CROSSCLIMB COMPLETO! 🪜", lines: ["Tempo: " + fmtT(tm) + "  •  Erros: " + errs] }); } },
      draw() {
        bg(x, "#172554", "#0f172a"); title(x, "🪜 Crossclimb", "#93c5fd");
        x.textAlign = "center";
        for (let i = 0; i < 5; i++) {
          const by = 84 + i * 40, w = chosen[i];
          x.fillStyle = w ? "rgba(59,130,246,.35)" : "rgba(255,255,255,.06)";
          x.strokeStyle = w ? "#60a5fa" : "rgba(148,163,184,.4)"; x.lineWidth = 2;
          x.beginPath(); x.roundRect(165, by, 150, 34, 10); x.fill(); x.stroke();
          x.fillStyle = w ? "#eff6ff" : "#475569"; x.font = "900 19px sans-serif";
          x.fillText(w || "• • • •", 240, by + 24);
        }
        if (bonus) {
          x.fillStyle = "#fde047"; x.font = "800 16px sans-serif"; x.fillText("Bônus: " + lad.extClue, 240, 282);
          bonusOpts.forEach((o, i) => btnDraw(x, 140, 300 + i * 56, 200, o, "#fde047", false));
        } else {
          x.fillStyle = "#bfdbfe"; x.font = "700 15px sans-serif"; x.fillText("Toque nas palavras na ordem da escada:", 240, 282);
          bank.forEach((b, i) => { const by = 300 + i * 56;
            x.fillStyle = b.used ? "rgba(30,41,59,.6)" : "rgba(2,6,23,.6)";
            x.strokeStyle = b.used ? "#334155" : "#38bdf8"; x.lineWidth = 2;
            x.beginPath(); x.roundRect(40, by, 400, 44, 12); x.fill(); x.stroke();
            x.textAlign = "left"; x.fillStyle = b.used ? "#475569" : "#e2e8f0"; x.font = "900 19px sans-serif"; x.fillText(b.w, 62, by + 29);
            x.font = "600 14px sans-serif"; x.fillStyle = b.used ? "#475569" : "#94a3b8"; x.fillText(b.clue, 140, by + 29); x.textAlign = "center"; });
        }
      }
    };
  }
});

/* ═══════════ WEND (caça-palavras em trilha) ═══════════ */
const WEND5 = ["PRAIA", "LIVRO", "VERDE", "NOITE", "FESTA", "CARRO", "PORTA", "CHAVE", "NUVEM", "TERRA", "VENTO", "FOLHA", "PEDRA", "SONHO", "TEMPO", "CAMPO", "BARCO", "TREVO", "MELÃO", "PEIXE"];
const WEND6 = ["JANELA", "ESCOLA", "CIDADE", "FUTURO", "PLANTA", "BRASIL", "MÚSICA", "AMIGOS", "VIAGEM", "JARDIM", "OUTONO", "CAVALO"];
const wend = arcade({
  id: "wend", title: "Wend", W: 480, H: 640, def: "Normal",
  hud: [["PALAVRAS", "0/5"], ["TEMPO", "0:00"], ["PONTOS", "0"]],
  diffs: { "Fácil": { n: 5, show: true }, "Normal": { n: 5, show: true }, "Difícil": { n: 6, show: false } },
  instr: ["Trace palavras arrastando pelas letras vizinhas (sem diagonal). Cada letra da grade é usada exatamente uma vez: ache todas as palavras escondidas.",
    "No Fácil e no Normal a lista de palavras aparece embaixo. No Difícil, só os tamanhos — e a grade é maior."],
  create(api) {
    const x = api.ctx, n = api.D.n, CS = Math.min(72, Math.floor(420 / n)), OX = (480 - CS * n) / 2, OY = 96;
    let grid, words, found, usedCells, trace, tm, over, endT, dragging;
    const hudAll = () => { api.hud(0, found.size + "/" + words.length); api.hud(2, Math.max(0, 1000 - Math.floor(tm) * 2)); };
    const init = () => {
      const pool = shuf((n === 5 ? WEND5 : WEND6).slice());
      words = pool.slice(0, n);
      const path = zipGen(n);
      grid = Array.from({ length: n }, () => Array(n).fill(""));
      words.join("").split("").forEach((ch, i) => { const [r, c] = path[i]; grid[r][c] = ch; });
      found = new Set(); usedCells = new Set(); trace = []; tm = 0; over = false; endT = 0; dragging = false;
      hudAll();
    };
    const cellAt = (px, py) => { const c = Math.floor((px - OX) / CS), r = Math.floor((py - OY) / CS); return r >= 0 && r < n && c >= 0 && c < n ? [r, c] : null; };
    const tryTrace = cell => {
      if (!cell || over) return;
      const k = cell[0] + "," + cell[1];
      if (usedCells.has(k)) return;
      if (trace.length && trace[trace.length - 1][0] === cell[0] && trace[trace.length - 1][1] === cell[1]) return;
      if (trace.length >= 2 && trace[trace.length - 2][0] === cell[0] && trace[trace.length - 2][1] === cell[1]) { trace.pop(); return; }
      if (trace.some(p => p[0] === cell[0] && p[1] === cell[1])) return;
      if (trace.length) { const [lr, lc] = trace[trace.length - 1]; if (Math.abs(cell[0] - lr) + Math.abs(cell[1] - lc) !== 1) return; }
      trace.push(cell); sfx(460 + trace.length * 30, .04, "triangle", .12);
    };
    const release = () => {
      if (!trace.length) return;
      const str = trace.map(([r, c]) => grid[r][c]).join("");
      const rev = [...str].reverse().join("");
      const hit = words.find(w => !found.has(w) && (w === str || w === rev));
      if (hit) {
        found.add(hit); trace.forEach(([r, c]) => usedCells.add(r + "," + c));
        api.msg("✔ " + hit); sfx(780, .12, "triangle", .25); hudAll();
        if (found.size === words.length) { over = true; endT = 0; sfx(880, .4, "triangle", .3); }
      } else if (str.length > 1) { api.msg("✕ " + str + " não é uma das palavras"); sfx(150, .1, "sine", .18); }
      trace = [];
    };
    init();
    return {
      start() { init(); api.msg(""); }, idle() { init(); },
      dbg: () => ({ n, grid, words, found: [...found], over }),
      ptr(type, px, py) {
        if (over) return;
        if (type === "down") { dragging = true; trace = []; tryTrace(cellAt(px, py)); }
        else if (type === "move" && dragging) tryTrace(cellAt(px, py));
        else if (type === "up") { dragging = false; release(); }
      },
      update(dt) { if (!over) { tm += dt; api.hud(1, fmtT(tm)); hudAll(); }
        if (over) { endT += dt; if (endT > 1.3) api.finish(Math.max(100, 1000 - Math.floor(tm) * 2), "win", { title: "WEND COMPLETO! 🔤", lines: ["Tempo: " + fmtT(tm) + "  •  " + words.length + " palavras"] }); } },
      draw() {
        bg(x, "#500724", "#0f172a"); title(x, "🔤 Wend", "#f9a8d4");
        const inTrace = new Set(trace.map(p => p[0] + "," + p[1]));
        if (trace.length > 1) { x.strokeStyle = "#f472b6"; x.lineWidth = CS * .5; x.lineCap = "round"; x.lineJoin = "round"; x.globalAlpha = .55; x.beginPath();
          trace.forEach(([r, c], i) => { const px = OX + c * CS + CS / 2, py = OY + r * CS + CS / 2; i ? x.lineTo(px, py) : x.moveTo(px, py); }); x.stroke(); x.globalAlpha = 1; }
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
          const px = OX + c * CS, py = OY + r * CS, k = r + "," + c;
          x.fillStyle = usedCells.has(k) ? "rgba(34,197,94,.4)" : inTrace.has(k) ? "rgba(244,114,182,.5)" : "rgba(255,255,255,.08)";
          x.beginPath(); x.roundRect(px + 3, py + 3, CS - 6, CS - 6, 12); x.fill();
          x.fillStyle = usedCells.has(k) ? "#bbf7d0" : "#fdf2f8"; x.font = "900 " + CS * .44 + "px sans-serif"; x.textAlign = "center";
          x.fillText(grid[r][c], px + CS / 2, py + CS * .66);
        }
        const str = trace.map(([r, c]) => grid[r][c]).join("");
        x.fillStyle = "#f9a8d4"; x.font = "900 24px sans-serif"; x.textAlign = "center";
        x.fillText(str || "Arraste pelas letras", 240, OY + CS * n + 44);
        x.font = "700 16px sans-serif";
        words.forEach((w, i) => {
          const label = api.D.show ? w : w.length + " letras";
          x.fillStyle = found.has(w) ? "#4ade80" : "#cbd5e1";
          x.fillText((found.has(w) ? "✔ " : "") + label, 240, OY + CS * n + 82 + i * 26);
        });
      }
    };
  }
});

/* ═══════════ 8 BALL POOL (sinuca vs IA) ═══════════ */
const PCOL = { 1: "#facc15", 2: "#2563eb", 3: "#dc2626", 4: "#7c3aed", 5: "#f97316", 6: "#16a34a", 7: "#991b1b", 8: "#111827" };
const pool = arcade({
  id: "pool8", title: "8 Ball Pool", W: 640, H: 480, def: "Normal",
  hud: [["VOCÊ", "—"], ["VEZ", "Sua"], ["PONTOS", "0"]],
  diffs: { "Fácil": { err: .055 }, "Normal": { err: .03 }, "Difícil": { err: .014 } },
  instr: ["Sinuca 8 Ball contra a IA: a primeira bola encaçapada define seu grupo (lisas 1–7 ou listras 9–15). Encaçape todas as suas e só depois a bola 8 para vencer. Encaçapar a 8 antes da hora perde o jogo!",
    "Para mirar: arraste o dedo/mouse ou use as setinhas ← → (Shift = ajuste fino). Força pré-definida: ↑ aumenta e ↓ diminui (fica guardada); Espaço ou botão TACAR taca nessa força. EFEITO (tecla E): clique na bola para escolher onde bater, clique de novo para fechar — cima avança, baixo volta, lado faz curva. Botão PULO (ou tecla Q): a branca pula por cima das bolas!",
    "Regras oficiais (WPA): falta dá bola na mão para o ADVERSÁRIO, que coloca a branca onde quiser — encaçapar a branca, não acertar nenhuma bola, acertar primeiro o grupo errado, ou nenhuma bola tocar a tabela depois do contato. Na saída a mesa continua aberta — e encaçapar a 8 na saída ganha a partida na hora! Encaçapar a 8 com falta (ex.: junto com a branca) perde o jogo, mesmo no final."],
  create(api) {
    const x = api.ctx, R = 11, TX = 56, TY = 66, TW = 528, TH = 322, CY = TY + TH / 2;
    const POCKETS = [[TX, TY], [TX + TW / 2, TY], [TX + TW, TY], [TX, TY + TH], [TX + TW / 2, TY + TH], [TX + TW, TY + TH]];
    let balls, turn, groups, phase, aimAng, presetPower = 460, powerHeld = 0, powerHoldT = 0, keysHeld, sinkAnims, stickT, aiT, over, endT, result, pottedThisTurn, scratch, score, firstHit, breakShot, railAfter, breakRails, kitchen;
    let spinX = 0, spinY = 0, jumpArmed = false, spinOpen = false, spinPicked = false, shotDir = { x: 1, y: 0 }, shotSpin = { x: 0, y: 0 }, spinKicked = false, airT = 0, airDur = 0, spinT = 0, landHit = false, landBoost = false;
    const cue = () => balls[0];
    // soltar o mouse/tecla fora do canvas também para a força (não fica grudada)
    document.addEventListener("pointerup", () => { powerHeld = 0; });
    document.addEventListener("pointercancel", () => { powerHeld = 0; });
    window.addEventListener("blur", () => { powerHeld = 0; if (keysHeld) keysHeld = {}; });
    document.addEventListener("keyup", e => { if (keysHeld && (e.key === "ArrowUp" || e.key === "ArrowDown")) keysHeld[e.key] = false; });
    const groupOf = num => num === 8 ? "8" : num < 8 ? "lisas" : "listras";
    const remaining = g => balls.filter(b => b.alive && b.num !== 0 && groupOf(b.num) === g).length;
    const hudAll = () => {
      api.hud(0, groups.player ? groups.player + " (" + remaining(groups.player) + ")" : "—");
      api.hud(1, over ? "Fim" : turn === "player" ? "Sua" : "IA");
      api.hud(2, score);
    };
    const init = () => {
      balls = [{ num: 0, x: TX + 90, y: CY, vx: 0, vy: 0, alive: true }];
      const order = shuf([1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15]);
      let idx = 0;
      for (let row = 0; row < 5; row++) for (let i = 0; i <= row; i++) {
        const num = row === 2 && i === 1 ? 8 : order[idx++];
        balls.push({ num, x: TX + TW - 150 + row * (R * 1.78), y: CY + (i - row / 2) * (R * 2 + 1), vx: 0, vy: 0, alive: true });
      }
      turn = "player"; groups = { player: null, ai: null }; phase = "place"; aimAng = 0; keysHeld = {}; sinkAnims = []; stickT = 0;
      aiT = 0; over = false; endT = 0; result = null; pottedThisTurn = []; scratch = false; score = 0; firstHit = null;
      breakShot = true; railAfter = false; breakRails = new Set(); kitchen = true;
      hudAll();
    };
    const snap10 = (p, dir) => { const pct = (p - 120) / 7; const alvo = dir > 0 ? Math.min(100, Math.floor(pct / 10 + .001) * 10 + 10) : Math.max(0, Math.ceil(pct / 10 - .001) * 10 - 10); return 120 + alvo * 7; }; // sem Shift: 0,10,20...100%
    const effPower = p => p * (.55 + .85 * Math.pow(clamp((p - 120) / 700, 0, 1), 2)); // suave embaixo, pancada em 100%
    const shoot = (ang, power, opts = {}) => { power = effPower(power) * (breakShot ? 1.35 : 1); // saída estoura o triângulo
      cue().vx = Math.cos(ang) * power; cue().vy = Math.sin(ang) * power;
      shotDir = { x: Math.cos(ang), y: Math.sin(ang) };
      shotSpin = turn === "player" ? { x: spinX, y: spinY } : { x: opts.spinX || 0, y: opts.spinY || 0 };
      spinKicked = false; spinT = 0; landHit = false;
      spinX = 0; spinY = 0; spinOpen = false; // efeito vale só para esta tacada
      airT = 0; airDur = ((turn === "player" && jumpArmed) || opts.jump) ? .38 + power / 1400 : 0;
      if (airDur) sfx(700, .15, "sine", .2);
      jumpArmed = false;
      phase = "rolling"; pottedThisTurn = []; scratch = false; firstHit = null; stickT = .18;
      railAfter = false; breakRails = new Set(); kitchen = false;
      sfx(300, .08, "triangle", .25);
    };
    const endGame = (playerWon, why) => {
      over = true; endT = 0;
      result = { win: playerWon, score: score + (playerWon ? 500 : 0), why };
      sfx(playerWon ? 880 : 160, .5, "triangle", .3); hudAll();
    };
    const resolveTurn = () => {
      const me = turn, other = turn === "player" ? "ai" : "player";
      const wasBreak = breakShot; breakShot = false;
      // faltas (WPA): branca na caçapa, não acertar bola, grupo errado primeiro,
      // 8 primeiro com mesa aberta, e nenhuma bola na tabela depois do contato sem encaçapar
      let foul = null;
      if (scratch) foul = "encaçapou a branca";
      else if (firstHit === null) foul = "não acertou nenhuma bola";
      else if (!wasBreak && groups[me] && ((firstHit === 8 && remaining(groups[me]) > 0) || (firstHit !== 8 && groupOf(firstHit) !== groups[me]))) foul = remaining(groups[me]) === 0 ? "tinha que acertar a 8 primeiro" : "acertou primeiro a bola errada";
      else if (!wasBreak && !groups[me] && firstHit === 8) foul = "acertou a 8 com a mesa aberta";
      else if (!pottedThisTurn.length && !railAfter) foul = "nenhuma bola tocou a tabela depois do contato";
      if (wasBreak && !foul && !pottedThisTurn.length && breakRails.size < 4) foul = "saída fraca (menos de 4 bolas na tabela)";
      const potted8 = pottedThisTurn.includes(8) || !balls.find(b=>b.num===8)?.alive;
      if (potted8 && wasBreak) { // regra do Diego: 8 na saída ganha na hora
        endGame(me === "player", "Bola 8 na saída! Vitória!");
        return;
      } else if (potted8) {
        const cleared = groups[me] && remaining(groups[me]) === 0;
        const win = cleared && !foul;
        endGame(me === "player" ? win : !win,
          foul ? "Bola 8 com falta (" + foul + ")" : cleared ? "Bola 8 encaçapada!" : "Bola 8 antes da hora");
        return;
      }
      // grupo só se define encaçapando sem falta e depois da saída (mesa aberta na saída)
      if (!wasBreak && !foul && !groups[me] && pottedThisTurn.length) {
        groups[me] = groupOf(pottedThisTurn[0]);
        groups[other] = groups[me] === "lisas" ? "listras" : "lisas";
        api.msg((me === "player" ? "Você é " : "IA é ") + groups[me]);
      }
      const mine = wasBreak ? pottedThisTurn.length
        : pottedThisTurn.filter(num => groups[me] && groupOf(num) === groups[me]).length;
      if (me === "player" && !foul) score += mine * 100;
      if (scratch) { cue().alive = true; cue().vx = cue().vy = 0; cue().x = TX + 90; cue().y = CY; }
      if (foul) { // falta: vez passa e o adversário tem bola na mão (na saída, atrás da linha)
        turn = other; kitchen = wasBreak;
        api.msg("Falta (" + foul + ")! Bola na mão " + (other === "player"
          ? (kitchen ? "sua, atrás da linha de saída" : "sua: toque onde quer a branca") : "da IA"));
        sfx(220, .15, "sine", .2);
        if (other === "player") phase = "place";
        else { aiPlace(); phase = "aim"; aiT = 1.1; }
        hudAll(); return;
      }
      const keep = mine > 0;
      turn = keep ? me : other;
      phase = "aim"; aiT = 1.1;
      if (!keep) api.msg(turn === "player" ? "Sua vez" : "Vez da IA");
      hudAll();
    };
    const spotFree = (px, py) => px > TX + R && px < (kitchen ? TX + 120 : TX + TW - R) && py > TY + R && py < TY + TH - R &&
      balls.every(b => b.num === 0 || !b.alive || Math.hypot(b.x - px, b.y - py) > R * 2 + 2) &&
      POCKETS.every(([qx, qy]) => Math.hypot(qx - px, qy - py) > 22);
    const aiPlace = () => {
      const targets = balls.filter(b => b.alive && b.num !== 0 &&
        ((!groups.ai && b.num !== 8) || groupOf(b.num) === groups.ai || (groups.ai && remaining(groups.ai) === 0 && b.num === 8)));
      for (const b of targets) for (const [px, py] of POCKETS) {
        const ang = Math.atan2(py - b.y, px - b.x);
        const gx = b.x - Math.cos(ang) * 130, gy = b.y - Math.sin(ang) * 130;
        if (spotFree(gx, gy)) { cue().x = gx; cue().y = gy; cue().alive = true; return; }
      }
      for (let gx = TX + 40; gx < TX + TW - 30; gx += 18) for (let gy = TY + 30; gy < TY + TH - 20; gy += 18)
        if (spotFree(gx, gy)) { cue().x = gx; cue().y = gy; cue().alive = true; return; }
      cue().x = TX + 90; cue().y = CY; cue().alive = true;
    };
    const aiShoot = () => {
      const targets = balls.filter(b => b.alive && b.num !== 0 &&
        ((!groups.ai && b.num !== 8) || groupOf(b.num) === groups.ai || (groups.ai && remaining(groups.ai) === 0 && b.num === 8)));
      if (!targets.length) { resolveTurn(); return; }
      let best = null;
      for (const b of targets) for (const [px, py] of POCKETS) {
        const dPocket = Math.hypot(px - b.x, py - b.y), dCue = Math.hypot(b.x - cue().x, b.y - cue().y);
        const angBall = Math.atan2(py - b.y, px - b.x);
        const gx = b.x - Math.cos(angBall) * R * 2, gy = b.y - Math.sin(angBall) * R * 2;
        const angCue = Math.atan2(gy - cue().y, gx - cue().x);
        const cut = Math.abs(Math.atan2(Math.sin(angCue - angBall), Math.cos(angCue - angBall)));
        const cost = dPocket + dCue * .6 + cut * 260;
        if (!best || cost < best.cost) best = { cost, ang: angCue, power: clamp(240 + dCue * .9 + dPocket * .5, 300, 760), b, px, py, gx, gy, cut, dCue, dPocket };
      }
      // IA usa efeito/pulo quando vale a pena
      const opts = {};
      const segDist = (qx, qy) => { const vx = best.gx - cue().x, vy = best.gy - cue().y, L2 = vx * vx + vy * vy || 1;
        let tt = ((qx - cue().x) * vx + (qy - cue().y) * vy) / L2; tt = clamp(tt, 0, 1);
        return { d: Math.hypot(qx - (cue().x + vx * tt), qy - (cue().y + vy * tt)), tt }; };
      const blocker = balls.find(b => b.alive && b.num !== 0 && b !== best.b &&
        (() => { const r = segDist(b.x, b.y); return r.d < R * 2 - 2 && r.tt > .08 && r.tt < .92; })());
      if (blocker && best.dCue > 90) { // bola no caminho: pula por cima, pousando no alvo
        opts.jump = true;
        // força calibrada: distância de voo (com atrito) = até o ponto fantasma + um pouco
        const distGhost = Math.hypot(best.gx - cue().x, best.gy - cue().y);
        const flyDist = pw => { const e = effPower(pw), T = .38 + e / 1400, k = -Math.log(.55);
          return e * (1 - Math.exp(-k * T)) / k; };
        let lo = 120, hi = 820;
        for (let i = 0; i < 24; i++) { const mid = (lo + hi) / 2;
          if (flyDist(mid) < distGhost + 14) lo = mid; else hi = mid; }
        best.power = clamp((lo + hi) / 2 * rnd(.96, 1.04), 200, 820); // variação justa
        api.msg("IA pulou a branca por cima! 🦘");
      } else if (best.cut < .22 && best.dPocket < 260) {
        opts.spinY = -.65; // tacada reta: retrocesso pra branca não seguir pra caçapa
        api.msg("IA usou efeito de retrocesso 🎯");
      } else if (best.cut > .7) {
        opts.spinX = Math.random() < .5 ? -.5 : .5; // corte fino: efeito lateral
        opts.spinY = .35;
        api.msg("IA usou efeito lateral 🎯");
      } else if (Math.random() < .3) {
        opts.spinY = .5; // avanço pra posicionar a branca
      }
      shoot(best.ang + rnd(-api.D.err, api.D.err) * (opts.jump ? .45 : 1), best.power, opts);
    };
    init();
    return {
      start() { init(); api.msg("Saída: posicione a branca atrás da linha branca e solte para confirmar"); }, idle() { init(); },
      dbg: () => ({ balls, turn, groups, phase, over, score, aimAng, presetPower, aiT, sink: sinkAnims.length, firstHit, spin: () => ({ spinX, spinY, jumpArmed, airDur, spinOpen }),
        setSpin(x2, y2, j) { spinX = x2; spinY = y2; jumpArmed = !!j; },
        beginPlace() { turn = "player"; phase = "place"; cue().alive = true; }, kitchen, breakShot,
        setShot(o) { if (o.potted) pottedThisTurn = o.potted; scratch = !!o.scratch; firstHit = o.firstHit ?? null; railAfter = !!o.rail; breakShot = !!o.brk; turn = o.turn || "player"; phase = "rolling"; },
        resolve() { resolveTurn(); }, aiShoot }),
      ptr(type, px, py) {
        if (over || turn !== "player") return;
        if (phase === "place") {
          if ((type === "down" || type === "move") && spotFree(px, py)) { cue().x = px; cue().y = py; }
          if (type === "up" && spotFree(cue().x, cue().y)) { phase = "aim"; api.msg("Branca colocada. Mire e taca!"); sfx(560, .07, "triangle", .18); hudAll(); }
          return;
        }
        if (phase !== "aim") return;
        if (spinOpen) {
          if (type === "down" && spinPicked) { spinOpen = false; spinPicked = false; sfx(700, .06, "sine", .15); return; }
          if ((type === "down" || type === "move") && Math.hypot(px - 320, py - 246) < 84) {
            spinX = clamp((px - 320) / 62, -.85, .85); spinY = clamp((246 - py) / 62, -.85, .85);
            if (type === "down") { spinPicked = true; sfx(800, .05, "sine", .15); } return; }
          if (type === "down") return; // painel aberto: clique fora não mira nem taca
        }
        if (type === "down" && inBtn(px, py, 312, 416, 92)) { spinOpen = !spinOpen; spinPicked = false; sfx(600, .06, "sine", .15); return; }
        if (type === "down" && inBtn(px, py, 412, 416, 84)) { jumpArmed = !jumpArmed; sfx(600, .06, "sine", .15); return; }
        if ((type === "down" || type === "move") && Math.hypot(px - 562, py - 438) < 34) {
          spinX = clamp((px - 562) / 20, -.85, .85); spinY = clamp((438 - py) / 20, -.85, .85); return; }
        if (type === "up") powerHeld = 0;
        if (type === "down" && inBtn(px, py, 132, 416, 34)) { powerHeld = -1; presetPower = snap10(presetPower, -1); return; }
        if (type === "down" && inBtn(px, py, 270, 416, 34)) { powerHeld = 1; presetPower = snap10(presetPower, 1); return; }
        if (type === "down" && inBtn(px, py, 14, 416, 110)) { shoot(aimAng, presetPower); return; }
        if (type === "down" || type === "move") {
          const dx = px - cue().x, dy = py - cue().y;
          if (Math.hypot(dx, dy) > 24) aimAng = Math.atan2(dy, dx);
        }
      },
      key(e, down) {
        if (over || turn !== "player") return false;
        if (phase === "place") {
          if (!down) return true;
          const step = e.shiftKey ? 2 : 8;
          const nx = cue().x + (e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0);
          const ny = cue().y + (e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0);
          if ((nx !== cue().x || ny !== cue().y) && spotFree(nx, ny)) { cue().x = nx; cue().y = ny; }
          if (e.key === "Enter" && spotFree(cue().x, cue().y)) { phase = "aim"; api.msg("Branca colocada. Mire e taca!"); hudAll(); }
          return ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Enter"].includes(e.key);
        }
        if (phase !== "aim") return false;
        if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
          keysHeld[e.key] = down; keysHeld.shift = e.shiftKey;
          if (down && !e.repeat && e.key === "ArrowUp") presetPower = e.shiftKey ? clamp(presetPower + 7, 120, 820) : snap10(presetPower, 1); // sem Shift +10%, Shift +1%
          if (down && !e.repeat && e.key === "ArrowDown") presetPower = e.shiftKey ? clamp(presetPower - 7, 120, 820) : snap10(presetPower, -1);
          return true; }
        if (down && (e.key === "e" || e.key === "E")) { spinOpen = !spinOpen; spinPicked = false; return true; }
        if (down && (e.key === "q" || e.key === "Q")) { jumpArmed = !jumpArmed; return true; }
        if (down && (e.key === "r" || e.key === "R")) { spinX = 0; spinY = 0; return true; }
        if (down && "wasdWASD".includes(e.key)) {
          if (e.key.toLowerCase() === "a") spinX = clamp(spinX - .25, -.85, .85);
          if (e.key.toLowerCase() === "d") spinX = clamp(spinX + .25, -.85, .85);
          if (e.key.toLowerCase() === "w") spinY = clamp(spinY + .25, -.85, .85);
          if (e.key.toLowerCase() === "s") spinY = clamp(spinY - .25, -.85, .85);
          return true; }
        if (e.key === " ") {
          if (down && !e.repeat) shoot(aimAng, presetPower);
          return true;
        }
        return false;
      },
      update(dt) {
        sinkAnims.forEach(a => { a.t += dt; }); sinkAnims = sinkAnims.filter(a => a.t < .45);
        stickT = Math.max(0, stickT - dt);
        if (!over && phase === "aim" && turn === "player") {
          const sp = (keysHeld.shift ? .18 : 2.2) * dt; // Shift: mira bem devagar
          if (keysHeld.ArrowLeft) aimAng -= sp;
          if (keysHeld.ArrowRight) aimAng += sp;
          if (phase !== "aim") powerHeld = 0;
          const holdDir = (keysHeld.ArrowUp || powerHeld > 0) ? 1 : (keysHeld.ArrowDown || powerHeld < 0) ? -1 : 0;
          if (holdDir && !keysHeld.shift) { powerHoldT += dt; if (powerHoldT > .32) { powerHoldT = 0; presetPower = snap10(presetPower, holdDir); } }
          else powerHoldT = 0;
          if (keysHeld.shift) {
            if (keysHeld.ArrowUp || powerHeld > 0) presetPower = clamp(presetPower + 14 * dt, 120, 820);
            if (keysHeld.ArrowDown || powerHeld < 0) presetPower = clamp(presetPower - 14 * dt, 120, 820);
          }
        }
        if (over) { endT += dt; if (endT > 1.5) api.finish(result.score, result.win ? "win" : "loss", { title: result.win ? "VOCÊ VENCEU! 🎱" : "A IA VENCEU 🎱", lines: [result.why, "Suas bolas restantes: " + (groups.player ? remaining(groups.player) : 7)] }); return; }
        if (phase === "aim" && turn === "ai") { aiT -= dt; if (aiT <= 0) aiShoot(); return; }
        if (phase !== "rolling") return;
        const steps = Math.max(4, Math.ceil(dt / (1 / 240))), sdt = dt / steps;
        for (let s = 0; s < steps; s++) {
          for (const b of balls) {
            if (!b.alive) continue;
            if (b.num === 0 && phase === "rolling") {
              if (airDur) airT += sdt;
              spinT += sdt;
              // efeito lateral faz a branca curvar (massé) e acaba em ~1,5s
              const spd0 = Math.hypot(b.vx, b.vy);
              if (shotSpin.x && firstHit === null && spinT < 1.2 && spd0 > 40 && !(airDur && airT < airDur)) {
                // curva só com a bola andando: morre junto com a velocidade (não arrasta bola lenta/parada)
                const curve = shotSpin.x * 240 * Math.exp(-spinT * 2.2) * Math.min(1, spd0 / 260);
                b.vx += -shotDir.y * curve * sdt; b.vy += shotDir.x * curve * sdt;
              }
            }
            b.x += b.vx * sdt; b.y += b.vy * sdt;
            const spd = Math.hypot(b.vx, b.vy);
            if (spd > 1) { b.rot = (b.rot || 0) + spd * sdt / R; b.dir = Math.atan2(b.vy, b.vx); }
            const fr = Math.pow(.55, sdt); b.vx *= fr; b.vy *= fr;
            if (Math.hypot(b.vx, b.vy) < 3) { b.vx = 0; b.vy = 0; }
            const airborne = b.num === 0 && airDur && airT < airDur && Math.sin(Math.PI * airT / airDur) > .25;
            for (const [px, py] of airborne ? [] : POCKETS) {
              const pd = Math.hypot(b.x - px, b.y - py);
              const toward = pd > 0 && (b.vx * (px - b.x) + b.vy * (py - b.y)) / pd > 0; // só cai em movimento pra caçapa
              if (pd >= 16 && pd < 24 && spd > 30) { // sucção bem pouquinha, só quase dentro
                b.vx += (px - b.x) / pd * 55 * sdt; b.vy += (py - b.y) / pd * 55 * sdt;
              }
              if (pd < 20 && toward) {
                b.alive = false; b.vx = b.vy = 0; sinkAnims.push({ x: px, y: py, num: b.num, t: 0 });
                if (b.num === 0) scratch = true; else pottedThisTurn.push(b.num);
                sfx(520, .12, "triangle", .25);
              }
            }
            if (!b.alive) continue;
            let railed = false;
            const nearPocket = POCKETS.some(([qx, qy]) => Math.hypot(b.x - qx, b.y - qy) < 22);
            if (!airborne && !nearPocket) { // perto da caçapa não bate na tabela: entra na boca ou passa
            if (b.x < TX + R) { b.x = TX + R; b.vx = Math.abs(b.vx) * .82; railed = true; }
            if (b.x > TX + TW - R) { b.x = TX + TW - R; b.vx = -Math.abs(b.vx) * .82; railed = true; }
            if (b.y < TY + R) { b.y = TY + R; b.vy = Math.abs(b.vy) * .82; railed = true; }
            if (b.y > TY + TH - R) { b.y = TY + TH - R; b.vy = -Math.abs(b.vy) * .82; railed = true; }
            if (railed) { if (firstHit !== null) railAfter = true; if (b.num !== 0) breakRails.add(b.num);
              if (b.num === 0 && shotSpin.x) { const kk = shotSpin.x * 45 * Math.exp(-spinT * 1.8); b.vx += -shotDir.y * kk; b.vy += shotDir.x * kk; shotSpin.x *= .35; } }
            }
          }
          for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
            const a = balls[i], b = balls[j];
            if (!a.alive || !b.alive) continue;
            const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
            const cueAir = airDur && airT < airDur && Math.sin(Math.PI * airT / airDur) > .25;
            // subindo passa por cima; descendo, se encostar em bola, bate de verdade (direção do contato = linha verde)
            if (cueAir && (a.num === 0 || b.num === 0) && (airT < airDur * .55 || d >= R * 2)) continue;
            if (d < R * 2 && airDur && !landHit && (a.num === 0 || b.num === 0)) {
              landHit = true; airDur = 0; landBoost = true; // pousou batendo: colisão abaixo decide a direção
            }
            if (d > 0 && d < R * 2) {
              const nx = dx / d, ny = dy / d, overlap = (R * 2 - d) / 2;
              a.x -= nx * overlap; a.y -= ny * overlap; b.x += nx * overlap; b.y += ny * overlap;
              let relPre = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
              let firstContact = false;
              if (firstHit === null && (a.num === 0 || b.num === 0) && relPre > 0) { firstHit = a.num === 0 ? b.num : a.num; firstContact = true; }
              let rel = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
              if ((landBoost || firstContact) && (a.num === 0 || b.num === 0)) {
                // primeiro contato sempre transfere força: bateu, a bola atingida anda
                landBoost = false;
                const spC = Math.hypot(cue().vx, cue().vy);
                // piso só em tacada de verdade: contato devagar transfere só o proporcional
                if (spC > 90) rel = Math.max(rel, spC * .6);
              }
              if (rel > 0) {
                a.vx -= rel * nx; a.vy -= rel * ny; b.vx += rel * nx; b.vy += rel * ny;
                if (firstContact && !spinKicked && shotSpin.y) { spinKicked = true; // avanço/retrocesso DEPOIS de transferir, com teto
                  const kick = rel > 130 ? Math.sign(shotSpin.y) * Math.min(260 * Math.abs(shotSpin.y), rel * .38) : 0; // retrocesso proporcional, sem arrebatar em tacada fraca
                  cue().vx += shotDir.x * kick; cue().vy += shotDir.y * kick; }
                if (firstContact) { // tacada forte: branca segue rolando pra frente (vida real)
                  const fwd = clamp((rel - 220) / 750, 0, .42);
                  cue().vx += shotDir.x * rel * fwd; cue().vy += shotDir.y * rel * fwd;
                }
                if (rel > 60) sfx(900, .04, "triangle", Math.min(.2, rel / 2500));
              }
            }
          }
        }
        if ((!airDur || airT >= airDur) && balls.every(b => !b.alive || (b.vx === 0 && b.vy === 0))) {
          for (const b of balls) if (b.alive) { // bola parada fora do feltro volta pra borda
            b.x = clamp(b.x, TX + R, TX + TW - R); b.y = clamp(b.y, TY + R, TY + TH - R); }
          resolveTurn(); }
      },
      draw() {
        const bgg = x.createLinearGradient(0, 0, 0, 480); bgg.addColorStop(0, "#111827"); bgg.addColorStop(1, "#030712");
        x.fillStyle = bgg; x.fillRect(0, 0, 640, 480);
        x.fillStyle = "#f8fafc"; x.font = "900 26px sans-serif"; x.textAlign = "center"; x.fillText("🎱 8 Ball Pool", 320, 40);
        const wood = x.createLinearGradient(TX - 26, TY - 26, TX + TW + 26, TY + TH + 26);
        wood.addColorStop(0, "#9a3412"); wood.addColorStop(.5, "#7c2d12"); wood.addColorStop(1, "#431407");
        x.fillStyle = wood; x.shadowColor = "rgba(0,0,0,.6)"; x.shadowBlur = 18; x.shadowOffsetY = 6;
        x.beginPath(); x.roundRect(TX - 26, TY - 26, TW + 52, TH + 52, 30); x.fill();
        x.shadowBlur = 0; x.shadowOffsetY = 0;
        x.strokeStyle = "rgba(253,224,171,.35)"; x.lineWidth = 2;
        x.beginPath(); x.roundRect(TX - 20, TY - 20, TW + 40, TH + 40, 26); x.stroke();
        x.fillStyle = "#166534"; x.beginPath(); x.roundRect(TX - 12, TY - 12, TW + 24, TH + 24, 20); x.fill();
        const g = x.createRadialGradient(320, CY, 60, 320, CY, 460);
        g.addColorStop(0, "#22c55e"); g.addColorStop(.55, "#16a34a"); g.addColorStop(1, "#14532d");
        x.fillStyle = g; x.beginPath(); x.roundRect(TX, TY, TW, TH, 12); x.fill();
        x.save(); x.beginPath(); x.roundRect(TX, TY, TW, TH, 12); x.clip();
        x.fillStyle = "rgba(255,255,255,.05)";
        for (let i = 0; i < 260; i++) x.fillRect(TX + ((i * 173) % TW), TY + ((i * 97) % TH), 2, 1);
        x.strokeStyle = "rgba(255,255,255,.28)"; x.lineWidth = 2;
        x.beginPath(); x.moveTo(TX + 120, TY); x.lineTo(TX + 120, TY + TH); x.stroke();
        x.beginPath(); x.arc(TX + 120, CY, 52, -Math.PI / 2, Math.PI / 2); x.stroke();
        x.fillStyle = "rgba(255,255,255,.5)"; x.beginPath(); x.arc(TX + TW - 150, CY, 3, 0, 7); x.fill();
        x.restore();
        x.fillStyle = "#fde68a";
        for (let i = 1; i < 8; i++) { if (i === 4) continue;
          [[TX + TW * i / 8, TY - 19], [TX + TW * i / 8, TY + TH + 19]].forEach(([px, py]) => {
            x.save(); x.translate(px, py); x.rotate(Math.PI / 4); x.fillRect(-3.5, -3.5, 7, 7); x.restore(); }); }
        for (let i = 1; i < 4; i++) [[TX - 19, TY + TH * i / 4], [TX + TW + 19, TY + TH * i / 4]].forEach(([px, py]) => {
          x.save(); x.translate(px, py); x.rotate(Math.PI / 4); x.fillRect(-3.5, -3.5, 7, 7); x.restore(); });
        POCKETS.forEach(([px, py]) => {
          const leather = x.createRadialGradient(px - 5, py - 5, 4, px, py, 24);
          leather.addColorStop(0, "#b45309"); leather.addColorStop(.7, "#78350f"); leather.addColorStop(1, "#451a03");
          x.fillStyle = leather; x.beginPath(); x.arc(px, py, 23, 0, 7); x.fill();
          x.strokeStyle = "rgba(253,224,171,.5)"; x.lineWidth = 1.5; x.stroke();
          const hole = x.createRadialGradient(px - 4, py - 5, 2, px, py, 17);
          hole.addColorStop(0, "#1f2937"); hole.addColorStop(.65, "#030712"); hole.addColorStop(1, "#000");
          x.fillStyle = hole; x.beginPath(); x.arc(px, py, 16.5, 0, 7); x.fill();
          x.strokeStyle = "rgba(0,0,0,.8)"; x.lineWidth = 2; x.stroke();
          x.strokeStyle = "rgba(255,255,255,.18)"; x.lineWidth = 2;
          x.beginPath(); x.arc(px, py, 15, Math.PI * .15, Math.PI * .75); x.stroke();
        });
        if (turn === "player" && phase === "place" && !over) {
          x.strokeStyle = "#fde047"; x.lineWidth = 2.5; x.setLineDash([6, 6]);
          x.beginPath(); x.arc(cue().x, cue().y, R + 9 + Math.sin(performance.now() / 220) * 3, 0, 7); x.stroke(); x.setLineDash([]);
          x.fillStyle = "#fde047"; x.font = "800 16px sans-serif"; x.textAlign = "center";
          x.fillText(breakShot ? "Saída: posicione a branca atrás da linha" : "Bola na mão: toque onde quer a branca", 320, TY - 34);
        }
        if (turn === "player" && phase === "aim" && !over) {
          const dx = Math.cos(aimAng), dy = Math.sin(aimAng);
          // linha de mira = simulação exata da física (mesmo passo, atrito, curva e voo do pulo)
          const spd0 = effPower(presetPower) * (breakShot ? 1.35 : 1);
          const simAir = jumpArmed ? .38 + spd0 / 1400 : 0;
          let px2 = cue().x, py2 = cue().y, vx2 = dx * spd0, vy2 = dy * spd0, tt = 0, hitBall = null, land = null;
          const pts = [], ground = [];
          const sdt = 1 / 240;
          for (let step = 0; step < 240 * 4; step++) {
            tt += sdt;
            const lift = simAir && tt < simAir ? Math.sin(Math.PI * tt / simAir) : 0;
            const airborne = simAir && tt < simAir && lift > .25;
            const spd2 = Math.hypot(vx2, vy2);
            if (spinX && tt < 1.2 && spd2 > 40 && !(simAir && tt < simAir)) { const curve = spinX * 240 * Math.exp(-tt * 2.2) * Math.min(1, spd2 / 260);
              vx2 += -dy * curve * sdt; vy2 += dx * curve * sdt; }
            px2 += vx2 * sdt; py2 += vy2 * sdt;
            const fr = Math.pow(.55, sdt); vx2 *= fr; vy2 *= fr;
            if (simAir && !land && tt >= simAir) land = [px2, py2];
            if (step % 6 === 0) { pts.push([px2, py2 - lift * 30]); ground.push([px2, py2]); }
            // descendo (tt >= 55% do voo) a branca já bate em bola, igual à física:
            // a mira procura contato nessa fase também, senão a linha verde mente
            if (!airborne || tt >= simAir * .55) {
              for (const b of balls) if (b.alive && b.num !== 0 && Math.hypot(b.x - px2, b.y - py2) < R * 2) { hitBall = b; break; }
              if (hitBall) break;
            }
            if (!airborne) {
              if (POCKETS.some(([qx, qy]) => Math.hypot(qx - px2, qy - py2) < 18)) break;
              if (px2 < TX + R || px2 > TX + TW - R || py2 < TY + R || py2 > TY + TH - R) break;
            }
            if (Math.hypot(vx2, vy2) < 6 && tt > simAir) break;
          }
          pts.push([px2, py2]); ground.push([px2, py2]);
          const ex = px2, ey = py2;
          if (simAir) { // sombra no chão + arco do voo + marca exata do pouso
            x.strokeStyle = "rgba(255,255,255,.35)"; x.lineWidth = 2; x.setLineDash([3, 6]); x.beginPath();
            ground.forEach(([qx, qy], i) => i ? x.lineTo(qx, qy) : x.moveTo(qx, qy));
            x.stroke(); x.setLineDash([]);
            if (land) { x.strokeStyle = "#4ade80"; x.lineWidth = 3;
              x.beginPath(); x.arc(land[0], land[1], R, 0, 7); x.stroke();
              x.beginPath(); x.moveTo(land[0] - 7, land[1] - 7); x.lineTo(land[0] + 7, land[1] + 7);
              x.moveTo(land[0] + 7, land[1] - 7); x.lineTo(land[0] - 7, land[1] + 7); x.stroke();
              x.fillStyle = "#4ade80"; x.font = "900 12px sans-serif"; x.textAlign = "center";
              x.fillText("pouso", land[0], land[1] - R - 8); x.textAlign = "left"; }
          }
          x.strokeStyle = "rgba(253,224,71,.95)"; x.lineWidth = 2.5; x.setLineDash([7, 7]); x.beginPath();
          x.moveTo(cue().x + dx * (R + 4), cue().y + dy * (R + 4));
          pts.forEach(([qx, qy]) => x.lineTo(qx, qy));
          x.stroke(); x.setLineDash([]);
          const vl = Math.hypot(vx2, vy2) || 1, vdx = vx2 / vl, vdy = vy2 / vl;
          if (hitBall) {
            x.strokeStyle = "rgba(255,255,255,.85)"; x.lineWidth = 2;
            x.beginPath(); x.arc(ex, ey, R, 0, 7); x.stroke();
            let nx = hitBall.x - ex, ny = hitBall.y - ey; const nl = Math.hypot(nx, ny) || 1; nx /= nl; ny /= nl;
            x.strokeStyle = "#4ade80"; x.lineWidth = 3; x.setLineDash([5, 5]); x.beginPath();
            x.moveTo(hitBall.x, hitBall.y); x.lineTo(hitBall.x + nx * 150, hitBall.y + ny * 150); x.stroke(); x.setLineDash([]);
            x.fillStyle = "#4ade80"; x.beginPath(); x.arc(hitBall.x + nx * 150, hitBall.y + ny * 150, 5, 0, 7); x.fill();
            const dot = vdx * nx + vdy * ny;
            let txv = vdx - dot * nx + dx * spinY * .9, tyv = vdy - dot * ny + dy * spinY * .9;
            const tl = Math.hypot(txv, tyv);
            if (tl > .08) { txv /= tl; tyv /= tl;
              x.strokeStyle = "rgba(125,211,252,.9)"; x.lineWidth = 2.5; x.setLineDash([5, 5]); x.beginPath();
              x.moveTo(ex, ey); x.lineTo(ex + txv * 90, ey + tyv * 90); x.stroke(); x.setLineDash([]); }
          } else {
            x.fillStyle = "rgba(253,224,71,.35)"; x.beginPath(); x.arc(ex, ey, R, 0, 7); x.fill();
            const rx = px2 <= TX + R + 2 || px2 >= TX + TW - R - 2 ? -vdx : vdx;
            const ry = py2 <= TY + R + 2 || py2 >= TY + TH - R - 2 ? -vdy : vdy;
            x.strokeStyle = "rgba(253,224,71,.45)"; x.lineWidth = 2; x.setLineDash([5, 6]); x.beginPath();
            x.moveTo(ex, ey); x.lineTo(ex + rx * 90, ey + ry * 90); x.stroke(); x.setLineDash([]);
          }
          const pull = 10 + (presetPower - 120) / 700 * 46;
          const tx0 = cue().x - dx * (R + 6 + pull), ty0 = cue().y - dy * (R + 6 + pull);
          const tx1 = cue().x - dx * (R + 115 + pull), ty1 = cue().y - dy * (R + 115 + pull);
          x.strokeStyle = "#d6a35c"; x.lineWidth = 7; x.lineCap = "round"; x.beginPath(); x.moveTo(tx0, ty0); x.lineTo(tx1, ty1); x.stroke();
          x.strokeStyle = "#8a5a2b"; x.lineWidth = 4; x.beginPath();
          x.moveTo(cue().x - dx * (R + 70 + pull), cue().y - dy * (R + 70 + pull)); x.lineTo(tx1, ty1); x.stroke();
          x.fillStyle = "#38bdf8"; x.beginPath(); x.arc(tx0, ty0, 4, 0, 7); x.fill();
        }
        if (stickT > 0 && cue().alive) {
          const dx = Math.cos(aimAng), dy = Math.sin(aimAng), k = stickT / .18;
          x.strokeStyle = "rgba(214,163,92," + k + ")"; x.lineWidth = 7; x.lineCap = "round"; x.beginPath();
          x.moveTo(cue().x - dx * (R + 4 + k * 30), cue().y - dy * (R + 4 + k * 30));
          x.lineTo(cue().x - dx * (R + 140 + k * 30), cue().y - dy * (R + 140 + k * 30)); x.stroke();
        }
        sinkAnims.forEach(a => { const k = a.t / .45, rr = R * (1 - k);
          x.fillStyle = a.num === 0 ? "#f8fafc" : a.num > 8 ? "#f8fafc" : PCOL[a.num];
          x.beginPath(); x.arc(a.x, a.y, Math.max(0, rr), 0, 7); x.fill();
          x.strokeStyle = "rgba(253,224,71," + (1 - k) + ")"; x.lineWidth = 2;
          x.beginPath(); x.arc(a.x, a.y, 17 + k * 14, 0, 7); x.stroke(); });
        btnDraw(x, 14, 416, 110, "💪 Espaço", "#facc15", over || turn !== "player" || phase !== "aim");
        btnDraw(x, 132, 416, 34, "▼", "#38bdf8", over || turn !== "player" || phase !== "aim");
        btnDraw(x, 270, 416, 34, "▲", "#f472b6", over || turn !== "player" || phase !== "aim");
        x.fillStyle = "rgba(2,6,23,.7)"; x.fillRect(174, 428, 88, 16);
        { const pg = x.createLinearGradient(174, 0, 262, 0); pg.addColorStop(0, "#4ade80"); pg.addColorStop(.6, "#facc15"); pg.addColorStop(1, "#ef4444");
          x.fillStyle = pg; x.fillRect(174, 428, 88 * (presetPower - 120) / 700, 16); }
        x.strokeStyle = "#475569"; x.lineWidth = 1.5; x.strokeRect(174, 428, 88, 16);
        x.fillStyle = "#e2e8f0"; x.font = "700 11px sans-serif"; x.textAlign = "center"; x.fillText("FORÇA " + Math.round((presetPower - 120) / 700 * 100) + "%", 218, 422);
        btnDraw(x, 312, 416, 92, spinOpen ? "🎯 EFEITO ✓" : "🎯 EFEITO", (spinX || spinY) ? "#f472b6" : "#a78bfa", over || turn !== "player" || phase !== "aim");
        btnDraw(x, 412, 416, 84, jumpArmed ? "🦘 ✓" : "🦘", jumpArmed ? "#4ade80" : "#38bdf8", over || turn !== "player" || phase !== "aim");
        // seletor de efeito: toque onde quer bater na branca
        x.fillStyle = "#e2e8f0"; x.font = "700 10px sans-serif"; x.fillText("EFEITO", 562, 408);
        const sg = x.createRadialGradient(554, 430, 4, 562, 438, 26);
        sg.addColorStop(0, "#ffffff"); sg.addColorStop(1, "#94a3b8");
        x.fillStyle = sg; x.beginPath(); x.arc(562, 438, 25, 0, 7); x.fill();
        x.strokeStyle = "#475569"; x.lineWidth = 1.5; x.stroke();
        x.strokeStyle = "rgba(100,116,139,.6)"; x.lineWidth = 1;
        x.beginPath(); x.moveTo(537, 438); x.lineTo(587, 438); x.moveTo(562, 413); x.lineTo(562, 463); x.stroke();
        x.fillStyle = "#ef4444"; x.beginPath(); x.arc(562 + spinX * 20, 438 - spinY * 20, 6, 0, 7); x.fill();
        x.strokeStyle = "#fff"; x.lineWidth = 1.5; x.stroke();
        for (const b of balls) {
          if (!b.alive) continue;
          const base = b.num === 0 ? "#f8fafc" : b.num > 8 ? "#f8fafc" : PCOL[b.num];
          const lift = b.num === 0 && airDur && airT < airDur ? Math.sin(Math.PI * airT / airDur) : 0;
          x.fillStyle = "rgba(0,0,0,.35)"; x.beginPath(); x.ellipse(b.x + 2 + lift * 8, b.y + 4 + lift * 10, R * .95, R * .8, 0, 0, 7); x.fill();
          if (lift) { x.save(); x.translate(b.x, b.y - lift * 26); x.scale(1 + lift * .45, 1 + lift * .45); x.translate(-b.x, -b.y); }
          x.save(); x.beginPath(); x.arc(b.x, b.y, R, 0, 7); x.clip();
          x.fillStyle = base; x.fillRect(b.x - R, b.y - R, R * 2, R * 2);
          const rot = b.rot || 0, dir = b.dir || 0;
          if (b.num > 8) {
            x.save(); x.translate(b.x, b.y); x.rotate(dir);
            x.fillStyle = PCOL[b.num - 8];
            const band = Math.max(R * .18, Math.abs(Math.cos(rot)) * R * 1.1);
            x.fillRect(-R, -band / 2, R * 2, band); x.restore();
          }
          const bgd = x.createRadialGradient(b.x - R * .4, b.y - R * .45, R * .15, b.x, b.y, R * 1.15);
          bgd.addColorStop(0, "rgba(255,255,255,.75)"); bgd.addColorStop(.4, "rgba(255,255,255,0)"); bgd.addColorStop(1, "rgba(0,0,0,.4)");
          x.fillStyle = bgd; x.fillRect(b.x - R, b.y - R, R * 2, R * 2);
          if (b.num > 0) {
            const ox = Math.cos(dir) * Math.sin(rot) * R * .42, oy = Math.sin(dir) * Math.sin(rot) * R * .42;
            const squash = Math.max(.45, Math.abs(Math.cos(rot)));
            x.save(); x.translate(b.x + ox, b.y + oy); x.scale(squash, 1);
            x.fillStyle = "#fff"; x.beginPath(); x.arc(0, 0, R * .52, 0, 7); x.fill();
            x.fillStyle = "#111827"; x.font = "900 " + (b.num > 9 ? 8 : 10) + "px sans-serif";
            x.textAlign = "center"; x.fillText(b.num, 0, 3.5); x.restore();
          }
          x.restore();
          x.strokeStyle = "rgba(15,23,42,.45)"; x.lineWidth = 1;
          x.beginPath(); x.arc(b.x, b.y, R, 0, 7); x.stroke();
          x.fillStyle = "rgba(255,255,255,.85)";
          x.beginPath(); x.ellipse(b.x - R * .38, b.y - R * .45, R * .22, R * .14, -.6, 0, 7); x.fill();
          if (lift) x.restore();
        }
        x.fillStyle = "#e2e8f0"; x.font = "700 14px sans-serif"; x.textAlign = "center";
        const info = groups.player
          ? "Você: " + groups.player + " (" + remaining(groups.player) + " restantes)  •  IA: " + groups.ai + " (" + remaining(groups.ai) + ")"
          : "Mesa aberta: encaçape uma para definir os grupos";
        x.font = "700 11.5px sans-serif"; x.textAlign = "left"; x.fillText(info, 14, 472); x.textAlign = "center";
        if (spinOpen && turn === "player" && phase === "aim") {
          x.fillStyle = "rgba(2,6,23,.88)"; x.beginPath(); x.roundRect(150, 96, 340, 300, 20); x.fill();
          x.strokeStyle = "#a78bfa"; x.lineWidth = 3; x.stroke();
          x.fillStyle = "#fff"; x.font = "900 19px sans-serif"; x.textAlign = "center";
          x.fillText("🎯 Onde bater na branca?", 320, 132);
          x.fillStyle = "#cbd5e1"; x.font = "600 13px sans-serif";
          x.fillText("cima = avança  •  baixo = volta  •  lado = curva", 320, 154);
          const sg2 = x.createRadialGradient(292, 218, 8, 320, 246, 78);
          sg2.addColorStop(0, "#ffffff"); sg2.addColorStop(1, "#94a3b8");
          x.fillStyle = sg2; x.beginPath(); x.arc(320, 246, 74, 0, 7); x.fill();
          x.strokeStyle = "#475569"; x.lineWidth = 2; x.stroke();
          x.strokeStyle = "rgba(100,116,139,.6)"; x.lineWidth = 1.5;
          x.beginPath(); x.moveTo(246, 246); x.lineTo(394, 246); x.moveTo(320, 172); x.lineTo(320, 320); x.stroke();
          x.fillStyle = "#ef4444"; x.beginPath(); x.arc(320 + spinX * 62, 246 - spinY * 62, 13, 0, 7); x.fill();
          x.strokeStyle = "#fff"; x.lineWidth = 3; x.stroke();
          x.fillStyle = "#fde047"; x.font = "800 14px sans-serif";
          x.fillText(spinY > .2 ? "⬆ avanço" : spinY < -.2 ? "⬇ retrocesso" : spinX > .2 ? "➡ curva pra direita" : spinX < -.2 ? "⬅ curva pra esquerda" : "centro (sem efeito)", 320, 352);
          x.fillStyle = "#94a3b8"; x.font = "600 12px sans-serif";
          x.fillText(spinPicked ? "✓ selecionado! clique de novo para fechar" : "clique na bola para selecionar o efeito", 320, 376);
          x.textAlign = "left";
        }
      }
    };
  }
});

/* ═══════════ integração com o portal ═══════════ */
const NEW = [
  { id: "queens", name: "Queens", desc: "Uma rainha por linha, coluna e região (estilo LinkedIn).", icon: "👑", color: "#fde047", tint: "#fde04720", cat: "Lógica" },
  { id: "zip", name: "Zip", desc: "Um caminho por todas as casas, números em ordem.", icon: "⚡", color: "#7dd3fc", tint: "#7dd3fc20", cat: "Lógica" },
  { id: "minisudoku", name: "Mini Sudoku", desc: "Sudoku 6×6, de 1 a 6.", icon: "🔢", color: "#93c5fd", tint: "#93c5fd20", cat: "Lógica" },
  { id: "patches", name: "Patches", desc: "Divida a grade em retângulos pelas dicas.", icon: "🧩", color: "#d8b4fe", tint: "#d8b4fe20", cat: "Lógica" },
  { id: "sumbreak", name: "Sumbreak", desc: "Funda números iguais até sobrar um.", icon: "➕", color: "#fdba74", tint: "#fdba7420", cat: "Lógica" },
  { id: "pinpoint", name: "Pinpoint", desc: "Descubra a categoria que liga as palavras.", icon: "🎯", color: "#4ade80", tint: "#4ade8020", cat: "Lógica" },
  { id: "crossclimb", name: "Crossclimb", desc: "Escada de palavras: uma letra por degrau.", icon: "🪜", color: "#60a5fa", tint: "#60a5fa20", cat: "Lógica" },
  { id: "wend", name: "Wend", desc: "Trace as palavras escondidas na grade.", icon: "🔤", color: "#f9a8d4", tint: "#f9a8d420", cat: "Lógica" },
  { id: "pool8", name: "8 Ball Pool", desc: "Sinuca contra a IA: lisas, listras e a bola 8.", icon: "🎱", color: "#4ade80", tint: "#4ade8020", cat: "Esportes" }
];
NEW.forEach(g => { if (!A.catalog.some(q => q.id === g.id)) A.catalog.push(g); });
const mine = { queens, zip, minisudoku, patches, sumbreak, pinpoint, crossclimb, wend, pool8: pool }, L1 = A.launch;
A.launch = (id, root, end) => mine[id] ? (A.stop(), mine[id](root, end)) : L1(id, root, end);
})();
