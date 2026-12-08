/* Arcade Local — Lote 5 (Reflexo): Toupeira, Simon Says, Teste de Reação, Pesca.
   Usa o framework de games2.js (window.ArcadeKit): tela inicial, Pausar/Continuar, Reiniciar, resultado e recorde. */
(() => {
const K = window.ArcadeKit, A = window.ArcadeGames;
if (!K || !A) return;
const { arcade, sfx, clamp, rnd, rr } = K;
const PI = Math.PI, hypot = Math.hypot;
const pop = (x, p, big) => { x.save(); const k = p.t / 1.1; x.globalAlpha = Math.max(0, 1 - k * k); x.font = (big ? "900 28px" : "800 17px") + " sans-serif"; x.textAlign = "center"; x.lineWidth = 5; x.strokeStyle = "rgba(0,0,0,.65)"; x.strokeText(p.text, p.x, p.y - k * 36); x.fillStyle = p.col; x.fillText(p.text, p.x, p.y - k * 36); x.restore(); };

/* ═══════════ 1) TOUPEIRA ═══════════ */
const moles = arcade({
  id: "moles", title: "Toupeira", W: 480, H: 640, def: "Normal",
  hud: [["TEMPO", "60"], ["ACERTOS", "0"], ["PONTOS", "0"]],
  diffs: { "Fácil": { dur: 1.3, gap: .95, bomb: 0, gold: .06, goal: 600 }, "Normal": { dur: 1, gap: .75, bomb: .12, gold: .06, goal: 900 }, "Difícil": { dur: .78, gap: .58, bomb: .2, gold: .05, goal: 1200 } },
  instr: ["Em 60 segundos, acerte o máximo de toupeiras antes que elas se escondam! Cada acerto seguido aumenta o combo e o bônus. A toupeira dourada vale 50 pontos.",
    "Cuidado com as bombas (a partir do Normal): acertar uma tira 30 pontos e zera o combo. Deixar uma toupeira fugir também zera o combo.",
    "Mouse/toque: clique ou toque no buraco. Teclado: 7 8 9 / 4 5 6 / 1 2 3 (como no teclado numérico) ou Q W E / A S D / Z X C. Cada dificuldade tem uma meta de pontos para vencer."],
  create(api) {
    const x = api.ctx, W = 480, H = 640, D = api.D, HX = [100, 240, 380], HY = [250, 400, 550];
    let holes, tleft, score, hits, combo, nextSp, pops, parts, hammer, shake, tm, best;
    const hudAll = () => { api.hud(0, Math.ceil(tleft)); api.hud(1, hits); api.hud(2, score); };
    const init = () => { holes = Array.from({ length: 9 }, () => null); tleft = 60; score = 0; hits = 0; combo = 0; nextSp = .6; pops = []; parts = []; hammer = null; shake = 0; tm = 0; best = 0; hudAll(); };
    const prog = () => 1 - tleft / 60;
    const spawn = () => {
      const free = holes.map((m, i) => m ? -1 : i).filter(i => i >= 0); if (!free.length) return; const i = free[Math.floor(Math.random() * free.length)], r = Math.random();
      const type = r < D.bomb ? "b" : r < D.bomb + D.gold ? "g" : "n";
      holes[i] = { type, t: 0, dur: D.dur * (1 - .35 * prog()) * (type === "g" ? .85 : 1), hit: false, hitT: 0 };
    };
    const whack = (px, py) => {
      let hi = -1, bd = 1e9; for (let i = 0; i < 9; i++) { const d = hypot(px - HX[i % 3], py - (HY[i / 3 | 0] - 25)); if (d < bd) { bd = d; hi = i; } }
      if (bd > 70) return; const m = holes[hi], cx = HX[hi % 3], cy = HY[hi / 3 | 0]; hammer = { x: cx + 20, y: cy - 60, t: 0 };
      if (!m || m.hit || m.t < .05) { if (!m) { combo = 0; sfx(140, .05); } return; }
      m.hit = true; m.hitT = 0;
      if (m.type === "b") { score = Math.max(0, score - 30); combo = 0; shake = .3; pops.push({ x: cx, y: cy - 70, t: 0, text: "BOOM! −30", col: "#fb7185" }); sfx(90, .3); for (let k = 0; k < 14; k++) parts.push({ x: cx, y: cy - 40, vx: rnd(-220, 220), vy: rnd(-260, 40), l: .6, c: k % 2 ? "#fb923c" : "#fde047" }); }
      else { const pts = m.type === "g" ? 50 : 10 + Math.min(combo, 10) * 2; score += pts; hits++; combo++; best = Math.max(best, combo); pops.push({ x: cx, y: cy - 70, t: 0, text: "+" + pts + (combo >= 3 ? "  x" + combo : ""), col: m.type === "g" ? "#fde047" : "#4ade80" }); sfx(500 + Math.min(combo, 8) * 60, .08); for (let k = 0; k < 8; k++) parts.push({ x: cx, y: cy - 40, vx: rnd(-160, 160), vy: rnd(-240, -40), l: .5, c: "#fde047" }); }
      hudAll();
    };
    init();
    return {
      start() { init(); api.msg(""); },
      idle() { init(); },
      dbg: () => ({ holes, tleft, score, HX, HY }),
      ptr(type, px, py) { if (type === "down") whack(px, py); },
      key(e, down) {
        if (!down) return false; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
        const map = { 7: 0, 8: 1, 9: 2, 4: 3, 5: 4, 6: 5, 1: 6, 2: 7, 3: 8, q: 0, w: 1, e: 2, a: 3, s: 4, d: 5, z: 6, x: 7, c: 8 };
        if (k in map) { const i = map[k]; whack(HX[i % 3], HY[i / 3 | 0] - 25); return true; } return false;
      },
      update(dt) {
        tm += dt; tleft -= dt; shake = Math.max(0, shake - dt); pops.forEach(p => { p.t += dt; }); pops = pops.filter(p => p.t < 1.1);
        parts.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 700 * dt; q.l -= dt; }); parts = parts.filter(q => q.l > 0); if (hammer) { hammer.t += dt; if (hammer.t > .25) hammer = null; }
        nextSp -= dt; if (nextSp <= 0) { spawn(); if (prog() > .5 && D.bomb > 0 && Math.random() < .35) spawn(); nextSp = D.gap * (1 - .35 * prog()) * (.7 + Math.random() * .6); }
        holes.forEach((m, i) => { if (!m) return; m.t += dt; if (m.hit) { m.hitT += dt; if (m.hitT > .3) holes[i] = null; } else if (m.t > m.dur) { if (m.type !== "b") combo = 0; holes[i] = null; } });
        api.hud(0, Math.max(0, Math.ceil(tleft)));
        if (tleft <= 0) api.finish(score, score >= D.goal ? "win" : "loss", { title: score >= D.goal ? "CAÇADOR DE TOUPEIRAS!" : "TEMPO ESGOTADO", lines: ["Acertos: " + hits + "  •  Melhor combo: " + best, "Meta para vencer: " + D.goal + " pontos"] });
      },
      draw() {
        const sx = shake > 0 ? rnd(-5, 5) : 0, sy = shake > 0 ? rnd(-5, 5) : 0; x.save(); x.translate(sx, sy);
        let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#14532d"); g.addColorStop(1, "#052e16"); x.fillStyle = g; x.fillRect(-10, -10, W + 20, H + 20);
        x.fillStyle = "rgba(255,255,255,.04)"; for (let i = 0; i < 30; i++) x.fillRect((i * 97) % W, (i * 53) % H, 18, 3);
        for (let i = 0; i < 9; i++) {
          const cx = HX[i % 3], cy = HY[i / 3 | 0], m = holes[i];
          x.fillStyle = "#3b2410"; x.beginPath(); x.ellipse(cx, cy + 14, 62, 24, 0, 0, 7); x.fill(); x.fillStyle = "#0b0703"; x.beginPath(); x.ellipse(cx, cy + 10, 52, 18, 0, 0, 7); x.fill();
          if (m) {
            const rise = m.hit ? Math.max(0, 1 - m.hitT / .25) : m.t < .15 ? m.t / .15 : (m.dur - m.t) < .15 ? Math.max(0, (m.dur - m.t) / .15) : 1, ease = 1 - (1 - rise) * (1 - rise), up = 62 * ease;
            x.save(); x.beginPath(); x.rect(cx - 70, cy - 120, 140, 132); x.clip();
            const body = m.type === "g" ? "#facc15" : m.type === "b" ? "#374151" : "#92400e";
            x.fillStyle = body; x.beginPath(); x.ellipse(cx, cy + 12 - up + 30, 40, 52, 0, 0, 7); x.fill();
            if (m.type === "b") { x.fillStyle = "#111827"; x.beginPath(); x.arc(cx, cy - up + 28, 30, 0, 7); x.fill(); x.fillStyle = "#fb923c"; x.fillRect(cx - 3, cy - up - 8, 6, 12); x.fillStyle = "#fde047"; x.beginPath(); x.arc(cx, cy - up - 10, 5, 0, 7); x.fill(); x.fillStyle = "#e5e7eb"; x.font = "900 22px sans-serif"; x.textAlign = "center"; x.fillText("💣", cx, cy - up + 38); }
            else { x.fillStyle = m.type === "g" ? "#fde68a" : "#d6a574"; x.beginPath(); x.ellipse(cx, cy - up + 40, 20, 14, 0, 0, 7); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.arc(cx - 14, cy - up + 12, 8, 0, 7); x.arc(cx + 14, cy - up + 12, 8, 0, 7); x.fill(); x.fillStyle = "#111"; if (m.hit) { x.font = "900 14px sans-serif"; x.textAlign = "center"; x.fillText("×", cx - 14, cy - up + 17); x.fillText("×", cx + 14, cy - up + 17); } else { x.beginPath(); x.arc(cx - 13, cy - up + 13, 4, 0, 7); x.arc(cx + 15, cy - up + 13, 4, 0, 7); x.fill(); } x.fillStyle = "#f472b6"; x.beginPath(); x.ellipse(cx, cy - up + 30, 7, 5, 0, 0, 7); x.fill(); }
            x.restore();
          }
          x.fillStyle = "#4a2f15"; x.beginPath(); x.ellipse(cx, cy + 22, 62, 14, 0, 0, PI); x.fill();
        }
        parts.forEach(q => { x.globalAlpha = Math.max(0, q.l / .5); x.fillStyle = q.c; x.fillRect(q.x, q.y, 6, 6); }); x.globalAlpha = 1;
        if (hammer) { const k = hammer.t / .25, ang = -1.1 + Math.sin(Math.min(1, k * 1.6) * PI) * 1.2; x.save(); x.translate(hammer.x, hammer.y); x.rotate(ang); x.fillStyle = "#a16207"; x.fillRect(-5, -10, 10, 90); x.fillStyle = "#64748b"; x.fillRect(-26, -34, 52, 30); x.fillStyle = "#94a3b8"; x.fillRect(-26, -34, 52, 8); x.restore(); }
        x.fillStyle = "rgba(2,6,23,.55)"; x.fillRect(20, 20, W - 40, 12); x.fillStyle = tleft > 10 ? "#4ade80" : "#fb7185"; x.fillRect(20, 20, (W - 40) * Math.max(0, tleft / 60), 12);
        x.fillStyle = "#e2e8f0"; x.font = "800 15px sans-serif"; x.textAlign = "left"; x.fillText(combo >= 2 ? "Combo x" + combo : "", 20, 56); x.textAlign = "right"; x.fillStyle = "#facc15"; x.fillText("Meta: " + D.goal, W - 20, 56); x.textAlign = "left";
        pops.forEach(p => pop(x, p, true)); x.restore();
      }
    };
  }
});

/* ═══════════ 2) SIMON SAYS ═══════════ */
const SP = [{ c: "#16a34a", l: "#86efac", f: 330, n: "Verde" }, { c: "#dc2626", l: "#fca5a5", f: 262, n: "Vermelho" }, { c: "#ca8a04", l: "#fde68a", f: 392, n: "Amarelo" }, { c: "#2563eb", l: "#93c5fd", f: 196, n: "Azul" }];
const simon = arcade({
  id: "simon", title: "Simon Says", W: 480, H: 640, def: "Normal",
  hud: [["RODADA", "1"], ["VIDAS", "3"], ["PONTOS", "0"]],
  diffs: { "Fácil": { L: .6, G: .25, lives: 3, goal: 7 }, "Normal": { L: .45, G: .2, lives: 2, goal: 9 }, "Difícil": { L: .32, G: .14, lives: 1, goal: 11 } },
  instr: ["O Simon mostra uma sequência de cores e sons. Repita na mesma ordem! A cada rodada a sequência cresce em uma cor e, depois, fica mais rápida.",
    "Se errar, você perde uma vida e vê a mesma sequência de novo. Sem vidas, o jogo acaba. Cada rodada completa vale 10 × o número da rodada.",
    "Mouse/toque: toque nas cores. Teclado: Q (verde), W (vermelho), A (amarelo), S (azul) ou 1, 2, 3, 4. Meta para vencer: completar 7 rodadas (Fácil), 9 (Normal) ou 11 (Difícil); o jogo continua até você errar."],
  create(api) {
    const x = api.ctx, W = 480, H = 640, D = api.D, CX = 240, CY = 330, RO = 185, RI = 55;
    let seq, st, stT, showT, lit, litT, idx, round, lives, score, pops, tm, lastStep;
    const hudAll = () => { api.hud(0, round); api.hud(1, lives); api.hud(2, score); };
    const speed = () => Math.max(.62, 1 - .035 * (round - 1));
    const beep = i => sfx(SP[i].f, .3);
    const init = () => { seq = [Math.floor(Math.random() * 4)]; round = 1; lives = D.lives; score = 0; st = "intro"; stT = 0; showT = 0; lit = -1; litT = 0; idx = 0; pops = []; tm = 0; lastStep = -1; hudAll(); };
    const press = i => {
      if (st !== "input") return; lit = i; litT = .22; beep(i);
      if (i === seq[idx]) { idx++; if (idx >= seq.length) { score += round * 10; pops.push({ x: CX, y: CY, t: 0, text: "Rodada " + round + " completa! +" + round * 10, col: "#4ade80" }); round++; seq.push(Math.floor(Math.random() * 4)); st = "next"; stT = 0; hudAll(); } }
      else { lives--; hudAll(); st = "wrong"; stT = 0; sfx(110, .5); pops.push({ x: CX, y: CY, t: 0, text: lives > 0 ? "Errou! Observe de novo" : "Errou!", col: "#fb7185" }); }
    };
    const padAt = (px, py) => { const dx = px - CX, dy = py - CY, r = hypot(dx, dy); if (r < RI || r > RO + 15) return -1; return dy < 0 ? (dx < 0 ? 0 : 1) : (dx < 0 ? 2 : 3); };
    init();
    return {
      start() { init(); api.msg(""); },
      idle() { init(); },
      dbg: () => ({ seq, st, idx, round, lives, lit }),
      ptr(type, px, py) { if (type === "down") { const i = padAt(px, py); if (i >= 0) press(i); } },
      key(e, down) { if (!down) return false; const m = { q: 0, w: 1, a: 2, s: 3, 1: 0, 2: 1, 3: 2, 4: 3 }[e.key.length === 1 ? e.key.toLowerCase() : e.key]; if (m !== undefined) { press(m); return true; } return false; },
      update(dt) {
        tm += dt; stT += dt; pops.forEach(p => { p.t += dt; }); pops = pops.filter(p => p.t < 1.1); if (litT > 0) { litT -= dt; if (litT <= 0 && st !== "show") lit = -1; }
        const L = D.L * speed(), G = D.G * speed();
        if (st === "intro") { if (stT > .9) { st = "show"; stT = 0; showT = 0; lastStep = -1; } }
        else if (st === "show") {
          showT += dt; const k = Math.floor(showT / (L + G)), ph = showT - k * (L + G);
          if (k >= seq.length) { st = "input"; stT = 0; idx = 0; lit = -1; api.msg("Sua vez!"); }
          else if (ph < L) { if (lastStep !== k) { lastStep = k; beep(seq[k]); } lit = seq[k]; } else lit = -1;
        }
        else if (st === "input") { if (stT > 6 + seq.length * .6) { lives--; hudAll(); st = "wrong"; stT = 0; sfx(110, .5); pops.push({ x: CX, y: CY, t: 0, text: "Tempo esgotado!", col: "#fb7185" }); } }
        else if (st === "next") { if (stT > .9) { st = "show"; stT = 0; showT = 0; lastStep = -1; api.msg("Observe..."); } }
        else if (st === "wrong") {
          if (stT > 1.2) {
            if (lives <= 0) { const done = round - 1; api.finish(score, done >= D.goal ? "win" : "loss", { title: done >= D.goal ? "MEMÓRIA DE ELEFANTE!" : "FIM DE JOGO", lines: ["Rodadas completas: " + done, "Meta para vencer: " + D.goal + " rodadas"] }); }
            else { st = "show"; stT = 0; showT = 0; lastStep = -1; idx = 0; api.msg("Observe de novo..."); }
          }
        }
      },
      draw() {
        let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0b1030"); g.addColorStop(1, "#1a0b3b"); x.fillStyle = g; x.fillRect(0, 0, W, H);
        const secs = [[PI, 1.5 * PI], [1.5 * PI, 2 * PI], [.5 * PI, PI], [0, .5 * PI]];
        SP.forEach((p, i) => { const on = lit === i, [a0, a1] = secs[i], gap = .03; x.beginPath(); x.arc(CX, CY, RO, a0 + gap, a1 - gap); x.arc(CX, CY, RI, a1 - gap, a0 + gap, true); x.closePath(); x.fillStyle = on ? p.l : p.c; x.shadowColor = p.l; x.shadowBlur = on ? 38 : 0; x.fill(); x.shadowBlur = 0; x.strokeStyle = "rgba(0,0,0,.4)"; x.lineWidth = 4; x.stroke(); });
        x.fillStyle = "#0b1220"; x.beginPath(); x.arc(CX, CY, RI - 4, 0, 7); x.fill(); x.fillStyle = "#e2e8f0"; x.font = "900 22px sans-serif"; x.textAlign = "center"; x.fillText(st === "input" ? "SUA VEZ" : st === "show" || st === "intro" || st === "next" ? "OBSERVE" : "ERROU", CX, CY + 7);
        x.font = "700 14px sans-serif"; x.fillStyle = "#94a3b8"; x.fillText(st === "input" ? idx + " / " + seq.length : "Sequência: " + seq.length, CX, 566); x.textAlign = "left";
        pops.forEach(p => pop(x, p, false));
      }
    };
  }
});

/* ═══════════ 3) TESTE DE REAÇÃO ═══════════ */
const reaction = arcade({
  id: "reaction", title: "Teste de Reação", W: 640, H: 360, def: "Normal",
  hud: [["RODADA", "1/5"], ["ÚLTIMO", "—"], ["MÉDIA", "—"]],
  diffs: { "Fácil": { fake: 0, goal: 400 }, "Normal": { fake: .3, goal: 330 }, "Difícil": { fake: .5, goal: 280 } },
  instr: ["A tela fica vermelha. Quando ela ficar VERDE, clique o mais rápido que conseguir! São 5 rodadas e o jogo mede o seu tempo de reação em milissegundos.",
    "Clicar antes da hora (ou num sinal falso azul, a partir do Normal) conta como erro: a rodada vale 600 ms. Demorar demais também prejudica o resultado.",
    "Mouse/toque: clique ou toque em qualquer lugar. Teclado: Espaço ou Enter. Meta de média para vencer: 400 ms (Fácil), 330 ms (Normal) ou 280 ms (Difícil). Cada rodada vale 1000 − 2,2 × tempo pontos."],
  create(api) {
    const x = api.ctx, W = 640, H = 360, D = api.D, N = 5;
    let st, stT, delay, fakeAt, fakeDone, goT, round, times, last, tm, label, avgv;
    const quality = ms => ms < 200 ? ["RELÂMPAGO!", "#fde047"] : ms < 260 ? ["Ótimo!", "#4ade80"] : ms < 330 ? ["Bom", "#86efac"] : ms < 450 ? ["Ok", "#fbbf24"] : ["Devagar", "#fb923c"];
    const hudAll = () => { api.hud(0, Math.min(round, N) + "/" + N); api.hud(1, last === null ? "—" : last + " ms"); api.hud(2, times.length ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) + " ms" : "—"); };
    const startRound = () => { st = "wait"; stT = 0; delay = rnd(1.3, 4.2); fakeDone = false; fakeAt = (D.fake > 0 && round > 1 && Math.random() < D.fake) ? delay * rnd(.25, .6) : -1; label = ""; };
    const init = () => { round = 1; times = []; last = null; tm = 0; avgv = 0; startRound(); hudAll(); };
    const record = (ms, txt) => { times.push(ms); last = ms; label = txt; st = "result"; stT = 0; hudAll(); sfx(ms >= 600 ? 130 : 700, .15); };
    const act = () => {
      if (st === "wait") record(600, "Cedo demais!"); else if (st === "fake") record(600, "Falso alarme!");
      else if (st === "go") record(Math.round(performance.now() - goT), quality(Math.round(performance.now() - goT))[0]);
      else if (st === "result" && stT > .45) next();
    };
    const next = () => {
      if (times.length >= N) {
        const avg = Math.round(times.reduce((a, b) => a + b, 0) / N), sc = times.reduce((a, ms) => a + Math.max(0, Math.round(1000 - ms * 2.2)), 0), win = avg <= D.goal;
        api.finish(sc, win ? "win" : "loss", { title: win ? "REFLEXOS DE NINJA!" : "FIM DOS TESTES", lines: ["Tempos: " + times.join(", ") + " ms", "Média: " + avg + " ms  (meta: " + D.goal + " ms)"] }); st = "done"; return;
      }
      round++; startRound(); hudAll();
    };
    init();
    return {
      start() { init(); api.msg(""); },
      idle() { init(); },
      dbg: () => ({ st, times, last, round }),
      ptr(type) { if (type === "down") act(); },
      key(e, down) { if (e.key === " " || e.key === "Enter") { if (down && !e.repeat) act(); return true; } return false; },
      update(dt) {
        tm += dt; stT += dt;
        if (st === "wait") { if (fakeAt >= 0 && !fakeDone && stT >= fakeAt) { st = "fake"; stT = 0; fakeDone = true; } else if (stT >= delay) { st = "go"; stT = 0; goT = performance.now(); } }
        else if (st === "fake") { if (stT > .7) { st = "wait"; stT = fakeAt; } }
        else if (st === "go") { if (stT > 2) record(2000, "Muito lento!"); }
        else if (st === "result") { if (stT > 1.7) next(); }
      },
      draw() {
        const cols = { wait: "#7f1d1d", fake: "#1e3a8a", go: "#15803d", result: "#0f172a", done: "#0f172a" }; x.fillStyle = cols[st] || "#0f172a"; x.fillRect(0, 0, W, H);
        x.textAlign = "center"; x.fillStyle = "#fff";
        if (st === "wait") { x.font = "900 56px sans-serif"; x.fillText("ESPERE...", W / 2, 170); x.font = "700 18px sans-serif"; x.fillStyle = "rgba(255,255,255,.7)"; x.fillText("Clique só quando a tela ficar VERDE", W / 2, 215); const r = 30 + Math.sin(tm * 4) * 5; x.strokeStyle = "rgba(255,255,255,.25)"; x.lineWidth = 4; x.beginPath(); x.arc(W / 2, 285, r, 0, 7); x.stroke(); }
        else if (st === "fake") { x.font = "900 52px sans-serif"; x.fillText("NÃO CLIQUE!", W / 2, 170); x.font = "700 18px sans-serif"; x.fillStyle = "rgba(255,255,255,.75)"; x.fillText("Sinal falso — espere o VERDE", W / 2, 215); }
        else if (st === "go") { const k = Math.min(1, stT * 6); x.strokeStyle = `rgba(255,255,255,${.5 * (1 - k)})`; x.lineWidth = 8; x.beginPath(); x.arc(W / 2, 175, 40 + k * 260, 0, 7); x.stroke(); x.font = "900 70px sans-serif"; x.fillStyle = "#fff"; x.fillText("CLIQUE!", W / 2, 195); }
        else { const bad = last >= 600, q = quality(last); x.font = "900 70px sans-serif"; x.fillStyle = bad ? "#fb923c" : q[1]; x.fillText(last + " ms", W / 2, 165); x.font = "800 26px sans-serif"; x.fillStyle = "#e2e8f0"; x.fillText(label, W / 2, 210); x.font = "600 15px sans-serif"; x.fillStyle = "#94a3b8"; x.fillText(times.length < N ? "Próxima rodada em instantes... (clique para pular)" : "Calculando resultado...", W / 2, 245); }
        // histórico
        for (let i = 0; i < N; i++) { const bx = W / 2 - 120 + i * 50, v = times[i]; x.fillStyle = "rgba(255,255,255,.12)"; x.fillRect(bx, 300, 36, 40); if (v !== undefined) { const h = clamp(40 * (1 - v / 700), 4, 40); x.fillStyle = v >= 600 ? "#fb923c" : quality(v)[1]; x.fillRect(bx, 340 - h, 36, h); } }
        x.textAlign = "left";
      }
    };
  }
});

/* ═══════════ 4) PESCA ═══════════ */
const FT = [{ k: "sar", w: 28, h: 14, v: 70, pts: 10, y: [170, 300], col: "#7dd3fc", p: .38 }, { k: "peixe", w: 40, h: 20, v: 55, pts: 25, y: [250, 420], col: "#fdba74", p: .32 }, { k: "atum", w: 58, h: 28, v: 45, pts: 50, y: [380, 590], col: "#a78bfa", p: .2 }, { k: "dourado", w: 36, h: 18, v: 115, pts: 100, y: [200, 560], col: "#facc15", p: .06 }, { k: "bota", w: 30, h: 22, v: 25, pts: -10, y: [300, 580], col: "#78350f", p: .04 }];
const fishing = arcade({
  id: "fishing", title: "Pesca", W: 480, H: 640, def: "Normal",
  hud: [["TEMPO", "60"], ["PEIXES", "0"], ["PONTOS", "0"]],
  diffs: { "Fácil": { n: 9, jelly: 1, sp: .8, goal: 200 }, "Normal": { n: 9, jelly: 2, sp: 1, goal: 280 }, "Difícil": { n: 8, jelly: 3, sp: 1.2, goal: 360 } },
  instr: ["Você tem 60 segundos. Mova o barco, segure para descer o anzol e solte para recolher. Peixes que tocam o anzol ficam fisgados (até 3 de uma vez): traga-os até a superfície para pontuar!",
    "Quanto mais fundo, maior e mais valioso o peixe: sardinha 10, peixe 25, atum 50 e o raro dourado 100. A bota velha tira 10 pontos. Água-viva dá choque: você solta os peixes e perde o controle por um instante.",
    "Mouse/toque: arraste para mover o barco; segurar o botão/dedo desce o anzol. Teclado: ←/→ move o barco, segure Espaço (ou ↓) para descer. O anzol balança de verdade quando o barco anda e demora mais para subir com peixe pesado."],
  create(api) {
    const x = api.ctx, W = 480, H = 640, D = api.D, SURF = 135, TIPY = 96;
    let boat, hook, L, hold, stun, fish, hooked, tleft, score, caught, pops, bub, tm, tx, keys, parts;
    const hudAll = () => { api.hud(0, Math.ceil(tleft)); api.hud(1, caught); api.hud(2, score); };
    const pickType = () => { let r = Math.random(), acc = 0; for (const t of FT) { acc += t.p; if (r <= acc) return t; } return FT[0]; };
    const spawnFish = (jelly) => {
      if (jelly) { fish.push({ k: "jelly", x: rnd(60, W - 60), y: rnd(230, 520), vx: rnd(-14, 14), w: 30, h: 30, ph: Math.random() * 6, hooked: false, cool: 0, dir: 1 }); return; }
      const t = pickType(), dir = Math.random() < .5 ? 1 : -1; fish.push({ ...t, x: dir > 0 ? -50 : W + 50, y: rnd(t.y[0], t.y[1]), vx: dir * t.v * D.sp * rnd(.8, 1.2), dir, ph: Math.random() * 6, hooked: false, cool: 0 });
    };
    const init = () => {
      boat = { x: 240 }; tx = 240; L = 40; hold = false; stun = 0; fish = []; hooked = []; tleft = 60; score = 0; caught = 0; pops = []; parts = []; tm = 0; keys = {};
      hook = { x: boat.x + 34, y: TIPY + 40, vx: 0, vy: 0 }; bub = Array.from({ length: 24 }, () => ({ x: Math.random() * W, y: SURF + Math.random() * 500, s: .3 + Math.random() }));
      for (let i = 0; i < D.n; i++) { spawnFish(false); fish[i].x = rnd(40, W - 40); } for (let i = 0; i < D.jelly; i++) spawnFish(true); hudAll();
    };
    const step = dt => {
      const tipx = boat.x + 34;
      if (stun <= 0) L = clamp(L + (hold ? 190 : -300 / (1 + .3 * hooked.length)) * dt, 18, 480);
      const inW = hook.y > SURF; hook.vy += (inW ? 420 : 1500) * dt; const dr = Math.exp(-(inW ? 2.4 : .3) * dt); hook.vx *= dr; hook.vy *= dr; hook.x += hook.vx * dt; hook.y += hook.vy * dt;
      let dx = hook.x - tipx, dy = hook.y - TIPY, d = hypot(dx, dy) || 1;
      if (d > L) { const nx = dx / d, ny = dy / d; hook.x = tipx + nx * L; hook.y = TIPY + ny * L; const vn = hook.vx * nx + hook.vy * ny; if (vn > 0) { hook.vx -= vn * nx; hook.vy -= vn * ny; } }
      hook.x = clamp(hook.x, 8, W - 8);
    };
    init();
    return {
      start() { init(); api.msg(""); },
      idle() { init(); },
      dbg: () => ({ boat, hook, L, fish, hooked, tleft, score, stun, tipY: TIPY }),
      ptr(type, px) { if (type === "down") { hold = true; tx = px; } else if (type === "move") tx = px; else if (type === "up") hold = false; },
      key(e, down) { const k = e.key; if (k === "ArrowLeft" || k === "ArrowRight") { keys[k] = down; return true; } if (k === " " || k === "ArrowDown") { hold = down; return true; } return false; },
      update(dt) {
        tm += dt; tleft -= dt; stun = Math.max(0, stun - dt); pops.forEach(p => { p.t += dt; }); pops = pops.filter(p => p.t < 1.1); parts.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 600 * dt; q.l -= dt; }); parts = parts.filter(q => q.l > 0);
        if (keys.ArrowLeft) tx = boat.x - 80; if (keys.ArrowRight) tx = boat.x + 80; boat.x += clamp(tx - boat.x, -270 * dt, 270 * dt); boat.x = clamp(boat.x, 30, W - 70);
        const n = 2; for (let i = 0; i < n; i++) step(dt / n);
        bub.forEach(b => { b.y -= 20 * b.s * dt; if (b.y < SURF) { b.y = H; b.x = Math.random() * W; } });
        // peixes
        fish.forEach(f => {
          f.ph += dt; if (f.hooked) return; f.cool = Math.max(0, f.cool - dt);
          if (f.k === "jelly") { f.x += f.vx * dt + Math.sin(f.ph) * 10 * dt; f.y += Math.sin(f.ph * 1.6) * 24 * dt; if (f.x < 30 || f.x > W - 30) f.vx *= -1; f.y = clamp(f.y, 210, 540); }
          else { f.x += f.vx * dt; f.y += Math.sin(f.ph * 2) * 14 * dt; }
          const mx = f.k === "jelly" ? f.x : f.x + (f.dir || 1) * f.w * .45;
          if (stun <= 0 && f.cool <= 0 && hypot(hook.x - mx, hook.y - f.y) < 10 + f.h * .55) {
            if (f.k === "jelly") { stun = 1.4; f.cool = 2; hooked.forEach(h => { h.hooked = false; h.vx = h.dir * 60; h.x = hook.x; h.y = hook.y; }); if (hooked.length) pops.push({ x: hook.x, y: hook.y - 20, t: 0, text: "Soltou os peixes!", col: "#fb7185" }); hooked = []; hook.vx = 0; hook.vy = 0; pops.push({ x: hook.x, y: hook.y - 40, t: 0, text: "CHOQUE!", col: "#fde047" }); sfx(100, .3); for (let k = 0; k < 10; k++) parts.push({ x: hook.x, y: hook.y, vx: rnd(-150, 150), vy: rnd(-150, 100), l: .5, c: "#fde047" }); }
            else if (hooked.length < 3 && !f.hooked) { f.hooked = true; hooked.push(f); sfx(420, .08); for (let k = 0; k < 5; k++) parts.push({ x: hook.x, y: hook.y, vx: rnd(-80, 80), vy: rnd(-120, 0), l: .4, c: "#bae6fd" }); }
          }
        });
        hooked.forEach((f, i) => { f.x = hook.x + (i - 1) * 12; f.y = hook.y + 12 + i * 6; });
        fish = fish.filter(f => f.hooked || f.k === "jelly" || (f.x > -80 && f.x < W + 80));
        const nf = fish.filter(f => f.k !== "jelly").length; if (nf < D.n && Math.random() < dt * 3) spawnFish(false);
        // entrega na superfície
        if (hooked.length && hook.y < SURF - 6) {
          let sum = 0, cnt = 0; hooked.forEach(f => { sum += f.pts; if (f.pts > 0) cnt++; }); score = Math.max(0, score + sum); caught += cnt;
          pops.push({ x: tx > 0 ? boat.x + 34 : 240, y: 80, t: 0, text: (sum >= 0 ? "+" : "") + sum, col: sum >= 0 ? "#4ade80" : "#fb7185" }); sfx(sum > 0 ? 760 : 160, .15); fish = fish.filter(f => !hooked.includes(f)); hooked = []; hudAll();
        }
        api.hud(0, Math.max(0, Math.ceil(tleft)));
        if (tleft <= 0) api.finish(score, score >= D.goal ? "win" : "loss", { title: score >= D.goal ? "MESTRE PESCADOR!" : "FIM DA PESCARIA", lines: ["Peixes pescados: " + caught, "Meta para vencer: " + D.goal + " pontos"] });
      },
      draw() {
        let g = x.createLinearGradient(0, 0, 0, SURF); g.addColorStop(0, "#fda4af"); g.addColorStop(.6, "#fdba74"); g.addColorStop(1, "#fde68a"); x.fillStyle = g; x.fillRect(0, 0, W, SURF);
        x.fillStyle = "#fef3c7"; x.beginPath(); x.arc(400, 70, 30, 0, 7); x.fill();
        g = x.createLinearGradient(0, SURF, 0, H); g.addColorStop(0, "#0891b2"); g.addColorStop(.5, "#0e4a6b"); g.addColorStop(1, "#06223a"); x.fillStyle = g; x.fillRect(0, SURF, W, H - SURF);
        x.fillStyle = "rgba(255,255,255,.05)"; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(60 + i * 100, SURF); x.lineTo(110 + i * 100, SURF); x.lineTo(40 + i * 100 + 70, H); x.lineTo(i * 100, H); x.fill(); }
        bub.forEach(b => { x.fillStyle = "rgba(255,255,255,.18)"; x.beginPath(); x.arc(b.x + Math.sin(tm + b.y / 30) * 4, b.y, 2 + b.s * 2, 0, 7); x.fill(); });
        // peixes
        fish.forEach(f => {
          x.save(); x.translate(f.x, f.y);
          if (f.k === "jelly") { const w = Math.sin(f.ph * 3) * 3; x.fillStyle = "rgba(244,114,182,.75)"; x.shadowColor = "#f472b6"; x.shadowBlur = 12; x.beginPath(); x.arc(0, 0, 16, PI, 0); x.quadraticCurveTo(10, 8 + w, 0, 6); x.quadraticCurveTo(-10, 8 - w, -16, 0); x.fill(); x.shadowBlur = 0; x.strokeStyle = "rgba(244,114,182,.7)"; x.lineWidth = 2; for (let i = -10; i <= 10; i += 5) { x.beginPath(); x.moveTo(i, 6); x.quadraticCurveTo(i + Math.sin(f.ph * 4 + i) * 5, 18, i, 30); x.stroke(); } }
          else if (f.k === "bota") { x.rotate(f.hooked ? 1.6 : 0); x.fillStyle = "#78350f"; x.fillRect(-6, -14, 12, 22); x.fillRect(-6, 4, 22, 9); x.fillStyle = "#451a03"; x.fillRect(-6, 11, 22, 3); }
          else { const d = f.dir || 1; if (f.hooked) x.rotate(-d * 1.2); x.scale(d, 1); x.fillStyle = f.col; if (f.k === "dourado") { x.shadowColor = "#fde047"; x.shadowBlur = 14; } x.beginPath(); x.ellipse(0, 0, f.w / 2, f.h / 2, 0, 0, 7); x.fill(); x.shadowBlur = 0; x.beginPath(); x.moveTo(-f.w / 2 + 2, 0); x.lineTo(-f.w / 2 - f.w * .3, -f.h * .45 + Math.sin(f.ph * 8) * 3); x.lineTo(-f.w / 2 - f.w * .3, f.h * .45 + Math.sin(f.ph * 8) * 3); x.fill(); x.fillStyle = "rgba(255,255,255,.25)"; x.beginPath(); x.ellipse(0, f.h * .12, f.w * .36, f.h * .2, 0, 0, 7); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.arc(f.w * .26, -f.h * .1, f.h * .17, 0, 7); x.fill(); x.fillStyle = "#111"; x.beginPath(); x.arc(f.w * .28, -f.h * .1, f.h * .08, 0, 7); x.fill(); }
          x.restore();
        });
        // linha, anzol e barco
        const tipx = boat.x + 34; x.strokeStyle = "rgba(255,255,255,.85)"; x.lineWidth = 1.5; x.beginPath(); x.moveTo(tipx, TIPY); x.lineTo(hook.x, hook.y); x.stroke();
        x.strokeStyle = stun > 0 ? "#fde047" : "#e2e8f0"; x.lineWidth = 3; x.beginPath(); x.arc(hook.x, hook.y + 5, 6, .2, PI + .4); x.stroke(); x.beginPath(); x.moveTo(hook.x + 6, hook.y + 3); x.lineTo(hook.x + 6, hook.y - 5); x.stroke();
        parts.forEach(q => { x.globalAlpha = Math.max(0, q.l / .5); x.fillStyle = q.c; x.fillRect(q.x, q.y, 4, 4); }); x.globalAlpha = 1;
        x.save(); x.translate(boat.x, 108 + Math.sin(tm * 2) * 2); x.fillStyle = "#7c2d12"; x.beginPath(); x.moveTo(-26, -8); x.lineTo(56, -8); x.lineTo(44, 14); x.lineTo(-14, 14); x.closePath(); x.fill(); x.fillStyle = "#b45309"; x.fillRect(-26, -10, 82, 4);
        x.fillStyle = "#1d4ed8"; x.fillRect(6, -30, 12, 22); x.fillStyle = "#fcd9b6"; x.beginPath(); x.arc(12, -36, 7, 0, 7); x.fill(); x.fillStyle = "#facc15"; x.fillRect(4, -44, 16, 5);
        x.strokeStyle = "#78350f"; x.lineWidth = 3; x.beginPath(); x.moveTo(14, -22); x.lineTo(34, TIPY - 108 - 2 + 0); x.stroke(); x.restore();
        x.strokeStyle = "rgba(255,255,255,.5)"; x.lineWidth = 2; x.beginPath(); for (let i = 0; i <= W; i += 8) x.lineTo(i, SURF + Math.sin(i / 14 + tm * 2) * 2.5); x.stroke();
        // HUD no jogo
        x.fillStyle = "rgba(2,6,23,.55)"; x.fillRect(20, 18, 160, 10); x.fillStyle = tleft > 10 ? "#4ade80" : "#fb7185"; x.fillRect(20, 18, 160 * Math.max(0, tleft / 60), 10);
        x.fillStyle = "#1e293b"; x.font = "800 13px sans-serif"; x.fillText("Meta: " + D.goal + "   Carga: " + hooked.length + "/3", 20, 46); if (stun > 0) { x.fillStyle = "#fde047"; x.fillText("⚡ SEM CONTROLE " + stun.toFixed(1) + "s", 20, 64); }
        pops.forEach(p => pop(x, p, true));
      }
    };
  }
});

/* ═══════════ integração com o portal ═══════════ */
const NEW = [
  { id: "moles", name: "Toupeira", desc: "Acerte as toupeiras antes que fujam.", icon: "🔨", color: "#a16207", tint: "#a1620720", cat: "Reflexo" },
  { id: "simon", name: "Simon Says", desc: "Repita a sequência de cores e sons.", icon: "🎨", color: "#22c55e", tint: "#22c55e20", cat: "Reflexo" },
  { id: "reaction", name: "Teste de Reação", desc: "Quão rápido é o seu reflexo?", icon: "⚡", color: "#facc15", tint: "#facc1520", cat: "Reflexo" },
  { id: "fishing", name: "Pesca", desc: "Fisgue peixes, fuja das águas-vivas.", icon: "🎣", color: "#38bdf8", tint: "#38bdf820", cat: "Reflexo" }
];
NEW.forEach(g => { if (!A.catalog.some(q => q.id === g.id)) A.catalog.push(g); });
const mine = { moles, simon, reaction, fishing }, L1 = A.launch;
A.launch = (id, root, end) => mine[id] ? (A.stop(), mine[id](root, end)) : L1(id, root, end);
})();
