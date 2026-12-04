/* Arcade Local — Lote 4: Geometry Dash, Helicopter, Tower Stack, Labirinto.
   Usa o framework de games2.js (window.ArcadeKit): tela inicial, Pausar/Continuar, Reiniciar, resultado e recorde. */
(() => {
const K = window.ArcadeKit, A = window.ArcadeGames;
if (!K || !A) return;
const { arcade, sfx, clamp, rnd, rr } = K;
const PI = Math.PI, hypot = Math.hypot;
const pop = (x, p, big) => { x.save(); const k = p.t / 1.1; x.globalAlpha = Math.max(0, 1 - k * k); x.font = (big ? "900 28px" : "800 17px") + " sans-serif"; x.textAlign = "center"; x.lineWidth = 5; x.strokeStyle = "rgba(0,0,0,.65)"; x.strokeText(p.text, p.x, p.y - k * 36); x.fillStyle = p.col; x.fillText(p.text, p.x, p.y - k * 36); x.restore(); };
const lcg = seed => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }; // aleatório com semente (mesma fase sempre)
// círculo contra segmento (parede); retorna a velocidade de impacto
const segHit = (b, ax, ay, bx, by, rest) => {
  const ex = bx - ax, ey = by - ay, l2 = ex * ex + ey * ey; let t = ((b.x - ax) * ex + (b.y - ay) * ey) / l2; t = clamp(t, 0, 1);
  const px = ax + ex * t, py = ay + ey * t; let dx = b.x - px, dy = b.y - py, d = hypot(dx, dy); if (d >= b.r) return 0;
  if (d < 1e-6) { const l = Math.sqrt(l2) || 1; dx = -ey / l; dy = ex / l; d = 1; }
  const nx = dx / d, ny = dy / d; b.x = px + nx * b.r; b.y = py + ny * b.r;
  const vn = b.vx * nx + b.vy * ny; if (vn >= 0) return 0;
  b.vx -= (1 + rest) * vn * nx; b.vy -= (1 + rest) * vn * ny; return -vn;
};

/* ═══════════ 1) GEOMETRY DASH ═══════════ */
/*GD-BEGIN*/
const GDG = 2500, GDJ = 760, GDGR = 300, GDS = 34; // gravidade (px/s²), impulso do pulo (px/s), altura do chão, lado do cubo
// Gera a fase com padrões de obstáculos (sempre a mesma por dificuldade). v = velocidade horizontal do cubo.
const gdLevel = (v, seed, dif) => {
  const r = lcg(seed), J = v * (2 * GDJ / GDG), obs = [], gaps = [];
  const ri = (a, b) => a + Math.floor(r() * (b - a + 1));
  const spike = (x, y = GDGR) => obs.push({ t: "s", x, y }), block = (x, top, w, h) => obs.push({ t: "b", x, y: top, w, h }), pad = x => obs.push({ t: "p", x, y: GDGR });
  const P = [
    x => { spike(x); return 34; },                                                                                   // 0 espinho
    x => { spike(x); spike(x + 34); return 68; },                                                                    // 1 dois espinhos
    x => { block(x, GDGR - 34, 68, 34); return 68; },                                                                // 2 bloco baixo
    x => { block(x, GDGR - 68, 68, 68); return 68; },                                                                // 3 bloco alto
    x => { const g = clamp(J * .52, 60, 112); gaps.push([x, x + g]); return g; },                                    // 4 buraco
    x => { spike(x); spike(x + 34); spike(x + 68); return 102; },                                                    // 5 três espinhos
    x => { block(x, GDGR - 34, 68, 34); block(x + 68, GDGR - 68, 68, 68); block(x + 136, GDGR - 34, 68, 34); return 204; }, // 6 escada
    x => { block(x, GDGR - 34, 102, 34); spike(x + 34, GDGR - 34); return 102; },                                    // 7 espinho sobre o bloco
    x => { spike(x); block(x + 130, GDGR - 34, 68, 34); spike(x + 232); return 266; },                               // 8 espinho-bloco-espinho
    x => { pad(x); const g = clamp(v * .8 * .62, 90, 190); gaps.push([x + 60, x + 60 + g]); return 60 + g; },       // 9 trampolim sobre buraco
    x => { gaps.push([x, x + 232]); block(x + 88, GDGR - 34, 68, 34); return 232; }                                 // 10 ilha no buraco
  ];
  const pools = [[0, 1, 2, 4, 3], [0, 1, 2, 3, 4, 5, 6, 7, 10], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]][dif];
  const count = [14, 22, 30][dif];
  let x = 1100; // espaço inicial para o jogador se acostumar
  for (let i = 0; i < count; i++) {
    const pid = pools[ri(0, pools.length - 1)]; const used = P[pid](x);
    x += used + J * (dif === 2 ? .7 : dif === 1 ? .8 : .95) + ri(50, 150);
  }
  const len = x + 500;
  return { obs, gaps, len, J, cps: [len * .25, len * .5, len * .75] };
};
const gdNew = x0 => ({ x: x0, y: GDGR - GDS, vy: 0, ground: true, rot: 0, dead: false, done: false, t: 0, padUsed: {} });
const overGap = (lv, cx) => lv.gaps.some(g => cx > g[0] && cx < g[1]);
const gdStep = (S, lv, v, jump, h) => {
  if (S.dead || S.done) return;
  S.t += h; S.x += v * h;
  if (S.ground && jump) { S.vy = -GDJ; S.ground = false; }
  const prevBottom = S.y + GDS; S.vy += GDG * h; let ny = S.y + S.vy * h, nb = ny + GDS;
  let land = null;
  if (S.vy >= 0) {
    if (!overGap(lv, S.x + GDS / 2) && prevBottom <= GDGR + 4 && nb >= GDGR) land = GDGR;
    for (const b of lv.obs) if (b.t === "b" && S.x + GDS > b.x + 1 && S.x < b.x + b.w - 1 && prevBottom <= b.y + 4 && nb >= b.y && (land === null || b.y < land)) land = b.y;
  }
  if (land !== null) { S.y = land - GDS; S.vy = 0; S.ground = true; } else { S.y = ny; S.ground = false; }
  for (const b of lv.obs) {
    if (b.t === "b") { if (S.x + GDS > b.x + 1 && S.x < b.x + b.w - 1 && S.y + GDS > b.y + 4 && S.y < b.y + b.h) S.dead = true; }
    else if (b.t === "s") { if (S.x + 3 + 28 > b.x + 10 && S.x + 3 < b.x + 24 && S.y + 3 + 28 > b.y - 20 && S.y + 3 < b.y) S.dead = true; }
    else if (b.t === "p" && !S.padUsed[b.x] && S.x + GDS > b.x && S.x < b.x + 34 && S.y + GDS >= b.y - 10 && S.vy >= 0) { S.vy = -1000; S.ground = false; S.padUsed[b.x] = 1; }
  }
  if (S.y > 420) S.dead = true;
  if (S.x >= lv.len) S.done = true;
  if (!S.ground) S.rot += 5.6 * h * (v / 350); else { const q = Math.round(S.rot / (PI / 2)) * (PI / 2); S.rot += (q - S.rot) * Math.min(1, h * 18); }
};
/*GD-END*/
const gdash = arcade({
  id: "gdash", title: "Geometry Dash", W: 640, H: 360, def: "Normal",
  hud: [["PROGRESSO", "0%"], ["VIDAS", "3"], ["PONTOS", "0"]],
  diffs: { "Fácil": { v: 285, k: 0, seed: 11 }, "Normal": { v: 350, k: 1, seed: 23 }, "Difícil": { v: 420, k: 2, seed: 37 } },
  instr: ["O cubo corre sozinho: pule os espinhos e buracos, suba nos blocos e use os trampolins amarelos para saltos gigantes. Encostar num espinho ou na lateral de um bloco, ou cair no buraco, faz perder uma vida.",
    "Mouse/toque: clique ou segure para pular (segurar pula de novo assim que o cubo pousar). Teclado: Espaço, ↑ ou W.",
    "São 3 vidas e a fase tem pontos de retorno em 25%, 50% e 75%. Chegue ao fim da fase para vencer. A fase é sempre a mesma em cada dificuldade, então dá para decorar."],
  create(api) {
    const x = api.ctx, W = 640, H = 360, D = api.D, v = D.v, lv = gdLevel(v, D.seed, D.k);
    let S, lives, cp, best, held, tm, pops, parts, att, pts, deadT, bgx = 0;
    const prog = () => Math.min(100, Math.floor(S.x / lv.len * 100));
    const hudAll = () => { api.hud(0, prog() + "%"); api.hud(1, lives); api.hud(2, pts = Math.floor(best / lv.len * 1000)); };
    const respawn = () => { S = gdNew(cp); deadT = 0; };
    const init = () => { lives = 3; cp = 0; best = 0; held = false; tm = 0; pops = []; parts = []; att = 1; respawn(); hudAll(); };
    init();
    const jumpKey = k => k === " " || k === "ArrowUp" || k === "w" || k === "W";
    return {
      start() { init(); api.msg(""); },
      idle() { init(); },
      dbg: () => ({ S, lv, lives, cp, best, gdStep, v }),
      ptr(type) { if (type === "down") held = true; else if (type === "up") held = false; },
      key(e, down) { if (jumpKey(e.key)) { held = down; return true; } return false; },
      update(dt) {
        tm += dt; bgx += v * dt; pops.forEach(p => { p.t += dt; }); pops = pops.filter(p => p.t < 1.1);
        parts.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 1500 * dt; q.l -= dt; }); parts = parts.filter(q => q.l > 0);
        if (S.dead) {
          deadT += dt;
          if (deadT > .7) {
            lives--; api.hud(1, lives);
            if (lives <= 0) { api.finish(best / lv.len * 1000, "loss", { title: "FIM DE JOGO", lines: ["Você chegou a " + Math.floor(best / lv.len * 100) + "% da fase", "Tentativas: " + att] }); return; }
            att++; respawn(); pops.push({ x: 320, y: 120, t: 0, text: "Voltando de " + Math.floor(cp / lv.len * 100) + "%", col: "#e2e8f0" });
          }
          return;
        }
        const n = Math.max(1, Math.ceil(dt * 240)); for (let i = 0; i < n && !S.dead && !S.done; i++) gdStep(S, lv, v, held, dt / n);
        if (S.dead) { sfx(120, .3); for (let i = 0; i < 22; i++) parts.push({ x: 130 + GDS / 2, y: S.y + GDS / 2, vx: rnd(-260, 260), vy: rnd(-420, 100), l: .7, c: i % 2 ? "#22d3ee" : "#e879f9" }); return; }
        best = Math.max(best, S.x); for (const c of lv.cps) if (S.x > c && cp < c) { cp = c; pops.push({ x: 320, y: 100, t: 0, text: "PONTO DE RETORNO!", col: "#4ade80" }); sfx(700, .12); }
        hudAll();
        if (S.done) { const sc = 1000 + lives * 150 + Math.max(0, 500 - att * 50); api.finish(sc, "win", { title: "FASE COMPLETA!", lines: ["Vidas restantes: " + lives, "Tentativas: " + att] }); }
      },
      draw() {
        const camX = S.x - 130;
        let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#1b0b3b"); g.addColorStop(1, "#0b1030"); x.fillStyle = g; x.fillRect(0, 0, W, H);
        x.strokeStyle = "rgba(168,85,247,.12)"; x.lineWidth = 2; const o = -(bgx * .3) % 80; for (let i = 0; i < 10; i++) { x.beginPath(); x.moveTo(o + i * 80, 0); x.lineTo(o + i * 80, GDGR); x.stroke(); }
        // chão (com buracos)
        const segs = []; let from = camX - 20; const gs = lv.gaps.filter(q => q[1] > camX - 20 && q[0] < camX + W + 20).sort((a, b) => a[0] - b[0]);
        gs.forEach(q => { segs.push([from, q[0]]); from = q[1]; }); segs.push([from, camX + W + 20]);
        segs.forEach(sg => { if (sg[1] <= sg[0]) return; x.fillStyle = "#0e1a3a"; x.fillRect(sg[0] - camX, GDGR, sg[1] - sg[0], H - GDGR); x.strokeStyle = "#22d3ee"; x.lineWidth = 3; x.shadowColor = "#22d3ee"; x.shadowBlur = 10; x.beginPath(); x.moveTo(sg[0] - camX, GDGR); x.lineTo(sg[1] - camX, GDGR); x.stroke(); x.shadowBlur = 0; });
        // obstáculos
        lv.obs.forEach(b => {
          const sx = b.x - camX; if (sx < -120 || sx > W + 40) return;
          if (b.t === "b") { x.fillStyle = "#0b2a4a"; x.fillRect(sx, b.y, b.w, b.h); x.strokeStyle = "#38bdf8"; x.lineWidth = 3; x.shadowColor = "#38bdf8"; x.shadowBlur = 8; x.strokeRect(sx + 1.5, b.y + 1.5, b.w - 3, b.h - 3); x.shadowBlur = 0; x.strokeStyle = "rgba(56,189,248,.35)"; x.lineWidth = 1; for (let i = 34; i < b.w; i += 34) { x.beginPath(); x.moveTo(sx + i, b.y); x.lineTo(sx + i, b.y + b.h); x.stroke(); } for (let j = 34; j < b.h; j += 34) { x.beginPath(); x.moveTo(sx, b.y + j); x.lineTo(sx + b.w, b.y + j); x.stroke(); } }
          else if (b.t === "s") { x.fillStyle = "#450a1a"; x.strokeStyle = "#fb7185"; x.lineWidth = 3; x.shadowColor = "#fb7185"; x.shadowBlur = 10; x.beginPath(); x.moveTo(sx, b.y); x.lineTo(sx + 17, b.y - 34); x.lineTo(sx + 34, b.y); x.closePath(); x.fill(); x.stroke(); x.shadowBlur = 0; }
          else { x.fillStyle = "#facc15"; x.shadowColor = "#facc15"; x.shadowBlur = 12; x.beginPath(); x.roundRect(sx + 2, b.y - 9, 30, 9, 4); x.fill(); x.shadowBlur = 0; }
        });
        // linha de chegada
        const fx = lv.len - camX; if (fx < W + 40) { for (let j = 0; j < 12; j++) { x.fillStyle = j % 2 ? "#fff" : "#111"; x.fillRect(fx, j * 25, 14, 25); x.fillStyle = j % 2 ? "#111" : "#fff"; x.fillRect(fx + 14, j * 25, 14, 25); } }
        // cubo
        if (!S.dead) { x.save(); x.translate(130 + GDS / 2, S.y + GDS / 2); x.rotate(S.rot); x.shadowColor = "#facc15"; x.shadowBlur = 14; x.fillStyle = "#facc15"; x.fillRect(-GDS / 2, -GDS / 2, GDS, GDS); x.shadowBlur = 0; x.fillStyle = "#a16207"; x.fillRect(-GDS / 2 + 3, -GDS / 2 + 3, GDS - 6, GDS - 6); x.fillStyle = "#fde047"; x.fillRect(-GDS / 2 + 6, -GDS / 2 + 6, GDS - 12, GDS - 12); x.fillStyle = "#111"; x.fillRect(-8, -7, 5, 7); x.fillRect(4, -7, 5, 7); x.fillRect(-8, 6, 17, 3); x.restore(); }
        parts.forEach(q => { x.globalAlpha = Math.max(0, q.l / .7); x.fillStyle = q.c; x.fillRect(q.x, q.y, 7, 7); }); x.globalAlpha = 1;
        // barra de progresso
        x.fillStyle = "rgba(2,6,23,.6)"; x.fillRect(120, 10, 400, 10); x.fillStyle = "#22d3ee"; x.fillRect(120, 10, 400 * Math.min(1, S.x / lv.len), 10); lv.cps.forEach(c => { x.fillStyle = "#fff"; x.fillRect(120 + 400 * c / lv.len - 1, 8, 2, 14); });
        x.fillStyle = "#e2e8f0"; x.font = "700 12px sans-serif"; x.textAlign = "left"; x.fillText("Tentativa " + att, 12, 20);
        pops.forEach(p => pop(x, p, false));
      }
    };
  }
});

/* ═══════════ 2) HELICOPTER ═══════════ */
/*HELI-BEGIN*/
const HCOL = 16, HH = 360, HX = 140; // largura da coluna da caverna, altura da tela, x do helicóptero na tela
const heliGen = D => ({ r: lcg(D.seed), cols: [], c: HH / 2, vel: 0, obs: [], coins: [], nextObs: 700, nextCoin: 420 });
const heliExtend = (G, D, upto) => {
  while (G.cols.length * HCOL < upto) {
    const i = G.cols.length, x = i * HCOL, dist = x / 16;
    const gap = Math.max(D.gapMin, D.gap0 - dist * .32 * (D.ramp || 1));
    G.vel += (G.r() - .5) * 1.5; G.vel = clamp(G.vel, -3.2, 3.2); G.c += G.vel;
    const lo = gap / 2 + 14, hi = HH - gap / 2 - 14; if (G.c < lo) { G.c = lo; G.vel = Math.abs(G.vel) * .5; } if (G.c > hi) { G.c = hi; G.vel = -Math.abs(G.vel) * .5; }
    G.cols.push({ top: G.c - gap / 2, bot: G.c + gap / 2 });
    if (x >= G.nextObs && gap >= 150) { // bloco que ocupa parte da passagem (sobram pelo menos ~105 px livres)
      const h = Math.max(24, gap - (D.free || 112)), up = G.r() < .5; G.obs.push({ x, y: up ? G.c - gap / 2 : G.c + gap / 2 - h, w: 30, h }); G.nextObs = x + 520 + G.r() * 380;
    }
    if (x >= G.nextCoin) { G.nextCoin = x + 260 + G.r() * 200; const near = G.obs.some(o => Math.abs(o.x - x) < 90); if (!near) G.coins.push({ x, y: G.c + (G.r() - .5) * Math.max(0, gap - 80), got: false }); }
  }
};
const heliNew = () => ({ y: HH / 2, vy: 0, px: 0, dead: false, coins: 0 });
const heliStep = (S, G, D, hold, dt) => {
  if (S.dead) return;
  const sp = D.sp * (1 + Math.min(.55, S.px / 16 / 1800));
  S.vy += (hold ? -1350 : 950) * dt; S.vy = clamp(S.vy, -330, 360); S.y += S.vy * dt; S.px += sp * dt;
  heliExtend(G, D, S.px + 900);
  const a = Math.floor((S.px - 20) / HCOL), b = Math.floor((S.px + 24) / HCOL);
  for (let i = Math.max(0, a); i <= b; i++) { const c = G.cols[i]; if (c && (S.y - 11 < c.top || S.y + 11 > c.bot)) S.dead = true; }
  for (const o of G.obs) if (S.px + 24 > o.x && S.px - 20 < o.x + o.w && S.y + 11 > o.y && S.y - 11 < o.y + o.h) S.dead = true;
  for (const q of G.coins) if (!q.got && hypot(q.x - S.px, q.y - S.y) < 22) { q.got = true; S.coins++; }
};
/*HELI-END*/
const heli = arcade({
  id: "heli", title: "Helicopter", W: 640, H: 360, def: "Normal",
  hud: [["DISTÂNCIA", "0 m"], ["MOEDAS", "0"], ["PONTOS", "0"]],
  diffs: { "Fácil": { sp: 235, gap0: 235, gapMin: 165, ramp: .8, free: 135, seed: 5 }, "Normal": { sp: 270, gap0: 205, gapMin: 135, ramp: 1, free: 118, seed: 6 }, "Difícil": { sp: 310, gap0: 185, gapMin: 118, ramp: 1.15, free: 105, seed: 7 } },
  instr: ["Segure para subir e solte para descer: a gravidade puxa o helicóptero o tempo todo. Desvie das paredes da caverna e dos blocos. A passagem vai ficando mais estreita e o helicóptero mais rápido.",
    "Mouse/toque: segure o botão ou o dedo. Teclado: segure Espaço, ↑ ou W.",
    "Cada metro vale 1 ponto e cada moeda amarela vale 10. Faça 1000 pontos para vencer; a partida continua até você bater, para você tentar bater o recorde."],
  create(api) {
    const x = api.ctx, W = 640, H = 360, D = { ...api.D, seed: (api.D.seed || 6) * 1000 + Math.floor(Math.random() * 999) };
    let S, G, hold, tm, smoke, pts, deadT, bg, wait;
    const score = () => Math.floor(S.px / 16) + S.coins * 10;
    let goal = false;
    const hudAll = () => { api.hud(0, Math.floor(S.px / 16) + " m"); api.hud(1, S.coins); api.hud(2, pts = score()); if (!goal && pts >= 1000) { goal = true; api.msg("META ATINGIDA! Continue para bater o recorde"); } };
    const init = () => { G = heliGen(D); S = heliNew(); heliExtend(G, D, 1500); hold = false; wait = true; goal = false; tm = 0; smoke = []; deadT = 0; bg = Array.from({ length: 40 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: .2 + Math.random() * .6 })); hudAll(); };
    init();
    return {
      start() { init(); api.msg("Segure o botão (ou Espaço) para decolar"); },
      idle() { init(); },
      dbg: () => ({ S, G, D, wait }),
      ptr(type) { if (type === "down") { hold = true; if (wait) { wait = false; api.msg(""); } } else if (type === "up") hold = false; },
      key(e, down) { if (e.key === " " || e.key === "ArrowUp" || e.key === "w" || e.key === "W") { hold = down; if (down && wait) { wait = false; api.msg(""); } return true; } return false; },
      update(dt) {
        tm += dt; const n = Math.max(1, Math.ceil(dt * 120));
        if (wait) { S.y = H / 2 + Math.sin(tm * 3) * 8; return; } // paira até o primeiro toque
        if (S.dead) { deadT += dt; S.vy += 900 * dt; S.y = Math.min(H, S.y + S.vy * dt); if (deadT > 1) { const sc = score(); api.finish(sc, sc >= 1000 ? "win" : "loss", { title: sc >= 1000 ? "PILOTO LENDÁRIO!" : "QUEDA!", lines: ["Distância: " + Math.floor(S.px / 16) + " m", "Moedas: " + S.coins, "Meta para vencer: 1000 pontos"] }); } return; }
        for (let i = 0; i < n && !S.dead; i++) heliStep(S, G, D, hold, dt / n);
        if (S.dead) { sfx(110, .4); for (let i = 0; i < 18; i++) smoke.push({ x: HX, y: S.y, vx: rnd(-160, 160), vy: rnd(-200, 120), l: .9, big: true }); }
        if (Math.random() < dt * 30) smoke.push({ x: HX - 22, y: S.y + 4, vx: -90, vy: rnd(-20, 20), l: .5 });
        smoke.forEach(q => { q.x += q.vx * dt - 0; q.y += q.vy * dt; q.l -= dt; }); smoke = smoke.filter(q => q.l > 0);
        hudAll();
      },
      draw() {
        const camX = S.px - HX; let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0b1030"); g.addColorStop(1, "#1a0b3b"); x.fillStyle = g; x.fillRect(0, 0, W, H);
        bg.forEach(s => { x.fillStyle = `rgba(255,255,255,${.25 + s.s * .4})`; x.fillRect(((s.x - camX * s.s * .15) % W + W) % W, s.y, 2, 2); });
        const i0 = Math.max(0, Math.floor(camX / HCOL) - 1), i1 = i0 + Math.ceil(W / HCOL) + 3;
        x.beginPath(); x.moveTo(i0 * HCOL - camX, 0); for (let i = i0; i <= i1 && G.cols[i]; i++) x.lineTo(i * HCOL - camX, G.cols[i].top); x.lineTo(i1 * HCOL - camX, 0); x.closePath(); x.fillStyle = "#16103a"; x.fill();
        x.beginPath(); for (let i = i0; i <= i1 && G.cols[i]; i++) i === i0 ? x.moveTo(i * HCOL - camX, G.cols[i].top) : x.lineTo(i * HCOL - camX, G.cols[i].top); x.strokeStyle = "#a78bfa"; x.lineWidth = 4; x.shadowColor = "#a78bfa"; x.shadowBlur = 10; x.stroke(); x.shadowBlur = 0;
        x.beginPath(); x.moveTo(i0 * HCOL - camX, H); for (let i = i0; i <= i1 && G.cols[i]; i++) x.lineTo(i * HCOL - camX, G.cols[i].bot); x.lineTo(i1 * HCOL - camX, H); x.closePath(); x.fillStyle = "#16103a"; x.fill();
        x.beginPath(); for (let i = i0; i <= i1 && G.cols[i]; i++) i === i0 ? x.moveTo(i * HCOL - camX, G.cols[i].bot) : x.lineTo(i * HCOL - camX, G.cols[i].bot); x.strokeStyle = "#22d3ee"; x.lineWidth = 4; x.shadowColor = "#22d3ee"; x.shadowBlur = 10; x.stroke(); x.shadowBlur = 0;
        G.obs.forEach(o => { const sx = o.x - camX; if (sx < -60 || sx > W + 20) return; x.fillStyle = "#4a044e"; x.fillRect(sx, o.y, o.w, o.h); x.strokeStyle = "#e879f9"; x.lineWidth = 3; x.shadowColor = "#e879f9"; x.shadowBlur = 10; x.strokeRect(sx + 1.5, o.y + 1.5, o.w - 3, o.h - 3); x.shadowBlur = 0; });
        G.coins.forEach(q => { if (q.got) return; const sx = q.x - camX; if (sx < -20 || sx > W + 20) return; const w = Math.abs(Math.cos(tm * 4 + q.x)); x.fillStyle = "#facc15"; x.shadowColor = "#facc15"; x.shadowBlur = 10; x.beginPath(); x.ellipse(sx, q.y, 3 + 6 * w, 9, 0, 0, 7); x.fill(); x.shadowBlur = 0; });
        smoke.forEach(q => { x.globalAlpha = Math.max(0, q.l / (q.big ? .9 : .5)) * .6; x.fillStyle = q.big ? "#fb923c" : "#cbd5e1"; x.beginPath(); x.arc(q.x, q.y, q.big ? 7 : 4, 0, 7); x.fill(); }); x.globalAlpha = 1;
        if (!(S.dead && deadT > .05)) { x.save(); x.translate(HX, S.y); x.rotate(clamp(S.vy / 700, -.35, .35)); x.fillStyle = "#ef4444"; x.shadowColor = "#ef4444"; x.shadowBlur = 10; x.beginPath(); x.ellipse(0, 0, 21, 11, 0, 0, 7); x.fill(); x.shadowBlur = 0; x.fillStyle = "#7dd3fc"; x.beginPath(); x.ellipse(8, -2, 8, 6, 0, 0, 7); x.fill(); x.fillStyle = "#b91c1c"; x.fillRect(-36, -3, 20, 5); x.fillRect(-38, -8, 4, 12); x.strokeStyle = "#e2e8f0"; x.lineWidth = 3; x.beginPath(); x.moveTo(-12, 13); x.lineTo(14, 13); x.moveTo(-6, 9); x.lineTo(-6, 13); x.moveTo(8, 9); x.lineTo(8, 13); x.stroke();
          const rl = 34 * Math.cos(tm * 40); x.strokeStyle = "#f8fafc"; x.lineWidth = 3; x.beginPath(); x.moveTo(-rl, -13); x.lineTo(rl, -13); x.stroke(); x.fillStyle = "#475569"; x.fillRect(-2, -13, 4, 4); x.restore(); }
      }
    };
  }
});

/* ═══════════ 3) TOWER STACK ═══════════ */
const stack = arcade({
  id: "stack", title: "Tower Stack", W: 480, H: 640, def: "Normal",
  hud: [["ANDAR", "0"], ["COMBO", "0"], ["PONTOS", "0"]],
  diffs: { "Fácil": { w0: 190, sp: 150 }, "Normal": { w0: 160, sp: 200 }, "Difícil": { w0: 130, sp: 255 } },
  instr: ["Um bloco desliza de um lado para o outro: toque na hora certa para soltá-lo em cima da torre. A parte que sobra para fora cai e o próximo bloco fica mais estreito.",
    "Acertou quase em cheio (perfeito)? O bloco mantém a largura e, com 3 perfeitos seguidos, ele volta a crescer. Se errar o bloco por completo, a torre acaba.",
    "Mouse/toque: clique ou toque para soltar. Teclado: Espaço, ↓ ou Enter. Chegue ao 25º andar para vencer (a torre continua até você errar, para bater o recorde); cada andar vale 10 pontos e cada perfeito dá bônus."],
  create(api) {
    const x = api.ctx, W = 480, H = 640, D = api.D, BH = 30, GROUND = H - 80;
    let blocks, mover, debris, n, combo, pts, cam, camT, dead, deadT, tm, pops, flash, perfects, maxCombo;
    const sp = () => Math.min(D.sp * 2.1, D.sp + n * 6);
    const hudAll = () => { api.hud(0, n); api.hud(1, combo); api.hud(2, pts); };
    const newMover = () => { const w = blocks[blocks.length - 1].w, fromLeft = n % 2 === 0; mover = { x: fromLeft ? w / 2 + 10 : W - w / 2 - 10, w, dir: fromLeft ? 1 : -1 }; };
    const init = () => { blocks = [{ x: W / 2, w: D.w0 }]; debris = []; n = 0; combo = 0; pts = 0; cam = 0; camT = 0; dead = false; deadT = 0; tm = 0; pops = []; flash = 0; perfects = 0; maxCombo = 0; newMover(); hudAll(); };
    const top = () => blocks[blocks.length - 1];
    const drop = () => {
      if (dead) return; const t = top(), off = mover.x - t.x;
      const ov = Math.min(mover.x + mover.w / 2, t.x + t.w / 2) - Math.max(mover.x - mover.w / 2, t.x - t.w / 2);
      if (ov <= 0) { dead = true; deadT = 0; debris.push({ x: mover.x, w: mover.w, lvl: n + 1, vx: off > 0 ? 70 : -70, vy: 0, rot: 0, vr: off > 0 ? 1.4 : -1.4, y: 0, hue: (n + 1) * 14 }); sfx(120, .3); return; }
      if (Math.abs(off) <= 5) { // perfeito
        combo++; perfects++; maxCombo = Math.max(maxCombo, combo); flash = .35; let w = t.w; if (combo >= 3) w = Math.min(D.w0, w + 8);
        blocks.push({ x: t.x, w }); pts += 10 + 10 * Math.min(combo, 5); pops.push({ x: t.x, y: GROUND - (n + 1) * BH + cam - 20, t: 0, text: combo >= 3 ? "PERFEITO x" + combo + "!" : "PERFEITO!", col: "#fde047" }); sfx(600 + combo * 60, .12);
      } else {
        combo = 0; const l = Math.max(mover.x - mover.w / 2, t.x - t.w / 2), r = Math.min(mover.x + mover.w / 2, t.x + t.w / 2), nx = (l + r) / 2, nw = r - l;
        const cutW = mover.w - nw, cutX = off > 0 ? r + cutW / 2 : l - cutW / 2; debris.push({ x: cutX, w: cutW, lvl: n + 1, vx: off > 0 ? 55 : -55, vy: 0, rot: 0, vr: off > 0 ? 1.1 : -1.1, y: 0, hue: (n + 1) * 14 });
        blocks.push({ x: nx, w: nw }); pts += 10; sfx(330, .08);
      }
      n++; camT = Math.max(0, (n - 7) * BH); if (n === 25) { api.msg("META ATINGIDA! Continue empilhando"); pops.push({ x: W / 2, y: 200, t: 0, text: "25 ANDARES!", col: "#4ade80" }); } hudAll(); newMover();
    };
    init();
    return {
      start() { init(); api.msg(""); },
      idle() { init(); },
      dbg: () => ({ blocks, mover, n, dead, combo, pts }),
      ptr(type) { if (type === "down") drop(); },
      key(e, down) { if (e.key === " " || e.key === "ArrowDown" || e.key === "Enter") { if (down && !e.repeat) drop(); return true; } return false; },
      update(dt) {
        tm += dt; flash = Math.max(0, flash - dt); pops.forEach(p => { p.t += dt; }); pops = pops.filter(p => p.t < 1.1); cam += (camT - cam) * Math.min(1, dt * 5);
        debris.forEach(d => { d.vy += 1900 * dt; d.y += d.vy * dt; d.x += d.vx * dt; d.rot += d.vr * dt; }); debris = debris.filter(d => d.y < 900);
        if (dead) { deadT += dt; if (deadT > 1.1) api.finish(pts, n >= 25 ? "win" : "loss", { title: n >= 25 ? "TORRE GIGANTE!" : "A TORRE CAIU", lines: ["Andares: " + n, "Perfeitos: " + perfects + "  •  Melhor combo: " + maxCombo, "Meta para vencer: 25 andares"] }); return; }
        mover.x += mover.dir * sp() * dt; const hw = mover.w / 2; if (mover.x > W - hw + 40) { mover.x = W - hw + 40; mover.dir = -1; } if (mover.x < hw - 40) { mover.x = hw - 40; mover.dir = 1; }
      },
      draw() {
        const h = clamp(n / 40, 0, 1); let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `hsl(${250 - h * 40},60%,${8 + h * 14}%)`); g.addColorStop(1, `hsl(${225 + h * 30},55%,${16 + h * 14}%)`); x.fillStyle = g; x.fillRect(0, 0, W, H);
        for (let i = 0; i < 30; i++) { x.fillStyle = `rgba(255,255,255,${.2 + (i % 5) * .08})`; x.fillRect((i * 83) % W, ((i * 131 + cam * (.1 + (i % 3) * .05)) % H + H) % H, 2, 2); }
        x.fillStyle = "#0b1220"; x.fillRect(0, GROUND + cam, W, H); x.strokeStyle = "#22d3ee"; x.lineWidth = 3; x.beginPath(); x.moveTo(0, GROUND + cam); x.lineTo(W, GROUND + cam); x.stroke();
        const drawB = (cx, w, lvl, hue, alpha = 1, yOff = 0, rot = 0) => { const y = GROUND - lvl * BH + cam - BH + yOff; x.save(); x.globalAlpha = alpha; x.translate(cx, y + BH / 2); x.rotate(rot); x.fillStyle = `hsl(${hue},70%,52%)`; x.shadowColor = `hsl(${hue},80%,60%)`; x.shadowBlur = 10; x.fillRect(-w / 2, -BH / 2, w, BH); x.shadowBlur = 0; x.fillStyle = `hsl(${hue},75%,68%)`; x.fillRect(-w / 2, -BH / 2, w, 5); x.fillStyle = "rgba(0,0,0,.25)"; x.fillRect(-w / 2, BH / 2 - 5, w, 5); x.restore(); };
        blocks.forEach((b, i) => drawB(b.x, b.w, i, i * 14));
        debris.forEach(d => drawB(d.x, d.w, d.lvl, d.hue, Math.max(0, 1 - d.y / 500), d.y, d.rot));
        if (!dead) { x.fillStyle = "rgba(255,255,255,.06)"; x.fillRect(top().x - top().w / 2, 0, top().w, GROUND + cam); drawB(mover.x, mover.w, n + 1, (n + 1) * 14); }
        if (flash > 0) { const t = top(), y = GROUND - n * BH + cam - BH; x.strokeStyle = `rgba(253,224,71,${flash * 2.5})`; x.lineWidth = 4; x.strokeRect(t.x - t.w / 2 - 4 * (.35 - flash) * 10, y - 4, t.w + 8 * (.35 - flash) * 10, BH + 8); }
        pops.forEach(p => pop(x, { ...p, y: p.y }, true));
      }
    };
  }
});

/* ═══════════ 4) LABIRINTO ═══════════ */
const MZ = { ox: 20, oy: 70, aw: 440, ah: 550 };
const mazeBuild = (cols, rows) => {
  const right = Array.from({ length: rows }, () => Array(cols).fill(true)), down = Array.from({ length: rows }, () => Array(cols).fill(true));
  const seen = Array.from({ length: rows }, () => Array(cols).fill(false)), st = [[0, 0]]; seen[0][0] = true;
  while (st.length) {
    const [cx, cy] = st[st.length - 1], nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [cx + dx, cy + dy, dx, dy]).filter(([nx, ny]) => nx >= 0 && ny >= 0 && nx < cols && ny < rows && !seen[ny][nx]);
    if (!nb.length) { st.pop(); continue; }
    const [nx, ny, dx, dy] = nb[Math.floor(Math.random() * nb.length)]; seen[ny][nx] = true;
    if (dx === 1) right[cy][cx] = false; else if (dx === -1) right[ny][nx] = false; else if (dy === 1) down[cy][cx] = false; else down[ny][nx] = false;
    st.push([nx, ny]);
  }
  return { cols, rows, right, down };
};
const mazeOpen = (m, x, y) => { const o = []; if (x < m.cols - 1 && !m.right[y][x]) o.push([x + 1, y]); if (x > 0 && !m.right[y][x - 1]) o.push([x - 1, y]); if (y < m.rows - 1 && !m.down[y][x]) o.push([x, y + 1]); if (y > 0 && !m.down[y - 1][x]) o.push([x, y - 1]); return o; };
const mazeDist = (m, sx, sy) => { const d = Array.from({ length: m.rows }, () => Array(m.cols).fill(-1)); d[sy][sx] = 0; const q = [[sx, sy]]; for (let i = 0; i < q.length; i++) { const [x, y] = q[i]; for (const [nx, ny] of mazeOpen(m, x, y)) if (d[ny][nx] < 0) { d[ny][nx] = d[y][x] + 1; q.push([nx, ny]); } } return d; };
const maze = arcade({
  id: "maze", title: "Labirinto", W: 480, H: 640, def: "Normal",
  hud: [["FASE", "1/3"], ["TEMPO", "0"], ["PONTOS", "0"]],
  diffs: { "Fácil": { k: 0 }, "Normal": { k: 1 }, "Difícil": { k: 2 } },
  instr: ["Conduza a bolinha até a estrela dourada antes que o tempo acabe. São 3 fases e cada uma tem um labirinto novo, maior que o anterior. Colete as moedas pelo caminho (+50 cada).",
    "Mouse/toque: arraste em qualquer lugar da tela como um joystick (quanto mais longe do ponto inicial, mais rápido). Teclado: setas ou WASD. A bolinha tem inércia e bate nas paredes.",
    "Sobrou tempo? Vale 10 pontos por segundo, e cada fase concluída vale 200. No Difícil o labirinto fica no escuro (só dá para ver ao redor da bolinha, mas a estrela sempre aparece) e o relógio é mais generoso."],
  create(api) {
    const x = api.ctx, W = 480, H = 640, D = api.D, base = [[7, 9], [10, 13], [13, 17]][D.k || 0];
    let L, M, cell, P, ex, coins, segs, keys, joy, tleft, pts, tm, pops, trail, fin, got, T0;
    const hudAll = () => { api.hud(0, L + "/3"); api.hud(1, Math.ceil(tleft)); api.hud(2, pts); };
    const cx = i => MZ.ox + (i + .5) * cell, cy = j => MZ.oy + (j + .5) * cell;
    const build = () => {
      const cols = base[0] + (L - 1), rows = base[1] + (L - 1) * 2; M = mazeBuild(cols, rows); cell = Math.min(MZ.aw / cols, MZ.ah / rows);
      const offx = (MZ.aw - cols * cell) / 2; MZ.ox = 20 + offx;
      segs = []; const X = i => MZ.ox + i * cell, Y = j => MZ.oy + j * cell;
      segs.push([X(0), Y(0), X(cols), Y(0)], [X(0), Y(rows), X(cols), Y(rows)], [X(0), Y(0), X(0), Y(rows)], [X(cols), Y(0), X(cols), Y(rows)]);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { if (i < cols - 1 && M.right[j][i]) segs.push([X(i + 1), Y(j), X(i + 1), Y(j + 1)]); if (j < rows - 1 && M.down[j][i]) segs.push([X(i), Y(j + 1), X(i + 1), Y(j + 1)]); }
      const d = mazeDist(M, 0, 0); let far = [0, 0], fd = 0; d.forEach((r, j) => r.forEach((v, i) => { if (v > fd) { fd = v; far = [i, j]; } })); ex = { i: far[0], j: far[1] };
      P = { x: cx(0), y: cy(0), vx: 0, vy: 0, r: cell * .27 };
      coins = []; const nC = [6, 8, 10][D.k || 0]; const used = new Set(["0,0", far.join(",")]); while (coins.length < nC) { const i = Math.floor(Math.random() * cols), j = Math.floor(Math.random() * rows); if (used.has(i + "," + j)) continue; used.add(i + "," + j); coins.push({ i, j, got: false }); }
      tleft = fd * cell / 105 * ((D.k || 0) === 2 ? 2.6 : 1.8) + 14; T0 = tleft; trail = []; hudAll();
    };
    const init = () => { L = 1; pts = 0; tm = 0; pops = []; keys = {}; joy = null; fin = false; build(); };
    init();
    return {
      start() { init(); api.msg(""); },
      idle() { init(); },
      dbg: () => ({ P, M, cell, ex, L, tleft, ox: MZ.ox, oy: MZ.oy, pts }),
      ptr(type, px, py) { if (type === "down") joy = { sx: px, sy: py, dx: 0, dy: 0 }; else if (type === "move" && joy) { const dx = px - joy.sx, dy = py - joy.sy, l = hypot(dx, dy), m = Math.min(1, l / 55); joy.dx = l ? dx / l * m : 0; joy.dy = l ? dy / l * m : 0; } else if (type === "up") joy = null; },
      key(e, down) { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "a", "d", "w", "s"].includes(k)) { keys[k] = down; return true; } return false; },
      update(dt) {
        tm += dt; pops.forEach(p => { p.t += dt; }); pops = pops.filter(p => p.t < 1.1);
        let ax = (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0), ay = (keys.ArrowDown || keys.s ? 1 : 0) - (keys.ArrowUp || keys.w ? 1 : 0);
        if (joy) { ax += joy.dx; ay += joy.dy; } const al = hypot(ax, ay); if (al > 1) { ax /= al; ay /= al; }
        const n = 4, h = dt / n, vmax = 80 + cell * 1.8;
        for (let s = 0; s < n; s++) {
          P.vx += ax * 1100 * h; P.vy += ay * 1100 * h; const f = Math.exp(-5 * h); P.vx *= f; P.vy *= f; const sp = hypot(P.vx, P.vy); if (sp > vmax) { P.vx *= vmax / sp; P.vy *= vmax / sp; }
          P.x += P.vx * h; P.y += P.vy * h;
          const ci = Math.floor((P.x - MZ.ox) / cell), cj = Math.floor((P.y - MZ.oy) / cell);
          for (let k = 0; k < 2; k++) for (const sg of segs) { if (Math.abs(sg[0] - P.x) > cell * 2 + P.r && Math.abs(sg[2] - P.x) > cell * 2 + P.r) continue; if (Math.abs(sg[1] - P.y) > cell * 2 + P.r && Math.abs(sg[3] - P.y) > cell * 2 + P.r) continue; segHit(P, sg[0], sg[1], sg[2], sg[3], .25); }
        }
        trail.push({ x: P.x, y: P.y }); if (trail.length > 12) trail.shift();
        coins.forEach(c => { if (!c.got && hypot(cx(c.i) - P.x, cy(c.j) - P.y) < P.r + 7) { c.got = true; pts += 50; pops.push({ x: cx(c.i), y: cy(c.j), t: 0, text: "+50", col: "#fde047" }); sfx(800, .06); hudAll(); } });
        tleft -= dt; api.hud(1, Math.max(0, Math.ceil(tleft)));
        if (tleft <= 0) { api.finish(pts, "loss", { title: "TEMPO ESGOTADO", lines: ["Fase " + L + " de 3", "Moedas coletadas: " + ((pts - (L - 1) * 200) / 50 | 0)] }); return; }
        if (hypot(cx(ex.i) - P.x, cy(ex.j) - P.y) < cell * .36) {
          pts += 200 + Math.floor(tleft) * 10; sfx(900, .2); pops.push({ x: 240, y: 330, t: 0, text: "FASE " + L + " COMPLETA!", col: "#4ade80" });
          if (L >= 3) { api.finish(pts, "win", { title: "LABIRINTOS CONCLUÍDOS!", lines: ["Sobrou tempo na última fase: " + Math.floor(tleft) + " s"] }); return; }
          L++; build(); hudAll();
        }
      },
      draw() {
        x.fillStyle = "#070b16"; x.fillRect(0, 0, W, H);
        x.strokeStyle = "#a78bfa"; x.lineWidth = Math.max(3, cell * .09); x.lineCap = "round"; x.shadowColor = "#a78bfa"; x.shadowBlur = 8; x.beginPath(); segs.forEach(sg => { x.moveTo(sg[0], sg[1]); x.lineTo(sg[2], sg[3]); }); x.stroke(); x.shadowBlur = 0;
        // saída (estrela) e moedas
        const ecx = cx(ex.i), ecy = cy(ex.j), pulse = 1 + Math.sin(tm * 5) * .12; x.save(); x.translate(ecx, ecy); x.scale(pulse, pulse); x.fillStyle = "#facc15"; x.shadowColor = "#facc15"; x.shadowBlur = 16; x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? cell * .13 : cell * .3, a = -PI / 2 + i * PI / 5; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); x.restore(); x.shadowBlur = 0;
        coins.forEach(c => { if (c.got) return; x.fillStyle = "#fde047"; x.shadowColor = "#fde047"; x.shadowBlur = 8; x.beginPath(); x.arc(cx(c.i), cy(c.j), 6, 0, 7); x.fill(); x.shadowBlur = 0; });
        trail.forEach((t, i) => { x.fillStyle = `rgba(34,211,238,${i * .02})`; x.beginPath(); x.arc(t.x, t.y, P.r * (.3 + i / 18), 0, 7); x.fill(); });
        const g = x.createRadialGradient(P.x - P.r * .3, P.y - P.r * .3, 1, P.x, P.y, P.r); g.addColorStop(0, "#cffafe"); g.addColorStop(1, "#0891b2"); x.fillStyle = g; x.shadowColor = "#22d3ee"; x.shadowBlur = 14; x.beginPath(); x.arc(P.x, P.y, P.r, 0, 7); x.fill(); x.shadowBlur = 0;
        if (D.k === 2) { const f = x.createRadialGradient(P.x, P.y, 50, P.x, P.y, 135); f.addColorStop(0, "rgba(7,11,22,0)"); f.addColorStop(1, "rgba(7,11,22,.97)"); x.fillStyle = f; x.fillRect(0, 0, W, H); x.save(); x.translate(ecx, ecy); x.scale(pulse, pulse); x.fillStyle = "#facc15"; x.shadowColor = "#facc15"; x.shadowBlur = 16; x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? cell * .13 : cell * .3, a = -PI / 2 + i * PI / 5; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); x.restore(); x.shadowBlur = 0; }
        // barra de tempo
        x.fillStyle = "rgba(2,6,23,.7)"; x.fillRect(20, 30, 440, 12); x.fillStyle = tleft / T0 > .25 ? "#22d3ee" : "#fb7185"; x.fillRect(20, 30, 440 * Math.max(0, tleft / T0), 12);
        if (joy) { x.strokeStyle = "rgba(255,255,255,.25)"; x.lineWidth = 2; x.beginPath(); x.arc(joy.sx, joy.sy, 55, 0, 7); x.stroke(); x.fillStyle = "rgba(255,255,255,.3)"; x.beginPath(); x.arc(joy.sx + joy.dx * 55, joy.sy + joy.dy * 55, 14, 0, 7); x.fill(); }
        pops.forEach(p => pop(x, p, true));
      }
    };
  }
});

/* ═══════════ integração com o portal ═══════════ */
const NEW = [
  { id: "gdash", name: "Geometry Dash", desc: "Pule espinhos e buracos num ritmo implacável.", icon: "🟨", color: "#facc15", tint: "#facc1520", cat: "Arcade" },
  { id: "heli", name: "Helicopter", desc: "Segure para subir e desvie da caverna.", icon: "🚁", color: "#ef4444", tint: "#ef444420", cat: "Arcade" },
  { id: "stack", name: "Tower Stack", desc: "Empilhe os blocos no tempo certo.", icon: "🏗️", color: "#22d3ee", tint: "#22d3ee20", cat: "Arcade" },
  { id: "maze", name: "Labirinto", desc: "Conduza a bolinha até a estrela contra o tempo.", icon: "🧭", color: "#a78bfa", tint: "#a78bfa20", cat: "Arcade" }
];
NEW.forEach(g => { if (!A.catalog.some(q => q.id === g.id)) A.catalog.push(g); });
const mine = { gdash, heli, stack, maze }, L1 = A.launch;
A.launch = (id, root, end) => mine[id] ? (A.stop(), mine[id](root, end)) : L1(id, root, end);
})();
