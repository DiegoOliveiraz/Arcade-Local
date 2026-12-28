/* Arcade Local — Lote 7: Batalha Naval e Paciência.
   Usa o framework de games2.js (window.ArcadeKit): tela inicial, Pausar/Continuar, Reiniciar, resultado e recorde. */
(() => {
const K = window.ArcadeKit, A = window.ArcadeGames;
if (!K || !A) return;
const { arcade, sfx, clamp, rnd } = K;
const PI = Math.PI, hypot = Math.hypot;
const pop = (x, p, big) => { x.save(); const k = p.t / 1.3; x.globalAlpha = Math.max(0, 1 - k * k); x.font = (big ? "900 26px" : "800 16px") + " sans-serif"; x.textAlign = "center"; x.lineWidth = 5; x.strokeStyle = "rgba(0,0,0,.65)"; x.strokeText(p.text, p.x, p.y - k * 30); x.fillStyle = p.col; x.fillText(p.text, p.x, p.y - k * 30); x.restore(); };
const fmtT = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

/* ═══════════ BATALHA NAVAL — lógica ═══════════ */
/*NAVAL-BEGIN*/
const NV = 10, NSHIPS = [5, 4, 3, 3, 2], NNAMES = ["Porta-aviões", "Encouraçado", "Cruzador", "Submarino", "Destroier"];
const nvGrid = v => Array.from({ length: NV }, () => Array(NV).fill(v));
const nvCan = (occ, r, c, len, h) => { for (let k = 0; k < len; k++) { const rr = r + (h ? 0 : k), cc = c + (h ? k : 0); if (rr < 0 || cc < 0 || rr >= NV || cc >= NV || occ[rr][cc]) return false; } return true; };
const nvPlace = (occ, ships, r, c, len, h) => { const cells = []; for (let k = 0; k < len; k++) { const rr = r + (h ? 0 : k), cc = c + (h ? k : 0); occ[rr][cc] = ships.length + 1; cells.push([rr, cc]); } ships.push({ len, h, cells, hits: 0, sunk: false }); };
const nvRandom = () => { const occ = nvGrid(0), ships = []; for (const len of NSHIPS) { for (;;) { const h = Math.random() < .5, r = Math.floor(Math.random() * NV), c = Math.floor(Math.random() * NV); if (nvCan(occ, r, c, len, h)) { nvPlace(occ, ships, r, c, len, h); break; } } } return { occ, ships }; };
// atira em (r,c): retorna {hit, sunk: ship|null}. shots: 0 desconhecido, 1 água, 2 acerto, 3 acerto em navio afundado
const nvShoot = (B, shots, r, c) => {
  const id = B.occ[r][c]; if (!id) { shots[r][c] = 1; return { hit: false, sunk: null }; }
  const s = B.ships[id - 1]; shots[r][c] = 2; s.hits++; if (s.hits >= s.len) { s.sunk = true; s.cells.forEach(([a, b]) => { shots[a][b] = 3; }); return { hit: true, sunk: s }; } return { hit: true, sunk: null };
};
const nvDensity = (shots, rem) => {
  const d = nvGrid(0);
  for (const len of rem) for (const h of [true, false]) for (let r = 0; r < NV; r++) for (let c = 0; c < NV; c++) {
    let ok = true, hits = 0; for (let k = 0; k < len; k++) { const rr = r + (h ? 0 : k), cc = c + (h ? k : 0); if (rr >= NV || cc >= NV) { ok = false; break; } const v = shots[rr][cc]; if (v === 1 || v === 3) { ok = false; break; } if (v === 2) hits++; }
    if (!ok) continue; const w = hits ? 1 + hits * 40 : 1; for (let k = 0; k < len; k++) { const rr = r + (h ? 0 : k), cc = c + (h ? k : 0); if (shots[rr][cc] === 0) d[rr][cc] += w; }
  }
  return d;
};
const nvUnknown = shots => { const a = []; for (let r = 0; r < NV; r++) for (let c = 0; c < NV; c++) if (shots[r][c] === 0) a.push([r, c]); return a; };
const nvAI = (shots, rem, cf) => {
  const unk = nvUnknown(shots); if (Math.random() < cf.rnd) return unk[Math.floor(Math.random() * unk.length)];
  if (cf.mode === "density") { const d = nvDensity(shots, rem); let best = [], bv = -1; for (const [r, c] of unk) { if (d[r][c] > bv) { bv = d[r][c]; best = [[r, c]]; } else if (d[r][c] === bv) best.push([r, c]); } return best[Math.floor(Math.random() * best.length)]; }
  // caçar e mirar: se há acertos em navios não afundados, testa as casas vizinhas (prefere continuar a linha)
  const hits = []; for (let r = 0; r < NV; r++) for (let c = 0; c < NV; c++) if (shots[r][c] === 2) hits.push([r, c]);
  if (hits.length) {
    const cand = [], line = [];
    for (const [r, c] of hits) for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nr = r + dr, nc = c + dc; if (nr < 0 || nc < 0 || nr >= NV || nc >= NV || shots[nr][nc] !== 0) continue; cand.push([nr, nc]); const pr = r - dr, pc = c - dc; if (pr >= 0 && pc >= 0 && pr < NV && pc < NV && shots[pr][pc] === 2) line.push([nr, nc]); }
    const pool = line.length ? line : cand; if (pool.length) return pool[Math.floor(Math.random() * pool.length)];
  }
  return unk[Math.floor(Math.random() * unk.length)];
};
/*NAVAL-END*/

/* ═══════════ BATALHA NAVAL — jogo ═══════════ */
const naval = arcade({
  id: "naval", title: "Batalha Naval", W: 480, H: 640, def: "Normal",
  hud: [["TIROS", "0"], ["NAVIOS INIMIGOS", "5"], ["PONTOS", "0"]],
  diffs: { "Fácil": { rnd: .7, mode: "hunt" }, "Normal": { rnd: .15, mode: "hunt" }, "Difícil": { rnd: .1, mode: "density" } },
  instr: ["Primeiro posicione a sua frota de 5 navios (de 5, 4, 3, 3 e 2 casas) no seu mar de 10×10: toque numa casa para colocar o navio atual, use Girar para trocar entre horizontal e vertical, Desfazer para tirar o último ou Aleatório para sortear tudo. Quando terminar, toque em Pronto!",
    "Depois os dois lados atiram em turnos. Toque numa casa do mar inimigo para disparar: 💥 é acerto, ● é água. Afunde todos os 5 navios inimigos antes que o computador afunde os seus.",
    "Teclado: setas movem o cursor, Espaço/Enter colocam o navio ou atiram, R gira, Backspace desfaz, A sorteia a frota. A inteligência do computador muda com a dificuldade: no Fácil ele atira quase ao acaso; no Difícil ele calcula as casas mais prováveis."],
  create(api) {
    const x = api.ctx, W = 480, H = 640, D = api.D, EX = 60, EY = 62, EC = 36, MX = 30, MY = 470, MC = 16;
    let ph, A1, B, pS, aS, pi, horiz, cur, myShots, hits, pops, parts, enemyT, flashBad, tm, shake, endT, ripples, msgT, result;
    const sunkE = () => B ? B.ships.filter(s => s.sunk).length : 0, remE = () => B ? B.ships.filter(s => !s.sunk).length : 5;
    const pts = () => sunkE() * 120 + hits * 10;
    const hudAll = () => { api.hud(0, myShots); api.hud(1, remE()); api.hud(2, pts()); };
    const init = () => { ph = "place"; A1 = { occ: nvGrid(0), ships: [] }; B = null; pS = nvGrid(0); aS = nvGrid(0); pi = 0; horiz = true; cur = { r: 4, c: 4 }; myShots = 0; hits = 0; pops = []; parts = []; ripples = []; enemyT = 0; flashBad = 0; tm = 0; shake = 0; endT = 0; msgT = 0; result = null; hudAll(); };
    const say = (t, col, px, py) => pops.push({ x: px, y: py, t: 0, text: t, col });
    const boom = (px, py, n, cols) => { for (let i = 0; i < n; i++) { const a = rnd(0, 2 * PI), s = rnd(30, 150); parts.push({ x: px, y: py, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 20, l: rnd(.4, .9), c: cols[i % cols.length] }); } };
    const place = (r, c) => { if (pi >= 5) return; const len = NSHIPS[pi]; if (nvCan(A1.occ, r, c, len, horiz)) { nvPlace(A1.occ, A1.ships, r, c, len, horiz); pi++; sfx(420, .08, "triangle", .25); if (pi >= 5) api.msg("Frota posicionada! Toque em Pronto"); } else { flashBad = .35; sfx(130, .1, "sine", .2); } };
    const undo = () => { if (A1.ships.length) { const s = A1.ships.pop(); s.cells.forEach(([r, c]) => { A1.occ[r][c] = 0; }); pi--; } };
    const ready = () => { if (pi < 5) return; B = nvRandom(); ph = "play"; hudAll(); api.msg("Sua vez! Toque no mar inimigo"); sfx(660, .2, "triangle", .3); };
    const finish = win => { ph = "over"; endT = 0; const left = A1.ships.filter(s => !s.sunk).length; result = { win, score: win ? 500 + Math.max(0, 70 - myShots) * 8 + left * 40 + pts() : pts() }; sfx(win ? 880 : 90, .5, win ? "triangle" : "sawtooth", .3); };
    const fire = (r, c) => {
      if (ph !== "play") return;
      if (pS[r][c] !== 0) { api.msg("Você já atirou nessa casa. Escolha outra!"); sfx(130, .08, "sine", .15); return; } const res = nvShoot(B, pS, r, c); myShots++; const px = EX + c * EC + EC / 2, py = EY + r * EC + EC / 2;
      if (res.hit) { hits++; boom(px, py, 14, ["#fb923c", "#fde047", "#ef4444"]); sfx(110, .3, "sawtooth", .3, -60); shake = .15; if (res.sunk) { say("AFUNDOU!", "#fde047", px, py - 10); api.msg("Você afundou o " + NNAMES[B.ships.indexOf(res.sunk)] + "!"); } else { say("ACERTOU!", "#fb923c", px, py - 10); api.msg("Acertou! Agora o inimigo atira..."); } }
      else { ripples.push({ x: px, y: py, t: 0 }); sfx(520, .12, "sine", .2, -250); say("Água", "#bae6fd", px, py - 10); api.msg("Água! Agora o inimigo atira..."); }
      hudAll(); if (B.ships.every(s => s.sunk)) { finish(true); return; } ph = "enemy"; enemyT = .9;
    };
    const enemyTurn = () => {
      const rem = A1.ships.filter(s => !s.sunk).map(s => s.len), m = nvAI(aS, rem, D), res = nvShoot(A1, aS, m[0], m[1]), px = MX + m[1] * MC + MC / 2, py = MY + m[0] * MC + MC / 2;
      if (res.hit) { boom(px, py, 8, ["#fb923c", "#ef4444"]); sfx(100, .25, "sawtooth", .25, -50); api.msg(res.sunk ? "O inimigo afundou o seu " + NNAMES[A1.ships.indexOf(res.sunk)] + "!" : "O inimigo acertou um navio seu!"); } else { ripples.push({ x: px, y: py, t: 0, small: true }); api.msg("O inimigo errou. Sua vez!"); }
      if (A1.ships.every(s => s.sunk)) { finish(false); return; } ph = "play";
    };
    const cellAt = (px, py, ox, oy, cs) => { const c = Math.floor((px - ox) / cs), r = Math.floor((py - oy) / cs); return r >= 0 && c >= 0 && r < NV && c < NV ? { r, c } : null; };
    const BTN = [["Girar ⟳", 30], ["Aleatório", 140], ["Desfazer", 250], ["Pronto!", 360]], BY = 500;
    init();
    return {
      start() { init(); api.msg("Posicione sua frota: toque no seu mar"); },
      idle() { init(); },
      dbg: () => ({ ph, A1, B, pS, aS, pi, myShots }),
      ptr(type, px, py) {
        if (ph === "place") {
          const g = cellAt(px, py, 60, 70, 36); if (g) cur = g;
          if (type === "down") { if (py >= BY && py <= BY + 44) { const i = BTN.findIndex(b => px >= b[1] && px <= b[1] + 100); if (i === 0) horiz = !horiz; else if (i === 1) { A1 = nvRandom(); pi = 5; api.msg("Frota sorteada! Toque em Pronto"); } else if (i === 2) undo(); else if (i === 3) ready(); } else if (g) place(g.r, g.c); }
        } else if (ph === "play") { const g = cellAt(px, py, EX, EY, EC); if (g) { cur = g; if (type === "down") fire(g.r, g.c); } }
      },
      key(e, down) {
        if (!down) return false; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
        if (k === "ArrowLeft") cur.c = Math.max(0, cur.c - 1); else if (k === "ArrowRight") cur.c = Math.min(NV - 1, cur.c + 1); else if (k === "ArrowUp") cur.r = Math.max(0, cur.r - 1); else if (k === "ArrowDown") cur.r = Math.min(NV - 1, cur.r + 1);
        else if (k === " " || k === "Enter") { if (ph === "place") { if (pi >= 5) ready(); else place(cur.r, cur.c); } else if (ph === "play") fire(cur.r, cur.c); }
        else if (k === "r" && ph === "place") horiz = !horiz; else if ((k === "Backspace" || k === "u") && ph === "place") undo(); else if (k === "a" && ph === "place") { A1 = nvRandom(); pi = 5; }
        else return false; return true;
      },
      update(dt) {
        tm += dt; shake = Math.max(0, shake - dt); flashBad = Math.max(0, flashBad - dt); pops.forEach(p => { p.t += dt; }); pops = pops.filter(p => p.t < 1.3);
        parts.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 200 * dt; q.l -= dt; }); parts = parts.filter(q => q.l > 0); ripples.forEach(r => { r.t += dt; }); ripples = ripples.filter(r => r.t < .8);
        if (ph === "enemy") { enemyT -= dt; if (enemyT <= 0) enemyTurn(); }
        if (ph === "over") { endT += dt; if (endT > 1.6) api.finish(result.score, result.win ? "win" : "loss", { title: result.win ? "VITÓRIA NAVAL!" : "SUA FROTA AFUNDOU", lines: ["Tiros disparados: " + myShots + "  •  Navios inimigos afundados: " + sunkE() + " de 5", "Seus navios restantes: " + A1.ships.filter(s => !s.sunk).length + " de 5"] }); }
      },
      draw() {
        const sx = shake > 0 ? rnd(-3, 3) : 0, sy = shake > 0 ? rnd(-3, 3) : 0; x.save(); x.translate(sx, sy);
        let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#06283d"); g.addColorStop(1, "#021526"); x.fillStyle = g; x.fillRect(-5, -5, W + 10, H + 10);
        const grid = (ox, oy, cs, shots, board, own, labels) => {
          for (let r = 0; r < NV; r++) for (let c = 0; c < NV; c++) { x.fillStyle = (r + c) % 2 ? "#0b4a6f" : "#0a4263"; x.fillRect(ox + c * cs, oy + r * cs, cs, cs); }
          if (own) for (const s of board.ships) { const [r0, c0] = s.cells[0], w = s.h ? s.len : 1, h = s.h ? 1 : s.len; x.fillStyle = s.sunk ? "#7f1d1d" : "#94a3b8"; x.strokeStyle = s.sunk ? "#ef4444" : "#e2e8f0"; x.lineWidth = Math.max(1.5, cs / 12); x.beginPath(); x.roundRect(ox + c0 * cs + cs * .1, oy + r0 * cs + cs * .1, w * cs - cs * .2, h * cs - cs * .2, cs * .3); x.fill(); x.stroke(); }
          else for (const s of board.ships) if (s.sunk) { const [r0, c0] = s.cells[0], w = s.h ? s.len : 1, h = s.h ? 1 : s.len; x.fillStyle = "rgba(127,29,29,.8)"; x.strokeStyle = "#ef4444"; x.lineWidth = 2; x.beginPath(); x.roundRect(ox + c0 * cs + cs * .1, oy + r0 * cs + cs * .1, w * cs - cs * .2, h * cs - cs * .2, cs * .3); x.fill(); x.stroke(); }
          for (let r = 0; r < NV; r++) for (let c = 0; c < NV; c++) { const v = shots[r][c], cx = ox + c * cs + cs / 2, cy = oy + r * cs + cs / 2; if (v === 1) { x.fillStyle = "rgba(255,255,255,.85)"; x.beginPath(); x.arc(cx, cy, cs * .13, 0, 7); x.fill(); } else if (v >= 2) { x.fillStyle = "#f97316"; x.shadowColor = "#fb923c"; x.shadowBlur = cs * .4; x.beginPath(); x.arc(cx, cy, cs * .28, 0, 7); x.fill(); x.shadowBlur = 0; x.fillStyle = "#fde047"; x.beginPath(); x.arc(cx, cy, cs * .13, 0, 7); x.fill(); } }
          x.strokeStyle = "rgba(255,255,255,.18)"; x.lineWidth = 1; for (let i = 0; i <= NV; i++) { x.beginPath(); x.moveTo(ox + i * cs, oy); x.lineTo(ox + i * cs, oy + NV * cs); x.moveTo(ox, oy + i * cs); x.lineTo(ox + NV * cs, oy + i * cs); x.stroke(); }
          if (labels) { x.fillStyle = "#7dd3fc"; x.font = "700 12px sans-serif"; x.textAlign = "center"; for (let i = 0; i < NV; i++) { x.fillText("ABCDEFGHIJ"[i], ox + i * cs + cs / 2, oy - 5); x.fillText(String(i + 1), ox - 11, oy + i * cs + cs / 2 + 4); } x.textAlign = "left"; }
        };
        x.fillStyle = "#e2e8f0"; x.font = "800 17px sans-serif"; x.textAlign = "center";
        if (ph === "place") {
          x.fillText(pi < 5 ? "Posicione: " + NNAMES[pi] + " (" + NSHIPS[pi] + " casas)" : "Frota pronta! Toque em Pronto", W / 2, 38);
          grid(60, 70, 36, aS, A1, true, true);
          if (pi < 5 && ph === "place") { const len = NSHIPS[pi], ok = nvCan(A1.occ, cur.r, cur.c, len, horiz); x.fillStyle = ok ? "rgba(74,222,128,.45)" : "rgba(239,68,68,.5)"; x.strokeStyle = ok ? "#4ade80" : "#ef4444"; x.lineWidth = 2; for (let k = 0; k < len; k++) { const rr = cur.r + (horiz ? 0 : k), cc = cur.c + (horiz ? k : 0); if (rr < NV && cc < NV) { x.fillRect(60 + cc * 36 + 2, 70 + rr * 36 + 2, 32, 32); x.strokeRect(60 + cc * 36 + 2, 70 + rr * 36 + 2, 32, 32); } } }
          BTN.forEach(([t, bx], i) => { const dis = (i === 3 && pi < 5), flash = (i === 0 && flashBad > 0); x.fillStyle = dis ? "#1e293b" : i === 3 ? "#16a34a" : "#1e3a5f"; x.strokeStyle = dis ? "#334155" : "#38bdf8"; x.lineWidth = 2; x.beginPath(); x.roundRect(bx, BY, 100, 44, 12); x.fill(); x.stroke(); x.fillStyle = dis ? "#64748b" : "#fff"; x.font = "800 15px sans-serif"; x.textAlign = "center"; x.fillText(t, bx + 50, BY + 28); });
          x.fillStyle = "#7dd3fc"; x.font = "600 13px sans-serif"; x.fillText((horiz ? "Horizontal" : "Vertical") + "  •  frota: " + NSHIPS.map((l, i) => i < pi ? "✔" + l : l).join(" · "), W / 2, 575);
        } else {
          x.fillText(ph === "play" ? "Sua vez! Toque no mar inimigo" : ph === "enemy" ? "O inimigo está atirando..." : "", W / 2, 38);
          grid(EX, EY, EC, pS, B, false, true);
          if (ph === "play" && pS[cur.r][cur.c] === 0) { x.strokeStyle = "#fde047"; x.lineWidth = 2; x.strokeRect(EX + cur.c * EC + 1, EY + cur.r * EC + 1, EC - 2, EC - 2); }
          x.fillStyle = "#7dd3fc"; x.font = "700 12px sans-serif"; x.textAlign = "left"; x.fillText("SEU MAR", MX, MY - 6); grid(MX, MY, MC, aS, A1, true, false);
          const list = (lx, title, ships, mine) => { x.fillStyle = "#7dd3fc"; x.font = "700 12px sans-serif"; x.textAlign = "left"; x.fillText(title, lx, MY - 6); ships.forEach((s, i) => { const y = MY + 8 + i * 30; x.fillStyle = s.sunk ? "#f87171" : "#cbd5e1"; x.font = (s.sunk ? "700 " : "600 ") + "12px sans-serif"; x.fillText(NNAMES[i], lx, y + 4); for (let k = 0; k < s.len; k++) { x.fillStyle = s.sunk ? "#ef4444" : (mine && k < s.hits) ? "#fb923c" : "#334155"; x.fillRect(lx + k * 12, y + 10, 10, 8); } if (s.sunk) { x.strokeStyle = "#f87171"; x.lineWidth = 2; x.beginPath(); x.moveTo(lx, y); x.lineTo(lx + 82, y); x.stroke(); } }); };
          list(215, "FROTA INIMIGA", B.ships, false); list(350, "SUA FROTA", A1.ships, true);
        }
        ripples.forEach(r => { const k = r.t / .8, rad = (r.small ? 8 : 18) * (.3 + k * 1.3); x.strokeStyle = `rgba(186,230,253,${1 - k})`; x.lineWidth = 2; x.beginPath(); x.arc(r.x, r.y, rad, 0, 7); x.stroke(); });
        parts.forEach(q => { x.globalAlpha = Math.max(0, q.l / .6); x.fillStyle = q.c; x.fillRect(q.x, q.y, 4, 4); }); x.globalAlpha = 1;
        pops.forEach(p => pop(x, p, false)); x.restore();
      }
    };
  }
});

/* ═══════════ PACIÊNCIA — lógica (regras do Klondike) ═══════════ */
/*SOL-BEGIN*/
const SSUITS = ["♠", "♥", "♣", "♦"], SRED = [false, true, false, true], SRANK = ["", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const sNew = (draw, maxPass) => {
  const deck = []; for (let s = 0; s < 4; s++) for (let r = 1; r <= 13; r++) deck.push({ r, s, up: false });
  for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  const tab = Array.from({ length: 7 }, () => []);
  for (let c = 0; c < 7; c++) for (let j = 0; j <= c; j++) { const k = deck.pop(); k.up = j === c; tab[c].push(k); }
  return { tab, found: [[], [], [], []], stock: deck, waste: [], draw, passes: 0, maxPass, score: 0, moves: 0 };
};
const sCanTab = (c, top) => !top ? c.r === 13 : (top.up && SRED[top.s] !== SRED[c.s] && top.r === c.r + 1);
const sCanFound = (S, c) => S.found[c.s].length === c.r - 1;
const sWon = S => S.found.every(f => f.length === 13);
const sDraw = S => {
  if (S.stock.length) { const n = Math.min(S.draw, S.stock.length); for (let i = 0; i < n; i++) { const c = S.stock.pop(); c.up = true; S.waste.push(c); } S.moves++; return true; }
  if (S.waste.length) { S.stock = S.waste.reverse(); S.stock.forEach(c => { c.up = false; }); S.waste = []; S.passes++; if (S.passes > 3) S.score = Math.max(0, S.score - (S.draw === 1 ? 100 : 20)); S.moves++; return true; }
  return false;
};
// from: {t:"w"} | {t:"t",c,i} | {t:"f",f};  to: {t:"t",c} | {t:"f",f}
const sCards = (S, from) => from.t === "w" ? (S.waste.length ? [S.waste[S.waste.length - 1]] : []) : from.t === "f" ? (S.found[from.f].length ? [S.found[from.f][S.found[from.f].length - 1]] : []) : (S.tab[from.c][from.i] && S.tab[from.c][from.i].up ? S.tab[from.c].slice(from.i) : []);
const sMove = (S, from, to) => {
  const cards = sCards(S, from); if (!cards.length) return false; const c0 = cards[0];
  if (to.t === "f") { if (cards.length !== 1 || to.f !== c0.s || !sCanFound(S, c0)) return false; }
  else { if (from.t === "t" && from.c === to.c) return false; const top = S.tab[to.c][S.tab[to.c].length - 1]; if (!sCanTab(c0, top)) return false; }
  if (from.t === "w") S.waste.pop(); else if (from.t === "f") S.found[from.f].pop(); else S.tab[from.c].splice(from.i, cards.length);
  if (to.t === "f") S.found[to.f].push(c0); else S.tab[to.c].push(...cards);
  if (from.t === "t") { const t = S.tab[from.c], last = t[t.length - 1]; if (last && !last.up) { last.up = true; S.score += 5; } }
  S.score += to.t === "f" ? 10 : from.t === "w" ? 5 : from.t === "f" ? -15 : 0; S.score = Math.max(0, S.score); S.moves++; return true;
};
const sLegal = S => {
  const out = [], tryM = (from, to) => { const cards = sCards(S, from); if (!cards.length) return; const c0 = cards[0]; if (to.t === "f") { if (from.t === "f") return; if (cards.length === 1 && to.f === c0.s && sCanFound(S, c0)) out.push({ from, to }); } else { if (from.t === "t" && from.c === to.c) return; const top = S.tab[to.c][S.tab[to.c].length - 1]; if (sCanTab(c0, top) && !(c0.r === 13 && !top && from.t === "t" && from.i === 0)) out.push({ from, to }); } };
  const srcs = []; if (S.waste.length) srcs.push({ t: "w" }); for (let f = 0; f < 4; f++) if (S.found[f].length) srcs.push({ t: "f", f }); for (let c = 0; c < 7; c++) S.tab[c].forEach((k, i) => { if (k.up) srcs.push({ t: "t", c, i }); });
  for (const from of srcs) { for (let f = 0; f < 4; f++) tryM(from, { t: "f", f }); for (let c = 0; c < 7; c++) tryM(from, { t: "t", c }); }
  return out;
};
const sAutoOK = S => !S.stock.length && !S.waste.length && S.tab.every(col => col.every(k => k.up));
/*SOL-END*/

/* ═══════════ PACIÊNCIA (KLONDIKE) — jogo ═══════════ */
const SG = { CW: 56, CH: 78, GX: 10.5, X0: 12, TOP: 20, TAB: 124 };
const scx = i => SG.X0 + i * (SG.CW + SG.GX);
const solitaire = arcade({
  id: "solitaire", title: "Paciência", W: 480, H: 640, def: "Normal",
  hud: [["MOVIMENTOS", "0"], ["TEMPO", "0:00"], ["PONTOS", "0"]],
  diffs: { "Fácil": { draw: 1, pass: 1e9 }, "Normal": { draw: 3, pass: 1e9 }, "Difícil": { draw: 3, pass: 1e9 } },
  instr: ["Paciência Klondike: leve todas as cartas para as 4 pilhas de cima (uma por naipe), de A até K. Nas 7 colunas de baixo, monte sequências decrescentes alternando cor (vermelho/preto); só um Rei pode ocupar uma coluna vazia. Cartas viradas para baixo são reveladas quando ficam livres.",
    "Toque no monte (canto superior esquerdo) para comprar cartas. Fácil: compra 1 carta por vez; Normal e Difícil: compra 3. Embaralhar o monte de novo é ilimitado: os 3 primeiros são grátis, do 4º em diante tira ponto.",
    "Toque numa carta para movê-la automaticamente (primeiro tenta a pilha de cima, depois uma coluna) ou arraste e solte onde quiser, inclusive várias cartas de uma vez. Desfazer custa 10 pontos. Travou? Toque em Dica (ou tecla H) que o jogo destaca um movimento possível. Quando todas as cartas estiverem viradas para cima o jogo termina sozinho. Teclado: Espaço ou D compra, Enter move a carta do descarte, U desfaz, H dica."],
  create(api) {
    const x = api.ctx, W = 480, H = 640, D = api.D, CW = SG.CW, CH = SG.CH;
    let S, hist, drag, tm, over, autoRun, autoT, pops, endT, result, shk, hint, fly;
    const ser = () => JSON.stringify(S);
    const hudAll = () => { api.hud(0, S.moves); api.hud(2, S.score); };
    const init = () => { S = sNew(D.draw, D.pass); hist = []; drag = null; tm = 0; over = false; autoRun = false; autoT = 0; pops = []; endT = 0; result = null; shk = 0; hint = null; fly = []; hudAll(); };
    const tabYs = c => { const col = S.tab[c], n = col.length, offs = []; let total = 0; for (let i = 0; i < n - 1; i++) { const o = col[i].up ? 26 : 14; offs.push(o); total += o; } const avail = 596 - SG.TAB - CH, k = total > avail ? avail / total : 1, ys = []; let y = SG.TAB; for (let i = 0; i < n; i++) { ys.push(y); if (i < n - 1) y += offs[i] * k; } return ys; };
    const wasteN = () => Math.min(S.draw === 3 ? 3 : 1, S.waste.length), wasteX = () => scx(1) + (wasteN() - 1) * 14;
    const say = (t, col, px, py) => pops.push({ x: px, y: py, t: 0, text: t, col });
    const win = () => { over = true; endT = 0; const sec = Math.floor(tm), bonus = 500 + Math.max(0, 600 - sec); result = { score: S.score + bonus, sec, bonus }; sfx(880, .5, "triangle", .3); say("VITÓRIA!", "#fde047", 240, 340); };
    const after = () => { hudAll(); if (sWon(S)) { win(); return; } if (sAutoOK(S) && !autoRun) { autoRun = true; autoT = .35; api.msg("Todas as cartas viradas: terminando sozinho..."); } };
    const commit = fn => { const snap = ser(); if (fn()) { hist.push(snap); if (hist.length > 300) hist.shift(); after(); return true; } return false; };
    const doDraw = () => {
      const wasStock = S.stock.length, wasWaste = S.waste.slice();
      if (!commit(() => sDraw(S))) { say("Monte vazio", "#fb923c", scx(1) + 30, 120); sfx(130, .1, "sine", .2); return; }
      sfx(420, .05, "triangle", .2);
      if (wasStock) { // cartas voando do monte para o descarte, virando no caminho
        const drawn = S.waste.slice(wasWaste.length), n = wasteN();
        drawn.forEach((c, i) => {
          const slot = n - drawn.length + i;
          fly.push({ c, x0: scx(0), y0: SG.TOP, x1: scx(1) + Math.max(0, slot) * 14, y1: SG.TOP, t: -i * .09, hideWaste: true });
        });
      } else if (wasWaste.length) { // embaralhando: descarte volta voando para o monte
        wasWaste.slice(-6).forEach((c, i) => fly.push({ c: { ...c, up: false }, x0: wasteX(), y0: SG.TOP, x1: scx(0), y1: SG.TOP, t: -i * .05, hideWaste: false }));
        say("Embaralhando...", "#fde047", scx(1) + 30, 120);
      }
    };
    const autoMove = from => {
      const cards = sCards(S, from); if (!cards.length) return false; const c0 = cards[0];
      if (cards.length === 1 && commit(() => sMove(S, from, { t: "f", f: c0.s }))) { sfx(780, .08, "triangle", .25); return true; }
      for (let c = 0; c < 7; c++) { const top = S.tab[c][S.tab[c].length - 1]; if (top && !(from.t === "t" && from.c === c) && commit(() => sMove(S, from, { t: "t", c }))) { sfx(520, .06, "triangle", .2); return true; } }
      if (c0.r === 13 && !(from.t === "t" && from.i === 0)) { const c = S.tab.findIndex(col => !col.length); if (c >= 0 && commit(() => sMove(S, from, { t: "t", c }))) { sfx(520, .06, "triangle", .2); return true; } }
      sfx(130, .08, "sine", .15); shk = .12; return false;
    };
    const hit = (px, py) => {
      if (px >= scx(0) && px <= scx(0) + CW && py >= SG.TOP && py <= SG.TOP + CH) return { k: "stock" };
      if (S.waste.length) { const wx = wasteX(); if (px >= wx && px <= wx + CW && py >= SG.TOP && py <= SG.TOP + CH) return { k: "card", from: { t: "w" }, cx: wx, cy: SG.TOP }; }
      for (let f = 0; f < 4; f++) if (S.found[f].length && px >= scx(3 + f) && px <= scx(3 + f) + CW && py >= SG.TOP && py <= SG.TOP + CH) return { k: "card", from: { t: "f", f }, cx: scx(3 + f), cy: SG.TOP };
      for (let c = 0; c < 7; c++) { const ys = tabYs(c), n = ys.length; for (let i = n - 1; i >= 0; i--) { const h = i === n - 1 ? CH : ys[i + 1] - ys[i]; if (px >= scx(c) && px <= scx(c) + CW && py >= ys[i] && py <= ys[i] + h) return S.tab[c][i].up ? { k: "card", from: { t: "t", c, i }, cx: scx(c), cy: ys[i] } : null; } }
      return null;
    };
    const cardName = c => SRANK[c.r] + SSUITS[c.s];
    const showHint = () => {
      if (over || autoRun) return;
      const L = sLegal(S);
      const reveals = m => m.from.t === "t" && m.from.i > 0 && !S.tab[m.from.c][m.from.i - 1].up;
      const pick = L.find(reveals) || L.find(m => m.to.t === "f") || L.find(m => m.from.t === "w") || L[0];
      if (pick) {
        hint = { from: pick.from, to: pick.to, t: 2.2 };
        const c0 = sCards(S, pick.from)[0];
        api.msg("Dica: " + cardName(c0) + (pick.to.t === "f" ? " para a pilha de cima" : " para a coluna " + (pick.to.c + 1)) + (reveals(pick) ? " (revela carta virada)" : ""));
        sfx(660, .08, "triangle", .2); return;
      }
      if (S.stock.length || S.waste.length) { hint = { from: { t: "stock" }, to: null, t: 2.2 }; api.msg(S.stock.length ? "Dica: compre cartas no monte" : "Dica: embaralhe o monte de novo"); sfx(660, .08, "triangle", .2); return; }
      hint = null; api.msg("Sem movimentos possíveis: desfaça ou desista"); sfx(130, .1, "sine", .2);
    };
    const undo = () => { if (!hist.length || over || autoRun) return; S = JSON.parse(hist.pop()); S.score = Math.max(0, S.score - 10); hudAll(); sfx(300, .08, "triangle", .2); };
    init();
    return {
      start() { init(); api.msg(""); },
      idle() { init(); },
      dbg: () => ({ S, hist: hist.length, over, autoRun, hint, showHint, fly: fly.length, doDraw, load(st) { S = st; hist = []; drag = null; over = false; autoRun = false; hint = null; hudAll(); }, pos: { tab: (c, i) => ({ x: scx(c) + CW / 2, y: tabYs(c)[i] + CH / 2 }), waste: () => ({ x: wasteX() + CW / 2, y: SG.TOP + CH / 2 }), stock: () => ({ x: scx(0) + CW / 2, y: SG.TOP + CH / 2 }), found: f => ({ x: scx(3 + f) + CW / 2, y: SG.TOP + CH / 2 }) } }),
      ptr(type, px, py) {
        if (over || autoRun) return;
        if (type === "down") {
          if (py >= 602 && py <= 636) { if (px >= 12 && px <= 122) { undo(); return; } if (px >= 185 && px <= 295) { showHint(); return; } if (px >= 358 && px <= 468) { api.finish(S.score, "loss", { title: "VOCÊ DESISTIU", lines: ["Cartas nas pilhas de cima: " + S.found.reduce((a, f) => a + f.length, 0) + " de 52", "Movimentos: " + S.moves + "  •  Tempo: " + fmtT(tm)] }); return; } }
          const h = hit(px, py); if (!h) return; if (h.k === "stock") { doDraw(); return; }
          drag = { from: h.from, cards: sCards(S, h.from), x: px, y: py, ox: px - h.cx, oy: py - h.cy, sx: px, sy: py, moved: false };
        } else if (type === "move" && drag) { drag.x = px; drag.y = py; if (hypot(px - drag.sx, py - drag.sy) > 8) drag.moved = true; }
        else if (type === "up" && drag) {
          const d = drag; drag = null;
          if (!d.moved) { autoMove(d.from); return; }
          const ccx = d.x - d.ox + CW / 2, ccy = d.y - d.oy + CH / 2;
          if (ccy < SG.TOP + CH + 30 && ccx > scx(3) - 14 && d.cards.length === 1) { if (!commit(() => sMove(S, d.from, { t: "f", f: d.cards[0].s }))) { shk = .12; sfx(130, .08, "sine", .15); } else sfx(780, .08, "triangle", .25); return; }
          if (ccy > SG.TAB - 24) { const c = clamp(Math.floor((ccx - SG.X0 + SG.GX / 2) / (CW + SG.GX)), 0, 6); if (commit(() => sMove(S, d.from, { t: "t", c }))) { sfx(520, .06, "triangle", .2); return; } }
          shk = .12; sfx(130, .08, "sine", .15);
        }
      },
      key(e, down) {
        if (!down) return false; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
        if (over || autoRun) return k === " " || k === "d" || k === "Enter" || k === "u";
        if (k === " " || k === "d") { doDraw(); return true; } if (k === "Enter") { autoMove({ t: "w" }); return true; } if (k === "u" || k === "Backspace") { undo(); return true; } if (k === "h") { showHint(); return true; } return false;
      },
      update(dt) {
        pops.forEach(p => { p.t += dt; }); pops = pops.filter(p => p.t < 1.3); shk = Math.max(0, shk - dt); if (hint) { hint.t -= dt; if (hint.t <= 0) hint = null; } fly.forEach(f => { f.t += dt / .32; }); fly = fly.filter(f => f.t < 1);
        if (!over) { tm += dt; api.hud(1, fmtT(tm)); }
        if (autoRun && !over) { autoT -= dt; if (autoT <= 0) { const L = sLegal(S).filter(m => m.to.t === "f"); if (L.length) { sMove(S, L[0].from, L[0].to); sfx(700 + S.found.flat().length * 6, .05, "triangle", .2); autoT = .07; hudAll(); if (sWon(S)) { autoRun = false; win(); } } else autoRun = false; } }
        if (over) { endT += dt; if (endT > 1.6) api.finish(result.score, "win", { title: "PACIÊNCIA CONCLUÍDA!", lines: ["Tempo: " + fmtT(result.sec) + "  •  Movimentos: " + S.moves, "Pontos do jogo " + S.score + " + bônus " + result.bonus] }); }
      },
      draw() {
        let g = x.createRadialGradient(240, 320, 60, 240, 320, 420); g.addColorStop(0, "#15803d"); g.addColorStop(1, "#064e3b"); x.fillStyle = g; x.fillRect(0, 0, W, H);
        const card = (c, cx, cy, hl) => {
          x.save(); x.shadowColor = "rgba(0,0,0,.35)"; x.shadowBlur = 5; x.shadowOffsetY = 2; x.beginPath(); x.roundRect(cx, cy, CW, CH, 6); x.fillStyle = c.up ? "#f8fafc" : "#1e3a8a"; x.fill(); x.shadowBlur = 0; x.shadowOffsetY = 0; x.lineWidth = hl ? 3 : 1.5; x.strokeStyle = hl ? "#fde047" : c.up ? "#94a3b8" : "#93c5fd"; x.stroke();
          if (c.up) { const col = SRED[c.s] ? "#dc2626" : "#0f172a"; x.fillStyle = col; x.font = "800 15px sans-serif"; x.textAlign = "left"; x.fillText(SRANK[c.r], cx + 5, cy + 16); x.font = "700 14px sans-serif"; x.fillText(SSUITS[c.s], cx + 5, cy + 31); x.font = "700 30px sans-serif"; x.textAlign = "center"; x.fillText(SSUITS[c.s], cx + CW / 2, cy + CH / 2 + 18); }
          else { x.strokeStyle = "rgba(147,197,253,.55)"; x.lineWidth = 1; for (let i = 6; i < CW - 4; i += 8) { x.beginPath(); x.moveTo(cx + i, cy + 6); x.lineTo(cx + i, cy + CH - 6); x.stroke(); } }
          x.restore();
        };
        const slot = (cx, cy, label) => { x.strokeStyle = "rgba(255,255,255,.3)"; x.lineWidth = 2; x.setLineDash([5, 4]); x.beginPath(); x.roundRect(cx, cy, CW, CH, 6); x.stroke(); x.setLineDash([]); if (label) { x.fillStyle = "rgba(255,255,255,.35)"; x.font = "700 26px sans-serif"; x.textAlign = "center"; x.fillText(label, cx + CW / 2, cy + CH / 2 + 9); } };
        const sx = shk > 0 ? rnd(-2, 2) : 0; x.save(); x.translate(sx, 0);
        // monte, descarte e fundações
        if (S.stock.length) card({ up: false }, scx(0), SG.TOP, false); else slot(scx(0), SG.TOP, S.waste.length ? "↻" : "✕");
        const dragW = drag && drag.from.t === "w", n = wasteN(), flying = fly.filter(f => f.hideWaste && f.t < 1).length;
        for (let i = 0; i < n; i++) { const idx = S.waste.length - n + i; if (dragW && idx === S.waste.length - 1) continue; if (idx >= S.waste.length - flying) continue; card(S.waste[idx], scx(1) + i * 14, SG.TOP, false); }
        for (let f = 0; f < 4; f++) { const fp = S.found[f], dragF = drag && drag.from.t === "f" && drag.from.f === f; if (!fp.length) slot(scx(3 + f), SG.TOP, SSUITS[f]); else { const top = dragF && fp.length > 1 ? fp[fp.length - 2] : (dragF ? null : fp[fp.length - 1]); if (top) card(top, scx(3 + f), SG.TOP, false); else slot(scx(3 + f), SG.TOP, SSUITS[f]); } }
        for (let c = 0; c < 7; c++) {
          const col = S.tab[c], ys = tabYs(c); if (!col.length) slot(scx(c), SG.TAB, "");
          col.forEach((k, i) => { if (drag && drag.from.t === "t" && drag.from.c === c && i >= drag.from.i) return; card(k, scx(c), ys[i], false); });
        }
        if (drag && drag.moved) drag.cards.forEach((k, i) => card(k, drag.x - drag.ox, drag.y - drag.oy + i * 26, true));
        fly.forEach(f => { if (f.t < 0) return; const k = Math.min(1, f.t), e = 1 - Math.pow(1 - k, 3);
          const fx = f.x0 + (f.x1 - f.x0) * e, fy = Math.max(4, f.y0 + (f.y1 - f.y0) * e - Math.sin(k * Math.PI) * 12);
          const flip = Math.abs(Math.cos(k * Math.PI));
          x.save(); x.translate(fx + CW / 2, fy); x.scale(Math.max(.12, flip), 1); x.translate(-CW / 2, 0);
          card(k < .5 && f.hideWaste ? { ...f.c, up: false } : f.c, 0, 0, true); x.restore(); });
        if (hint) {
          const posOf = m => !m ? null : m.t === "stock" ? [scx(0), SG.TOP] : m.t === "w" ? [wasteX(), SG.TOP] : m.t === "f" ? [scx(3 + m.f), SG.TOP] : [scx(m.c), tabYs(m.c)[S.tab[m.c].length ? (m.i !== undefined ? m.i : S.tab[m.c].length - 1) : 0] || SG.TAB];
          const pulse = .55 + .45 * Math.sin(tm * 9);
          [posOf(hint.from), posOf(hint.to)].forEach((q, i) => { if (!q) return; x.save(); x.globalAlpha = pulse; x.strokeStyle = i ? "#4ade80" : "#fde047"; x.lineWidth = 4; x.shadowColor = x.strokeStyle; x.shadowBlur = 14; x.beginPath(); x.roundRect(q[0] - 3, q[1] - 3, CW + 6, CH + 6, 9); x.stroke(); x.restore(); });
        }
        x.fillStyle = "#d1fae5"; x.font = "700 12px sans-serif"; x.textAlign = "center";
        x.fillText("Compra " + S.draw, scx(2) + CW / 2, SG.TOP + 30);
        x.fillText(S.passes < 3 ? "↻ " + (3 - S.passes) + " grátis" : "↻ −" + (S.draw === 1 ? 100 : 20) + " pts", scx(2) + CW / 2, SG.TOP + 50);
        // botões e rodapé
        const btn = (bx, t, col) => { x.fillStyle = "rgba(2,6,23,.55)"; x.strokeStyle = col; x.lineWidth = 2; x.beginPath(); x.roundRect(bx, 604, 110, 30, 10); x.fill(); x.stroke(); x.fillStyle = "#e2e8f0"; x.font = "700 14px sans-serif"; x.textAlign = "center"; x.fillText(t, bx + 55, 624); };
        btn(12, "↶ Desfazer", "#38bdf8"); btn(185, "💡 Dica", "#fde047"); btn(358, "Desistir", "#fb7185");
        pops.forEach(p => pop(x, p, true)); x.restore();
      }
    };
  }
});

/* ═══════════ integração com o portal ═══════════ */
const NEW = [
  { id: "naval", name: "Batalha Naval", desc: "Posicione a frota e afunde os navios inimigos.", icon: "⚓", color: "#38bdf8", tint: "#38bdf820", cat: "Estratégia" },
  { id: "solitaire", name: "Paciência", desc: "O clássico Klondike de cartas.", icon: "🃏", color: "#22c55e", tint: "#22c55e20", cat: "Estratégia" }
];
NEW.forEach(g => { if (!A.catalog.some(q => q.id === g.id)) A.catalog.push(g); });
const mine = { naval, solitaire }, L1 = A.launch;
A.launch = (id, root, end) => mine[id] ? (A.stop(), mine[id](root, end)) : L1(id, root, end);
})();
