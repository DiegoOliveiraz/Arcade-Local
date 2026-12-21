/* Arcade Local — Lote 6: Asteroids, Sobrevivência e Tango.
   Usa o framework de games2.js (window.ArcadeKit): tela inicial, Pausar/Continuar, Reiniciar, resultado e recorde. */
(() => {
const K = window.ArcadeKit, A = window.ArcadeGames;
if (!K || !A) return;
const { arcade, sfx, clamp, rnd, rr } = K;
const PI = Math.PI, hypot = Math.hypot;
const pop = (x, p, big) => { x.save(); const k = p.t / 1.1; x.globalAlpha = Math.max(0, 1 - k * k); x.font = (big ? "900 26px" : "800 16px") + " sans-serif"; x.textAlign = "center"; x.lineWidth = 5; x.strokeStyle = "rgba(0,0,0,.65)"; x.strokeText(p.text, p.x, p.y - k * 34); x.fillStyle = p.col; x.fillText(p.text, p.x, p.y - k * 34); x.restore(); };
const fmtT = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

/* ═══════════ 1) ASTEROIDS ═══════════ */
const RR = [12, 22, 38], RPTS = [100, 50, 20];
const asteroids = arcade({
  id: "asteroids", title: "Asteroids", W: 640, H: 420, def: "Normal",
  hud: [["ONDA", "1"], ["VIDAS", "3"], ["PONTOS", "0"]],
  diffs: { "Fácil": { base: 2, sp: .8, lives: 4, ufo: 32, goal: 4000 }, "Normal": { base: 3, sp: 1, lives: 3, ufo: 22, goal: 5500 }, "Difícil": { base: 4, sp: 1.2, lives: 3, ufo: 16, goal: 7000 } },
  instr: ["Pilote a nave no espaço: não há atrito, então ela continua deslizando depois de acelerar! Destrua os asteroides: os grandes se partem em médios e os médios em pequenos. A tela é infinita: quem sai por um lado volta pelo outro.",
    "Cuidado com os asteroides e com o disco voador (que atira em você, vale 200 pontos). Depois de perder uma vida a nave volta protegida por alguns segundos. A cada onda há mais asteroides.",
    "Teclado: ←/→ (ou A/D) gira, ↑ (ou W) acelera, Espaço atira (segure para repetir). Mouse/toque: a nave mira para o dedo, atira sozinha e acelera quando o dedo está longe dela. Faça a meta de pontos da dificuldade para vencer; o jogo continua até acabarem as vidas."],
  create(api) {
    const x = api.ctx, W = 640, H = 420, D = api.D;
    let ship, bullets, rocks, ufo, ebul, parts, wave, lives, score, fireCd, keys, pt, tm, waveT, ufoT, pops, deadT, stars;
    const hudAll = () => { api.hud(0, wave); api.hud(1, lives); api.hud(2, score); };
    const mkRock = (sz, px, py, vx, vy) => { const a = rnd(0, 2 * PI), s = [105, 68, 44][sz] * D.sp * (1 + wave * .05) * rnd(.7, 1.3); return { x: px, y: py, vx: vx !== undefined ? vx : Math.cos(a) * s, vy: vy !== undefined ? vy : Math.sin(a) * s, sz, r: RR[sz], rot: 0, vr: rnd(-1.2, 1.2), pts: Array.from({ length: 11 }, (_, i) => ({ a: i / 11 * 2 * PI, k: rnd(.72, 1.15) })) }; };
    const spawnWave = () => { const n = D.base + wave - 1; for (let i = 0; i < n; i++) { let px, py, tries = 0; do { const side = Math.random() < .5; px = side ? rnd(0, W) : (Math.random() < .5 ? 0 : W); py = side ? (Math.random() < .5 ? 0 : H) : rnd(0, H); tries++; } while (hypot(px - W / 2, py - H / 2) < 170 && tries < 20); rocks.push(mkRock(2, px, py)); } ufoT = D.ufo * rnd(.7, 1.2); };
    const boom = (px, py, n, c = "#e2e8f0") => { for (let i = 0; i < n; i++) { const a = rnd(0, 2 * PI), s = rnd(40, 200); parts.push({ x: px, y: py, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: rnd(.4, .9), c }); } };
    const newShip = () => ({ x: W / 2, y: H / 2, vx: 0, vy: 0, a: -PI / 2, inv: 2.5, alive: true });
    const init = () => { ship = newShip(); bullets = []; rocks = []; ufo = null; ebul = []; parts = []; wave = 1; lives = D.lives; score = 0; fireCd = 0; keys = {}; pt = null; tm = 0; waveT = 0; pops = []; deadT = 0; stars = Array.from({ length: 50 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: Math.random() })); spawnWave(); hudAll(); };
    const hitRock = (ri, byShot) => {
      const r = rocks[ri]; score += RPTS[r.sz]; boom(r.x, r.y, 6 + r.sz * 3); sfx(180 - r.sz * 30 + 80, .08);
      if (r.sz > 0) for (let k = 0; k < 2; k++) { const a = Math.atan2(r.vy, r.vx) + (k ? 1 : -1) * rnd(.4, 1.1), s = hypot(r.vx, r.vy) * rnd(1.1, 1.5) + 20; rocks.push(mkRock(r.sz - 1, r.x, r.y, Math.cos(a) * s, Math.sin(a) * s)); }
      rocks.splice(ri, 1); hudAll();
    };
    const killShip = () => { ship.alive = false; deadT = 0; lives--; boom(ship.x, ship.y, 22, "#22d3ee"); sfx(90, .5); hudAll(); };
    init();
    const keyMap = k => ({ ArrowLeft: "l", a: "l", ArrowRight: "r", d: "r", ArrowUp: "u", w: "u", " ": "f" })[k];
    return {
      start() { init(); api.msg(""); },
      idle() { init(); },
      dbg: () => ({ ship, rocks, bullets, ufo, wave, lives, score, keys }),
      ptr(type, px, py) { if (type === "down") pt = { x: px, y: py }; else if (type === "move" && pt) { pt.x = px; pt.y = py; } else if (type === "up") pt = null; },
      key(e, down) { const k = keyMap(e.key.length === 1 ? e.key.toLowerCase() : e.key); if (k) { keys[k] = down; return true; } return false; },
      update(dt) {
        tm += dt; pops.forEach(p => { p.t += dt; }); pops = pops.filter(p => p.t < 1.1);
        parts.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; q.l -= dt; }); parts = parts.filter(q => q.l > 0);
        const wrap = o => { o.x = (o.x + W) % W; o.y = (o.y + H) % H; };
        if (ship.alive) {
          let rot = (keys.r ? 1 : 0) - (keys.l ? 1 : 0), thrust = keys.u, fire = keys.f;
          if (pt) { const want = Math.atan2(pt.y - ship.y, pt.x - ship.x); let d = want - ship.a; while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; rot = clamp(d * 3, -1.4, 1.4); fire = true; if (hypot(pt.x - ship.x, pt.y - ship.y) > 90) thrust = true; }
          ship.a += rot * 4.2 * dt; if (thrust) { ship.vx += Math.cos(ship.a) * 300 * dt; ship.vy += Math.sin(ship.a) * 300 * dt; if (Math.random() < .6) parts.push({ x: ship.x - Math.cos(ship.a) * 10, y: ship.y - Math.sin(ship.a) * 10, vx: -Math.cos(ship.a) * 90 + rnd(-20, 20), vy: -Math.sin(ship.a) * 90 + rnd(-20, 20), l: .25, c: "#fb923c" }); }
          const f = Math.exp(-.3 * dt); ship.vx *= f; ship.vy *= f; const sp = hypot(ship.vx, ship.vy); if (sp > 330) { ship.vx *= 330 / sp; ship.vy *= 330 / sp; }
          ship.x += ship.vx * dt; ship.y += ship.vy * dt; wrap(ship); ship.inv = Math.max(0, ship.inv - dt);
          fireCd -= dt; if (fire && fireCd <= 0 && bullets.length < 6) { bullets.push({ x: ship.x + Math.cos(ship.a) * 14, y: ship.y + Math.sin(ship.a) * 14, vx: ship.vx + Math.cos(ship.a) * 520, vy: ship.vy + Math.sin(ship.a) * 520, l: 1 }); fireCd = .2; sfx(700, .04); }
        } else {
          deadT += dt;
          if (lives <= 0) { if (deadT > 1.3) api.finish(score, score >= D.goal ? "win" : "loss", { title: score >= D.goal ? "COMANDANTE ESTELAR!" : "FIM DE JOGO", lines: ["Onda alcançada: " + wave, "Meta para vencer: " + D.goal + " pontos"] }); }
          else if (deadT > 1.6 && !rocks.some(r => hypot(r.x - W / 2, r.y - H / 2) < 110 + r.r)) ship = newShip();
        }
        bullets.forEach(b => { b.x += b.vx * dt; b.y += b.vy * dt; b.l -= dt; wrap(b); }); bullets = bullets.filter(b => b.l > 0);
        rocks.forEach(r => { r.x += r.vx * dt; r.y += r.vy * dt; r.rot += r.vr * dt; wrap(r); });
        for (let bi = bullets.length - 1; bi >= 0; bi--) { const b = bullets[bi]; let used = false; for (let ri = rocks.length - 1; ri >= 0; ri--) if (hypot(b.x - rocks[ri].x, b.y - rocks[ri].y) < rocks[ri].r + 3) { hitRock(ri, true); used = true; break; } if (!used && ufo && hypot(b.x - ufo.x, b.y - ufo.y) < 16) { score += 200; boom(ufo.x, ufo.y, 16, "#e879f9"); pops.push({ x: ufo.x, y: ufo.y, t: 0, text: "+200", col: "#e879f9" }); ufo = null; sfx(500, .2); hudAll(); used = true; } if (used) bullets.splice(bi, 1); }
        if (ship.alive && ship.inv <= 0) { for (const r of rocks) if (hypot(ship.x - r.x, ship.y - r.y) < r.r + 8) { killShip(); break; } }
        // disco voador
        ufoT -= dt; if (!ufo && ufoT <= 0 && wave >= 2) { const l = Math.random() < .5; ufo = { x: l ? -20 : W + 20, y: rnd(50, H - 50), vx: (l ? 1 : -1) * 90, sh: 1.2, ph: 0 }; }
        if (ufo) { ufo.ph += dt; ufo.x += ufo.vx * dt; ufo.y += Math.sin(ufo.ph * 1.5) * 50 * dt; ufo.sh -= dt; if (ufo.sh <= 0 && ship.alive) { const a = Math.atan2(ship.y - ufo.y, ship.x - ufo.x) + rnd(-.3, .3); ebul.push({ x: ufo.x, y: ufo.y, vx: Math.cos(a) * 230, vy: Math.sin(a) * 230, l: 2 }); ufo.sh = 1.4; sfx(300, .06); } if (ufo.x < -40 || ufo.x > W + 40) { ufo = null; ufoT = D.ufo * rnd(.8, 1.2); } else if (ship.alive && ship.inv <= 0 && hypot(ship.x - ufo.x, ship.y - ufo.y) < 20) killShip(); }
        ebul.forEach(b => { b.x += b.vx * dt; b.y += b.vy * dt; b.l -= dt; }); ebul = ebul.filter(b => b.l > 0 && b.x > -10 && b.x < W + 10 && b.y > -10 && b.y < H + 10);
        if (ship.alive && ship.inv <= 0) for (let i = ebul.length - 1; i >= 0; i--) if (hypot(ebul[i].x - ship.x, ebul[i].y - ship.y) < 10) { ebul.splice(i, 1); killShip(); break; }
        if (!rocks.length && !ufo && ship.alive) { waveT += dt; if (waveT > 1.5) { wave++; waveT = 0; spawnWave(); score += 100 * (wave - 1); pops.push({ x: W / 2, y: 150, t: 0, text: "ONDA " + wave, col: "#4ade80" }); hudAll(); } }
      },
      draw() {
        x.fillStyle = "#05060f"; x.fillRect(0, 0, W, H); stars.forEach(s => { x.fillStyle = `rgba(255,255,255,${.2 + s.s * .5})`; x.fillRect(s.x, s.y, 1 + s.s, 1 + s.s); });
        x.lineJoin = "round"; x.lineCap = "round";
        const poly = (r, ox, oy) => { x.beginPath(); r.pts.forEach((p, i) => { const a = p.a + r.rot, rr2 = r.r * p.k; i ? x.lineTo(ox + Math.cos(a) * rr2, oy + Math.sin(a) * rr2) : x.moveTo(ox + Math.cos(a) * rr2, oy + Math.sin(a) * rr2); }); x.closePath(); x.stroke(); };
        x.strokeStyle = "#cbd5e1"; x.lineWidth = 2; x.shadowColor = "#94a3b8"; x.shadowBlur = 8; rocks.forEach(r => { for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) { const ox = r.x + dx, oy = r.y + dy; if (ox > -r.r - 5 && ox < W + r.r + 5 && oy > -r.r - 5 && oy < H + r.r + 5) poly(r, ox, oy); } }); x.shadowBlur = 0;
        if (ufo) { x.strokeStyle = "#e879f9"; x.lineWidth = 2; x.shadowColor = "#e879f9"; x.shadowBlur = 10; x.beginPath(); x.ellipse(ufo.x, ufo.y, 16, 6, 0, 0, 7); x.stroke(); x.beginPath(); x.arc(ufo.x, ufo.y - 3, 8, PI, 0); x.stroke(); x.shadowBlur = 0; }
        x.fillStyle = "#fde047"; bullets.forEach(b => { x.beginPath(); x.arc(b.x, b.y, 2.2, 0, 7); x.fill(); }); x.fillStyle = "#fb7185"; ebul.forEach(b => { x.beginPath(); x.arc(b.x, b.y, 3, 0, 7); x.fill(); });
        parts.forEach(q => { x.globalAlpha = Math.max(0, q.l / .6); x.fillStyle = q.c; x.fillRect(q.x, q.y, 2.5, 2.5); }); x.globalAlpha = 1;
        if (ship.alive && !(ship.inv > 0 && Math.floor(tm * 12) % 2)) { x.save(); x.translate(ship.x, ship.y); x.rotate(ship.a); x.strokeStyle = "#22d3ee"; x.lineWidth = 2.2; x.shadowColor = "#22d3ee"; x.shadowBlur = 12; x.beginPath(); x.moveTo(15, 0); x.lineTo(-11, 9); x.lineTo(-6, 0); x.lineTo(-11, -9); x.closePath(); x.stroke(); x.restore(); }
        pops.forEach(p => pop(x, p, true));
        x.fillStyle = "rgba(226,232,240,.5)"; x.font = "700 11px sans-serif"; x.textAlign = "right"; x.fillText("Meta: " + D.goal, W - 10, 16); x.textAlign = "left";
      }
    };
  }
});

/* ═══════════ 2) SOBREVIVÊNCIA (estilo Vampire Survivors) ═══════════ */
const WEAPONS = [
  { id: "whip", icon: "🪢", n: "Chicote", d: "Golpeia os dois lados na horizontal" },
  { id: "wand", icon: "🪄", n: "Varinha Mágica", d: "Projétil no inimigo mais próximo" },
  { id: "axe", icon: "🪓", n: "Machado", d: "Arremessa machados em arco" },
  { id: "garlic", icon: "🧄", n: "Alho", d: "Aura que fere quem encosta" },
  { id: "bible", icon: "📖", n: "Bíblia", d: "Livros girando ao seu redor" },
  { id: "bolt", icon: "⚡", n: "Raio", d: "Raios caem em inimigos aleatórios" }
];
const PASSIVES = [
  { id: "spd", icon: "👢", n: "Botas", d: "+12% de velocidade" },
  { id: "hp", icon: "❤️", n: "Vitalidade", d: "+25 de vida máxima e cura 25" },
  { id: "magnet", icon: "🧲", n: "Ímã", d: "Atrai cristais de mais longe" },
  { id: "armor", icon: "🛡️", n: "Armadura", d: "Recebe 2 de dano a menos" },
  { id: "regen", icon: "💚", n: "Regeneração", d: "Recupera vida aos poucos" },
  { id: "might", icon: "💪", n: "Força", d: "+20% de dano em tudo" }
];
const survival = arcade({
  id: "survival", title: "Sobrevivência", W: 480, H: 640, def: "Normal",
  hud: [["TEMPO", "0:00"], ["NÍVEL", "1"], ["PONTOS", "0"]],
  diffs: { "Fácil": { T: 180, spawn: 1.0, hpMul: .8, spd: .92 }, "Normal": { T: 300, spawn: .8, hpMul: 1, spd: 1 }, "Difícil": { T: 300, spawn: .65, hpMul: 1.25, spd: 1.05 } },
  instr: ["Estilo Vampire Survivors: você só anda, as armas atacam sozinhas! Sobreviva até o tempo acabar: 3 min (Fácil) ou 5 min (Normal/Difícil). O mapa é infinito e as hordas ficam maiores a cada minuto — elites gigantes deixam baú com melhoria grátis.",
    "Derrotados deixam cristais azuis: colete para subir de nível e escolher 1 de 3 cartas — armas novas (chicote, varinha, machado, alho, Bíblia, raio) ou passivas. Pegar a mesma arma de novo sobe o nível dela. Corações curam.",
    "Mova-se com as setas/WASD ou arraste o dedo/mouse como um analógico. Para escolher a carta, toque nela ou use as teclas 1, 2 e 3. Não fique parado: circule a horda e junte os cristais!"],
  create(api) {
    const x = api.ctx, W = 480, H = 640, D = api.D;
    let p, wl, pl, bullets, axes, enemies, gems, hearts, chests, parts, pops, bolts, t, kills, xp, level, need, spawnT, st, opts, keys, joy, ang, over, endT, tm, cds, eliteT, face;
    const score = () => kills * 10 + level * 50 + Math.floor(t) * 5;
    const hudAll = () => { api.hud(0, fmtT(t)); api.hud(1, level); api.hud(2, score()); };
    const cam = () => ({ x: p.x - W / 2, y: p.y - H / 2 });
    const init = () => {
      p = { x: 0, y: 0, hp: 100, max: 100, sp: 165, r: 13, inv: 0 };
      wl = { whip: 1, wand: 0, axe: 0, garlic: 0, bible: 0, bolt: 0 };
      pl = { spd: 0, hp: 0, magnet: 0, armor: 0, regen: 0, might: 0 };
      bullets = []; axes = []; enemies = []; gems = []; hearts = []; chests = []; parts = []; pops = []; bolts = [];
      t = 0; kills = 0; xp = 0; level = 1; need = 5; spawnT = .6; st = "play"; opts = []; keys = {}; joy = null;
      ang = 0; over = false; endT = 0; tm = 0; cds = { whip: .4, wand: .3, axe: 1, bolt: 1.6 }; eliteT = 30; face = 1; hudAll();
    };
    const dmgMul = () => 1 + .2 * pl.might;
    const ETYPES = {
      w: { hp: 3, sp: 55, r: 12, dmg: 8, col: "#65a30d", icon: "🧟" },
      r: { hp: 2, sp: 102, r: 10, dmg: 6, col: "#f97316", icon: "🦇" },
      t: { hp: 14, sp: 40, r: 18, dmg: 14, col: "#7c3aed", icon: "👹" },
      elite: { hp: 160, sp: 46, r: 30, dmg: 20, col: "#dc2626", icon: "👺" }
    };
    const spawn = elite => {
      const a = Math.random() * PI * 2, dist = 430 + Math.random() * 60;
      const prog = t / D.T, r = Math.random();
      let type = elite ? "elite" : "w";
      if (!elite) { if (t > 50 && r < .08 + prog * .16) type = "t"; else if (t > 18 && r < .4) type = "r"; }
      const T = ETYPES[type], hp = Math.ceil(T.hp * D.hpMul * (1 + t / 75));
      enemies.push({ x: p.x + Math.cos(a) * dist, y: p.y + Math.sin(a) * dist, type, ...T, hp, mhp: hp, sp: T.sp * D.spd * (1 + prog * .25), bc: 0, gc: 0, flash: 0, kx: 0, ky: 0 });
    };
    const allCards = () => WEAPONS.map(w => ({ ...w, kind: "w", lv: wl[w.id] }))
      .concat(PASSIVES.map(w => ({ ...w, kind: "p", lv: pl[w.id] })))
      .filter(c => c.lv < 5);
    const levelUp = () => {
      st = "choose"; joy = null; keys = {}; // solta o analógico: era o bug ao upar
      const pool = allCards();
      opts = pool.sort(() => Math.random() - .5).slice(0, 3);
      if (!opts.length) { p.hp = Math.min(p.max, p.hp + 30); st = "play"; return; }
      sfx(800, .25);
    };
    const pick = i => {
      const o = opts[i]; if (!o) return;
      if (o.kind === "w") wl[o.id]++; else { pl[o.id]++;
        if (o.id === "spd") p.sp *= 1.12;
        if (o.id === "hp") { p.max += 25; p.hp = Math.min(p.max, p.hp + 25); } }
      st = "play"; joy = null; keys = {};
      pops.push({ x: p.x, y: p.y - 34, t: 0, text: o.icon + " " + o.n + " Nv." + (o.lv + 1) + "!", col: "#fde047" });
      sfx(880, .15);
    };
    const hurt = e => {
      const d = Math.max(1, e.dmg - 2 * pl.armor);
      p.hp -= d; p.inv = .6; sfx(130, .1);
      pops.push({ x: p.x, y: p.y - 24, t: 0, text: "-" + d, col: "#fb7185" });
      for (let k = 0; k < 6; k++) parts.push({ x: p.x, y: p.y, vx: rnd(-120, 120), vy: rnd(-120, 120), l: .4, c: "#fb7185" });
    };
    const hitEnemy = (e, dmg, kx, ky) => {
      if (e.hp <= 0) return;
      e.hp -= dmg; e.flash = .08; e.kx += kx || 0; e.ky += ky || 0;
      pops.push({ x: e.x + rnd(-6, 6), y: e.y - e.r - 4, t: 0, text: Math.round(dmg), col: "#fff" });
    };
    init();
    return {
      start() { init(); api.msg(""); },
      idle() { init(); },
      dbg: () => ({ p, enemies, gems, t, st, level, hp: p.hp, opts, joy, wl, pl, kills,
        giveXp(n) { xp += n; }, forceLevel() { level++; levelUp(); } }),
      ptr(type, px, py) {
        if (type === "up") { joy = null; return; }
        if (st === "choose") { if (type === "down") { const i = Math.floor((py - 170) / 130); if (i >= 0 && i < 3 && px > 40 && px < 440) pick(i); } return; }
        if (type === "down") joy = { sx: px, sy: py, dx: 0, dy: 0 };
        else if (type === "move" && joy) { const dx = px - joy.sx, dy = py - joy.sy, l = hypot(dx, dy), m = Math.min(1, l / 50); joy.dx = l ? dx / l * m : 0; joy.dy = l ? dy / l * m : 0; }
      },
      key(e, down) {
        const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
        if (st === "choose") { if (down && "123".includes(k)) { pick(+k - 1); return true; } return false; }
        if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "a", "d", "w", "s"].includes(k)) { keys[k] = down; return true; } return false;
      },
      update(dt) {
        tm += dt; pops.forEach(q => { q.t += dt; }); pops = pops.filter(q => q.t < 1.1);
        parts.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; q.l -= dt; }); parts = parts.filter(q => q.l > 0);
        bolts.forEach(b => { b.t -= dt; }); bolts = bolts.filter(b => b.t > 0);
        if (over) { endT += dt; if (endT > 1) { const win = t >= D.T, sc = score() + (win ? 500 : 0); api.finish(sc, win ? "win" : "loss", { title: win ? "SOBREVIVENTE! 🏆" : "VOCÊ CAIU", lines: ["Tempo: " + fmtT(t) + " de " + fmtT(D.T), "Inimigos derrotados: " + kills + "  •  Nível " + level] }); } return; }
        if (st === "choose") return;
        t += dt; p.inv = Math.max(0, p.inv - dt);
        if (pl.regen) p.hp = Math.min(p.max, p.hp + pl.regen * .9 * dt);
        let ax = (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0),
            ay = (keys.ArrowDown || keys.s ? 1 : 0) - (keys.ArrowUp || keys.w ? 1 : 0);
        if (joy) { ax += joy.dx; ay += joy.dy; }
        const al = hypot(ax, ay); if (al > 1) { ax /= al; ay /= al; }
        if (ax) face = ax > 0 ? 1 : -1;
        p.x += ax * p.sp * dt; p.y += ay * p.sp * dt;
        // hordas: mais e mais rápido com o tempo; elite a cada 30s
        spawnT -= dt;
        if (spawnT <= 0) { const n = 1 + Math.floor(t / 45); for (let i = 0; i < n && enemies.length < 220; i++) spawn(); spawnT = Math.max(.16, D.spawn * (1 - .65 * t / D.T)); }
        eliteT -= dt; if (eliteT <= 0) { spawn(true); eliteT = 30; api.msg("⚠️ Um elite apareceu! Derrube para ganhar o baú"); }
        ang += dt * 2.6;
        // armas
        const near = enemies.filter(e => hypot(e.x - p.x, e.y - p.y) < 460)
          .sort((a, b) => hypot(a.x - p.x, a.y - p.y) - hypot(b.x - p.x, b.y - p.y));
        if (wl.whip) { cds.whip -= dt; if (cds.whip <= 0) { cds.whip = 1.05 - wl.whip * .07;
          const range = 95 + wl.whip * 14, dmg = (2 + wl.whip) * dmgMul();
          for (const e of enemies) if (Math.abs(e.y - p.y) < 34 && Math.abs(e.x - p.x) < range) hitEnemy(e, dmg, Math.sign(e.x - p.x) * 160, 0);
          parts.push({ x: p.x, y: p.y, vx: 0, vy: 0, l: .16, c: "#fde047", whip: range }); sfx(500, .05); } }
        if (wl.wand) { cds.wand -= dt; if (cds.wand <= 0 && near.length) { cds.wand = .95 - wl.wand * .09;
          for (let i = 0; i < wl.wand; i++) { const e = near[Math.min(i, near.length - 1)], a = Math.atan2(e.y - p.y, e.x - p.x);
            bullets.push({ x: p.x, y: p.y, vx: Math.cos(a) * 540, vy: Math.sin(a) * 540, l: .9, dmg: (2 + wl.wand) * dmgMul(), pr: 0 }); }
          sfx(700, .04); } }
        if (wl.axe) { cds.axe -= dt; if (cds.axe <= 0) { cds.axe = 1.7 - wl.axe * .12;
          for (let i = 0; i < wl.axe; i++) axes.push({ x: p.x, y: p.y, vx: rnd(-190, 190), vy: -430, rot: 0, l: 1.6, dmg: (3 + wl.axe * 2) * dmgMul(), hit: new Set() });
          sfx(420, .06); } }
        if (wl.bolt) { cds.bolt -= dt; if (cds.bolt <= 0 && near.length) { cds.bolt = 2.1 - wl.bolt * .2;
          for (let i = 0; i < wl.bolt; i++) { const e = near[Math.floor(Math.random() * Math.min(near.length, 14))];
            bolts.push({ x: e.x, y: e.y, t: .22 }); hitEnemy(e, (4 + wl.bolt * 3) * dmgMul(), 0, 0); }
          sfx(1100, .08); } }
        bullets.forEach(b => { b.x += b.vx * dt; b.y += b.vy * dt; b.l -= dt; });
        axes.forEach(a => { a.vy += 760 * dt; a.x += a.vx * dt; a.y += a.vy * dt; a.rot += dt * 14; a.l -= dt; });
        const kill = e => { kills++;
          gems.push({ x: e.x, y: e.y, v: e.type === "elite" ? 10 : e.type === "t" ? 3 : 1 });
          if (e.type === "elite") chests.push({ x: e.x + 16, y: e.y });
          else if (Math.random() < .03) hearts.push({ x: e.x + 8, y: e.y });
          for (let k = 0; k < 5; k++) parts.push({ x: e.x, y: e.y, vx: rnd(-110, 110), vy: rnd(-110, 110), l: .35, c: e.col }); };
        const garlicR = 52 + wl.garlic * 13;
        for (const e of enemies) {
          const dx = p.x - e.x, dy = p.y - e.y, d = hypot(dx, dy) || 1;
          e.x += (dx / d * e.sp + e.kx) * dt; e.y += (dy / d * e.sp + e.ky) * dt;
          e.kx *= Math.pow(.001, dt); e.ky *= Math.pow(.001, dt);
          e.flash = Math.max(0, e.flash - dt); e.bc = Math.max(0, e.bc - dt); e.gc = Math.max(0, e.gc - dt);
          for (const b of bullets) if (b.l > 0 && hypot(b.x - e.x, b.y - e.y) < e.r + 5) { hitEnemy(e, b.dmg, b.vx * .25, b.vy * .25); b.l = 0; if (e.hp <= 0) break; }
          if (e.hp > 0) for (const a of axes) if (a.l > 0 && !a.hit.has(e) && hypot(a.x - e.x, a.y - e.y) < e.r + 13) { a.hit.add(e); hitEnemy(e, a.dmg, a.vx * .3, -60); if (e.hp <= 0) break; }
          if (e.hp > 0 && wl.garlic && d < garlicR && e.gc <= 0) { e.gc = .45; hitEnemy(e, (1 + wl.garlic) * dmgMul(), -dx / d * 70, -dy / d * 70); }
          if (e.hp > 0 && wl.bible && e.bc <= 0) for (let k = 0; k < wl.bible + 1; k++) { const a = ang + k * 2 * PI / (wl.bible + 1), bx = p.x + Math.cos(a) * 64, by = p.y + Math.sin(a) * 64;
            if (hypot(bx - e.x, by - e.y) < e.r + 13) { e.bc = .4; hitEnemy(e, (2 + wl.bible * 2) * dmgMul(), (e.x - p.x) * 2.4, (e.y - p.y) * 2.4); break; } }
          if (e.hp > 0 && p.inv <= 0 && d < p.r + e.r - 2) hurt(e);
        }
        for (const e of enemies) if (e.hp <= 0 && !e.dead) { e.dead = true; kill(e); }
        enemies = enemies.filter(e => !e.dead && hypot(e.x - p.x, e.y - p.y) < 900);
        bullets = bullets.filter(b => b.l > 0); axes = axes.filter(a => a.l > 0);
        const mr = 78 * (1 + .55 * pl.magnet);
        gems.forEach(g => { const d = hypot(p.x - g.x, p.y - g.y) || 1;
          if (d < mr) { g.x += (p.x - g.x) / d * 300 * dt; g.y += (p.y - g.y) / d * 300 * dt; }
          if (d < 18) g.got = true; });
        gems.filter(g => g.got).forEach(g => { xp += g.v; sfx(900, .03); });
        gems = gems.filter(g => !g.got);
        hearts.forEach(h => { if (hypot(p.x - h.x, p.y - h.y) < 20) { h.got = true; p.hp = Math.min(p.max, p.hp + 25);
          pops.push({ x: p.x, y: p.y - 24, t: 0, text: "+25", col: "#4ade80" }); sfx(700, .1); } });
        hearts = hearts.filter(h => !h.got);
        chests.forEach(c => { if (hypot(p.x - c.x, p.y - c.y) < 24) { c.got = true; levelUp(); } });
        chests = chests.filter(c => !c.got);
        if (st === "play" && xp >= need) { xp -= need; level++; need = 5 + level * 4; levelUp(); }
        hudAll();
        if (p.hp <= 0) { over = true; endT = 0; sfx(90, .5); }
        else if (t >= D.T) { over = true; endT = 0; sfx(900, .4); }
      },
      draw() {
        const c = cam(), sx = wx => wx - c.x, sy = wy => wy - c.y;
        x.fillStyle = "#141021"; x.fillRect(0, 0, W, H);
        x.strokeStyle = "rgba(167,139,250,.09)"; x.lineWidth = 1;
        const ox = -((c.x % 48) + 48) % 48, oy = -((c.y % 48) + 48) % 48;
        for (let i = ox; i < W; i += 48) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, H); x.stroke(); }
        for (let j = oy; j < H; j += 48) { x.beginPath(); x.moveTo(0, j); x.lineTo(W, j); x.stroke(); }
        // decoração do chão (determinística por célula do mundo)
        x.font = "18px sans-serif"; x.textAlign = "center";
        for (let gx = Math.floor(c.x / 160); gx < (c.x + W) / 160; gx++)
          for (let gy = Math.floor(c.y / 160); gy < (c.y + H) / 160; gy++) {
            const h = Math.abs(Math.sin(gx * 127.1 + gy * 311.7)) ;
            if (h > .55) x.fillText(h > .85 ? "🪦" : "🌿", gx * 160 + h * 90 - c.x, gy * 160 + h * 70 - c.y);
          }
        if (wl.garlic) { x.fillStyle = "rgba(74,222,128,.10)"; x.strokeStyle = "rgba(74,222,128,.35)";
          x.beginPath(); x.arc(sx(p.x), sy(p.y), 52 + wl.garlic * 13, 0, 7); x.fill(); x.stroke(); }
        gems.forEach(g => { x.fillStyle = "#38bdf8"; x.shadowColor = "#38bdf8"; x.shadowBlur = 8;
          x.beginPath(); const gx = sx(g.x), gy = sy(g.y);
          x.moveTo(gx, gy - 6); x.lineTo(gx + 5, gy); x.lineTo(gx, gy + 6); x.lineTo(gx - 5, gy); x.closePath(); x.fill(); x.shadowBlur = 0; });
        hearts.forEach(h => { x.font = "17px sans-serif"; x.fillText("❤️", sx(h.x), sy(h.y) + 6); });
        chests.forEach(ch => { x.font = "26px sans-serif"; x.shadowColor = "#facc15"; x.shadowBlur = 14;
          x.fillText("🎁", sx(ch.x), sy(ch.y) + 9); x.shadowBlur = 0; });
        enemies.forEach(e => { const ex = sx(e.x), ey = sy(e.y);
          x.fillStyle = "rgba(0,0,0,.35)"; x.beginPath(); x.ellipse(ex, ey + e.r * .85, e.r * .9, e.r * .35, 0, 0, 7); x.fill();
          x.font = (e.r * 1.9) + "px sans-serif";
          if (e.flash > 0) { x.fillStyle = "#fff"; x.beginPath(); x.arc(ex, ey, e.r, 0, 7); x.fill(); }
          x.fillText(e.icon, ex, ey + e.r * .68);
          if (e.mhp > 4 && e.hp < e.mhp) { x.fillStyle = "#111"; x.fillRect(ex - e.r, ey - e.r - 9, e.r * 2, 4);
            x.fillStyle = e.type === "elite" ? "#ef4444" : "#4ade80"; x.fillRect(ex - e.r, ey - e.r - 9, e.r * 2 * Math.max(0, e.hp) / e.mhp, 4); } });
        bolts.forEach(b => { x.strokeStyle = "#fde047"; x.lineWidth = 3; x.shadowColor = "#fde047"; x.shadowBlur = 12;
          x.beginPath(); let bx = sx(b.x), by = sy(b.y) - 190; x.moveTo(bx, by);
          for (let k = 1; k <= 4; k++) x.lineTo(bx + rnd(-14, 14), by + 190 * k / 4);
          x.lineTo(sx(b.x), sy(b.y)); x.stroke(); x.shadowBlur = 0; });
        x.fillStyle = "#c4b5fd"; x.shadowColor = "#a78bfa"; x.shadowBlur = 9;
        bullets.forEach(b => { x.beginPath(); x.arc(sx(b.x), sy(b.y), 4.5, 0, 7); x.fill(); }); x.shadowBlur = 0;
        axes.forEach(a => { x.save(); x.translate(sx(a.x), sy(a.y)); x.rotate(a.rot);
          x.font = "24px sans-serif"; x.fillText("🪓", 0, 8); x.restore(); });
        parts.forEach(q => { if (q.whip) { x.strokeStyle = "rgba(253,224,71," + (q.l / .16) + ")"; x.lineWidth = 5; x.lineCap = "round";
            x.beginPath(); x.moveTo(sx(p.x) - q.whip, sy(p.y)); x.quadraticCurveTo(sx(p.x), sy(p.y) - 26, sx(p.x) + q.whip, sy(p.y)); x.stroke(); }
          else { x.globalAlpha = Math.max(0, q.l / .4); x.fillStyle = q.c; x.fillRect(sx(q.x), sy(q.y), 3, 3); x.globalAlpha = 1; } });
        if (wl.bible) for (let k = 0; k < wl.bible + 1; k++) { const a = ang + k * 2 * PI / (wl.bible + 1);
          x.font = "22px sans-serif"; x.shadowColor = "#67e8f9"; x.shadowBlur = 10;
          x.fillText("📖", sx(p.x) + Math.cos(a) * 64, sy(p.y) + Math.sin(a) * 64 + 8); x.shadowBlur = 0; }
        if (!(p.inv > 0 && Math.floor(tm * 16) % 2)) {
          x.fillStyle = "rgba(0,0,0,.4)"; x.beginPath(); x.ellipse(sx(p.x), sy(p.y) + 15, 13, 5, 0, 0, 7); x.fill();
          x.font = "30px sans-serif"; x.shadowColor = "#22d3ee"; x.shadowBlur = 12;
          x.save(); x.translate(sx(p.x), sy(p.y)); x.scale(face, 1); x.fillText("🧛", 0, 11); x.restore(); x.shadowBlur = 0; }
        // barras: XP no topo, tempo, vida embaixo do personagem
        x.fillStyle = "rgba(2,6,23,.75)"; x.fillRect(0, 0, W, 15);
        x.fillStyle = "#38bdf8"; x.fillRect(0, 0, W * Math.min(1, xp / need), 7);
        x.fillStyle = "#475569"; x.fillRect(0, 9, W, 5);
        x.fillStyle = "#e2e8f0"; x.fillRect(0, 9, W * Math.min(1, t / D.T), 5);
        x.fillStyle = "rgba(2,6,23,.75)"; x.fillRect(sx(p.x) - 22, sy(p.y) + 20, 44, 6);
        x.fillStyle = p.hp > p.max * .3 ? "#4ade80" : "#fb7185";
        x.fillRect(sx(p.x) - 22, sy(p.y) + 20, 44 * Math.max(0, p.hp) / p.max, 6);
        // armas equipadas
        x.textAlign = "left"; x.font = "17px sans-serif";
        let ix = 8; for (const w of WEAPONS) if (wl[w.id]) { x.fillText(w.icon, ix, 36); x.fillStyle = "#fde047"; x.font = "900 11px sans-serif"; x.fillText(wl[w.id], ix + 15, 38); x.font = "17px sans-serif"; ix += 34; }
        if (joy) { x.strokeStyle = "rgba(255,255,255,.3)"; x.lineWidth = 2;
          x.beginPath(); x.arc(joy.sx, joy.sy, 50, 0, 7); x.stroke();
          x.fillStyle = "rgba(255,255,255,.35)"; x.beginPath(); x.arc(joy.sx + joy.dx * 50, joy.sy + joy.dy * 50, 15, 0, 7); x.fill(); }
        pops.forEach(q => pop(x, { ...q, x: sx(q.x), y: sy(q.y) }, false));
        if (st === "choose") {
          x.fillStyle = "rgba(2,6,23,.85)"; x.fillRect(0, 0, W, H);
          x.fillStyle = "#fde047"; x.font = "900 28px sans-serif"; x.textAlign = "center";
          x.fillText("⭐ NÍVEL " + level + "! Escolha:", W / 2, 130);
          opts.forEach((o, i) => { const y = 170 + i * 130;
            x.fillStyle = "#1b1430"; x.strokeStyle = o.kind === "w" ? "#a78bfa" : "#4ade80"; x.lineWidth = 3;
            x.beginPath(); x.roundRect(40, y, 400, 108, 14); x.fill(); x.stroke();
            x.font = "40px sans-serif"; x.fillText(o.icon, 92, y + 68);
            x.textAlign = "left"; x.fillStyle = "#fff"; x.font = "900 21px sans-serif";
            x.fillText(o.n + (o.lv ? "  Nv." + o.lv + " → " + (o.lv + 1) : "  NOVO!"), 132, y + 44);
            x.fillStyle = "#cbd5e1"; x.font = "600 15px sans-serif"; x.fillText(o.d, 132, y + 76);
            x.textAlign = "center"; });
          x.textAlign = "left";
        }
      }
    };
  }
});

/* ═══════════ núcleo do Tango (gerador, solucionador e regras) ═══════════ */
/*TANGO-BEGIN*/
// Tango (Sol e Lua) 6x6: 1 = sol, 2 = lua, 0 = vazio. Regras: 3 de cada por linha/coluna, nunca 3 iguais seguidos e
// sinais "=" (iguais) / "x" (opostos) entre casas vizinhas.
const TN = 6;
const tgNeighbors = (() => { const n = []; for (let i = 0; i < TN * TN; i++) { const r = i / TN | 0, c = i % TN; n.push({ r, c }); } return n; })();
// verifica se colocar g[i] (já preenchido) é compatível com o resto (parcial)
const tgOkAt = (g, i, E) => {
  const r = i / TN | 0, c = i % TN, v = g[i];
  let sr = 0, sc = 0; for (let k = 0; k < TN; k++) { if (g[r * TN + k] === v) sr++; if (g[k * TN + c] === v) sc++; }
  if (sr > TN / 2 || sc > TN / 2) return false;
  for (let d = -2; d <= 0; d++) { // três seguidos na linha
    const c0 = c + d; if (c0 >= 0 && c0 + 2 < TN) { const a = g[r * TN + c0], b = g[r * TN + c0 + 1], e = g[r * TN + c0 + 2]; if (a && a === b && b === e) return false; }
    const r0 = r + d; if (r0 >= 0 && r0 + 2 < TN) { const a = g[r0 * TN + c], b = g[(r0 + 1) * TN + c], e = g[(r0 + 2) * TN + c]; if (a && a === b && b === e) return false; }
  }
  for (const q of E) { if (q.a === i || q.b === i) { const o = g[q.a === i ? q.b : q.a]; if (o && ((q.t === "=" && o !== v) || (q.t === "x" && o === v))) return false; } }
  return true;
};
const tgCount = (g0, E, limit = 2) => { // conta soluções (até 'limit')
  const g = g0.slice(); let n = 0;
  const rec = () => {
    if (n >= limit) return; let bi = -1, bo = 3, bv = null;
    for (let i = 0; i < g.length; i++) { if (g[i]) continue; const o = []; for (const v of [1, 2]) { g[i] = v; if (tgOkAt(g, i, E)) o.push(v); g[i] = 0; } if (o.length < bo) { bo = o.length; bi = i; bv = o; if (bo === 0) return; if (bo === 1) break; } }
    if (bi < 0) { n++; return; }
    for (const v of bv) { g[bi] = v; rec(); g[bi] = 0; if (n >= limit) return; }
  };
  for (let i = 0; i < g.length; i++) if (g[i] && !tgOkAt(g, i, E)) return 0;
  rec(); return n;
};
const tgFull = () => { // solução completa aleatória
  for (let tries = 0; tries < 50; tries++) {
    const g = Array(TN * TN).fill(0); const order = [...g.keys()];
    const rec = k => { if (k === g.length) return true; const i = order[k], vs = Math.random() < .5 ? [1, 2] : [2, 1]; for (const v of vs) { g[i] = v; if (tgOkAt(g, i, [])) { if (rec(k + 1)) return true; } g[i] = 0; } return false; };
    if (rec(0)) return g;
  } return null;
};
// level: 0 fácil (mais dicas), 1 normal, 2 difícil (mínimo possível)
const tgGenerate = level => {
  const sol = tgFull(), target = [20, 14, 0][level];
  const E = []; for (let r = 0; r < TN; r++) for (let c = 0; c < TN; c++) { const i = r * TN + c; if (c + 1 < TN) E.push({ a: i, b: i + 1, t: sol[i] === sol[i + 1] ? "=" : "x" }); if (r + 1 < TN) E.push({ a: i, b: i + TN, t: sol[i] === sol[i + TN] ? "=" : "x" }); }
  const hints = [...sol.keys()].map(i => ({ k: "c", i })).concat(E.map((e, j) => ({ k: "e", j }))).sort(() => Math.random() - .5);
  let curG = sol.slice(), curE = E.slice(), total = hints.length;
  const alive = new Set(hints.map((h, n) => n));
  for (let n = 0; n < hints.length && total > target; n++) {
    const h = hints[n]; let g2 = curG, E2 = curE;
    if (h.k === "c") { g2 = curG.slice(); g2[h.i] = 0; } else { E2 = curE.filter(e => e !== E[h.j]); }
    if (tgCount(g2, E2, 2) === 1) { curG = g2; curE = E2; total--; }
  }
  const givens = []; curG.forEach((v, i) => { if (v) givens.push(i); });
  return { sol, g: curG, edges: curE, hints: givens.length + curE.length };
};
// casas que violam regras (para destacar em vermelho)
const tgViolations = (g, E) => {
  const bad = new Set();
  for (let r = 0; r < TN; r++) for (let c = 0; c < TN; c++) {
    const i = r * TN + c, v = g[i]; if (!v) continue;
    if (c + 2 < TN && g[i + 1] === v && g[i + 2] === v) { bad.add(i); bad.add(i + 1); bad.add(i + 2); }
    if (r + 2 < TN && g[i + TN] === v && g[i + 2 * TN] === v) { bad.add(i); bad.add(i + TN); bad.add(i + 2 * TN); }
  }
  for (let r = 0; r < TN; r++) { for (const v of [1, 2]) { let n = 0; for (let c = 0; c < TN; c++) if (g[r * TN + c] === v) n++; if (n > TN / 2) for (let c = 0; c < TN; c++) if (g[r * TN + c] === v) bad.add(r * TN + c); } }
  for (let c = 0; c < TN; c++) { for (const v of [1, 2]) { let n = 0; for (let r = 0; r < TN; r++) if (g[r * TN + c] === v) n++; if (n > TN / 2) for (let r = 0; r < TN; r++) if (g[r * TN + c] === v) bad.add(r * TN + c); } }
  for (const q of E) { const a = g[q.a], b = g[q.b]; if (a && b && ((q.t === "=" && a !== b) || (q.t === "x" && a === b))) { bad.add(q.a); bad.add(q.b); } }
  return bad;
};
/*TANGO-END*/

/* ═══════════ 3) TANGO (SOL E LUA) ═══════════ */
const tango = arcade({
  id: "tango", title: "Tango", W: 480, H: 640, def: "Normal",
  hud: [["ERROS", "0"], ["TEMPO", "0:00"], ["CASAS", "0/36"]],
  diffs: { "Fácil": { lv: 0 }, "Normal": { lv: 1 }, "Difícil": { lv: 2 } },
  instr: ["Preencha a grade 6×6 com Sóis ☀ e Luas ☾ seguindo as regras: cada linha e cada coluna tem exatamente 3 sóis e 3 luas; nunca pode haver mais de 2 símbolos iguais seguidos (na linha ou na coluna).",
    "Os sinais entre duas casas vizinhas mandam: = significa que as duas casas são iguais e × significa que são diferentes. Casas escuras já vêm preenchidas e não podem ser mudadas. Todo puzzle tem uma única solução e é novo a cada partida.",
    "Mouse/toque: cada toque na casa alterna vazio → sol → lua → vazio. Teclado: setas movem o cursor, 1 = sol, 2 = lua, 0 ou Backspace = limpar, Espaço/Enter alterna. Casas que quebram uma regra ficam em vermelho e cada erro desconta 3 pontos (erros ilimitados). Fácil, Normal e Difícil mudam a quantidade de dicas."],
  create(api) {
    const x = api.ctx, W = 480, H = 640, D = api.D, OX = 30, OY = 150, CS = 70;
    let P, g, locked, errors, tm, sel, pops, bad, done, pend;
    const hudAll = () => { api.hud(0, errors); api.hud(1, fmtT(tm)); api.hud(2, g.filter(Boolean).length + "/36"); };
    const init = () => { P = tgGenerate(D.lv); g = P.g.slice(); locked = g.map(v => !!v); errors = 0; tm = 0; sel = -1; pops = []; done = false; pend = null; bad = tgViolations(g, P.edges); hudAll(); };
    const setCell = (i, v) => {
      if (locked[i] || done) return; g[i] = v; bad = tgViolations(g, P.edges);
      pend = v && bad.has(i) ? { i, v, t: tm } : null; // o erro só conta se a casa continuar errada depois de um instante (dá tempo de tocar 2x para chegar na lua)
      sfx(v === 1 ? 600 : v === 2 ? 480 : 300, .05); hudAll();
      if (g.every(Boolean) && bad.size === 0) { done = true; const sec = Math.floor(tm), sc = Math.max(100, 1000 - sec * 2 - errors * 3); sfx(900, .3); setTimeout(() => api.finish(sc, "win", { title: "TANGO RESOLVIDO!", lines: ["Tempo: " + fmtT(tm) + "  •  Erros: " + errors, "Pontos: 1000 − 2 por segundo − 3 por erro"] }), 600); }
    };
    init();
    return {
      start() { init(); api.msg(""); },
      idle() { init(); },
      dbg: () => ({ sol: P.sol, g, locked, edges: P.edges, done, errors }),
      ptr(type, px, py) { if (type !== "down") return; const c = Math.floor((px - OX) / CS), r = Math.floor((py - OY) / CS); if (c < 0 || r < 0 || c >= TN || r >= TN) return; const i = r * TN + c; sel = i; setCell(i, (g[i] + 1) % 3); },
      key(e, down) {
        if (!down) return false; const k = e.key; if (sel < 0) sel = 0;
        if (k === "ArrowLeft") sel = sel % TN === 0 ? sel + TN - 1 : sel - 1; if (k === "ArrowRight") sel = sel % TN === TN - 1 ? sel - TN + 1 : sel + 1; if (k === "ArrowUp") sel = (sel + 30) % 36; if (k === "ArrowDown") sel = (sel + 6) % 36;
        if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(k)) return true;
        if (k === "1") { setCell(sel, 1); return true; } if (k === "2") { setCell(sel, 2); return true; } if (k === "0" || k === "Backspace" || k === "Delete") { setCell(sel, 0); return true; }
        if (k === " " || k === "Enter") { setCell(sel, (g[sel] + 1) % 3); return true; } return false;
      },
      update(dt) { if (!done) tm += dt; if (pend && tm - pend.t > .8) { if (g[pend.i] === pend.v && bad.has(pend.i)) { errors++; pops.push({ x: OX + (pend.i % TN) * CS + CS / 2, y: OY + (pend.i / TN | 0) * CS, t: 0, text: "−3", col: "#fb7185" }); sfx(130, .12); hudAll(); } pend = null; } pops.forEach(p => { p.t += dt; }); pops = pops.filter(p => p.t < 1.1); if (!done) api.hud(1, fmtT(tm)); },
      draw() {
        let gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#0b1030"); gr.addColorStop(1, "#1a0b3b"); x.fillStyle = gr; x.fillRect(0, 0, W, H);
        x.fillStyle = "#e2e8f0"; x.font = "800 20px sans-serif"; x.textAlign = "center"; x.fillText("3 ☀ e 3 ☾ por linha e coluna", W / 2, 62); x.font = "600 14px sans-serif"; x.fillStyle = "#94a3b8"; x.fillText("No máximo 2 iguais seguidos   •   = iguais   •   × diferentes", W / 2, 92); x.textAlign = "left";
        x.fillStyle = "#0f172a"; x.beginPath(); x.roundRect(OX - 8, OY - 8, CS * TN + 16, CS * TN + 16, 16); x.fill();
        for (let i = 0; i < 36; i++) {
          const cx = OX + (i % TN) * CS, cy = OY + (i / TN | 0) * CS, v = g[i], b = bad.has(i);
          x.fillStyle = b ? "#4c1019" : locked[i] ? "#243049" : "#16213a"; x.strokeStyle = b ? "#fb7185" : i === sel ? "#38bdf8" : "#334155"; x.lineWidth = b || i === sel ? 3 : 1.5; x.beginPath(); x.roundRect(cx + 3, cy + 3, CS - 6, CS - 6, 10); x.fill(); x.stroke();
          const mx = cx + CS / 2, my = cy + CS / 2, al = locked[i] ? .75 : 1;
          if (v === 1) { x.globalAlpha = al; x.fillStyle = "#fb923c"; x.shadowColor = "#fb923c"; x.shadowBlur = 10; x.beginPath(); x.arc(mx, my, 14, 0, 7); x.fill(); x.strokeStyle = "#fb923c"; x.lineWidth = 3; x.lineCap = "round"; for (let k = 0; k < 8; k++) { const a = k * PI / 4; x.beginPath(); x.moveTo(mx + Math.cos(a) * 19, my + Math.sin(a) * 19); x.lineTo(mx + Math.cos(a) * 25, my + Math.sin(a) * 25); x.stroke(); } x.shadowBlur = 0; x.globalAlpha = 1; }
          else if (v === 2) { x.globalAlpha = al; x.fillStyle = "#93c5fd"; x.shadowColor = "#93c5fd"; x.shadowBlur = 10; x.beginPath(); x.arc(mx, my, 20, 0, 7); x.fill(); x.shadowBlur = 0; x.fillStyle = b ? "#4c1019" : locked[i] ? "#243049" : "#16213a"; x.beginPath(); x.arc(mx + 9, my - 6, 17, 0, 7); x.fill(); x.globalAlpha = 1; }
        }
        P.edges.forEach(e => { const ax = OX + (e.a % TN) * CS + CS / 2, ay = OY + (e.a / TN | 0) * CS + CS / 2, bx = OX + (e.b % TN) * CS + CS / 2, by = OY + (e.b / TN | 0) * CS + CS / 2, mx = (ax + bx) / 2, my = (ay + by) / 2; const viol = bad.has(e.a) && bad.has(e.b) && g[e.a] && g[e.b] && ((e.t === "=") !== (g[e.a] === g[e.b])); x.fillStyle = "#0b1220"; x.strokeStyle = viol ? "#fb7185" : "#94a3b8"; x.lineWidth = 2; x.beginPath(); x.arc(mx, my, 11, 0, 7); x.fill(); x.stroke(); x.fillStyle = viol ? "#fb7185" : "#e2e8f0"; x.font = "900 17px sans-serif"; x.textAlign = "center"; x.fillText(e.t === "=" ? "=" : "×", mx, my + 6); x.textAlign = "left"; });
        pops.forEach(p => pop(x, p, true));
      }
    };
  }
});

/* ═══════════ integração com o portal ═══════════ */
const NEW = [
  { id: "asteroids", name: "Asteroids", desc: "Pilote no espaço e destrua os asteroides.", icon: "☄️", color: "#94a3b8", tint: "#94a3b820", cat: "Ação" },
  { id: "survival", name: "Sobrevivência", desc: "Aguente as hordas e evolua suas armas.", icon: "🧟", color: "#65a30d", tint: "#65a30d20", cat: "Ação" },
  { id: "tango", name: "Tango", desc: "O jogo do Sol e da Lua: complete a grade.", icon: "🌗", color: "#fb923c", tint: "#fb923c20", cat: "Lógica" }
];
NEW.forEach(g => { if (!A.catalog.some(q => q.id === g.id)) A.catalog.push(g); });
const mine = { asteroids, survival, tango }, L1 = A.launch;
A.launch = (id, root, end) => mine[id] ? (A.stop(), mine[id](root, end)) : L1(id, root, end);
})();
