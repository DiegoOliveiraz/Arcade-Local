/* Arcade Local — Lote 6.1: Ritmo (estilo Friday Night Funkin' / piano de teclas).
   Usa o framework de games2.js (window.ArcadeKit): tela inicial, Pausar/Continuar, Reiniciar, resultado e recorde.
   A música é sintetizada pelo próprio navegador (nada para baixar) e roda sempre offline. */
(() => {
const K = window.ArcadeKit, A = window.ArcadeGames;
if (!K || !A) return;
const { arcade, sfx, clamp, rnd } = K;
const PI = Math.PI;
/*RH-BEGIN*/
// Gerador de fases do jogo de ritmo (determinístico por semente). t em segundos; lane 0..3; dur > 0 = nota longa.
const lcg = seed => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const RSCALE = [220, 261.63, 293.66, 329.63, 392, 440, 523.25, 587.33]; // lá menor pentatônica
const RROOT = [110, 87.31, 130.81, 98]; // Am F C G
const RPAT = [
  [ // fácil
    [[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 0], [1, 0], [2, 0], [2.5, 0], [3, 0]], [[0, 0], [1.5, 0], [2, 0], [3, 0]], [[0, 0], [2, 0], [3, 0]], [[0, 0], [1, 1], [3, 0]]
  ], [ // normal
    [[0, 0], [.5, 0], [1, 0], [2, 0], [2.5, 0], [3, 0]], [[0, 0], [1, 0], [1.5, 0], [2, 0], [3, 0], [3.5, 0]], [[0, 0], [.5, 0], [1, 0], [1.5, 0], [2, 0], [3, 0]], [[0, 0], [1, 0], [2, 0], [2.5, 0], [3, 0], [3.5, 0]], [[0, 0], [1, 1.5], [3, 0]], [[0, 1], [2, 0], [2.5, 0], [3, 0]]
  ], [ // difícil
    [[0, 0], [.5, 0], [.75, 0], [1, 0], [1.5, 0], [2, 0], [2.25, 0], [2.5, 0], [3, 0], [3.5, 0], [3.75, 0]], [[0, 0], [.5, 0], [1, 0], [1.25, 0], [1.5, 0], [2, 0], [2.5, 0], [2.75, 0], [3, 0], [3.5, 0]],
    [[0, 1.5], [2, 0], [2.5, 0], [3, 0], [3.5, 0]], [[0, 0], [.5, 0], [1, 1], [2, 0], [2.5, 0], [3, 0], [3.5, 0]]
  ]
];
const rhChart = (k, bpm, bars, seed, scale = RSCALE) => {
  const r = lcg(seed), beat = 60 / bpm, lead = 4, notes = [], busy = [0, 0, 0, 0]; let idx = 3, lastLane = -1, run = 0;
  const dbl = [0, .1, .26][k];
  for (let b = 2; b < bars; b++) { // os 2 primeiros compassos ficam livres para a contagem e a introdução
    const pats = RPAT[k], pat = (b % 8 === 7 ? pats[0] : pats[Math.floor(r() * pats.length)]);
    for (const [off, hold] of pat) {
      const t = (lead + b * 4 + off) * beat;
      idx = Math.max(0, Math.min(7, idx + [-2, -1, -1, 0, 1, 1, 2][Math.floor(r() * 7)]));
      let lane = idx >> 1; if (lane === lastLane && run >= 2) { lane = (lane + (r() < .5 ? 1 : 3)) % 4; run = 0; }
      for (let tries = 0; tries < 4 && busy[lane] > t - .05; tries++) lane = (lane + 1) % 4; // não cai em cima de uma nota longa
      if (busy[lane] > t - .05) continue;
      run = lane === lastLane ? run + 1 : 1; lastLane = lane;
      const dur = hold ? hold * beat : 0; if (dur) busy[lane] = t + dur + .1;
      notes.push({ t, lane, dur, pitch: scale[idx], hit: false, miss: false, holding: false, done: false });
      if (!hold && Number.isInteger(off) && r() < dbl) { // acorde: segunda nota em outra pista ao mesmo tempo
        let l2 = (lane + 1 + Math.floor(r() * 3)) % 4; if (busy[l2] <= t - .05) notes.push({ t, lane: l2, dur: 0, pitch: scale[Math.max(0, idx - 2)], hit: false, miss: false, holding: false, done: false });
      }
    }
  }
  notes.sort((a, c) => a.t - c.t || a.lane - c.lane);
  return { notes, beat, lead, end: Math.max(...notes.map(n => n.t + n.dur)) + 1.5 };
};
/*RH-END*/

/* ═══════════ JOGO: RITMO ═══════════ */
const RLC = ["#c24b99", "#22d3ee", "#4ade80", "#f9393f"], RKEYS = { ArrowLeft: 0, d: 0, ArrowDown: 1, f: 1, ArrowUp: 2, j: 2, ArrowRight: 3, k: 3 };
const RSONGS = [
  { name: "Aurora", dbpm: -8, hue: 265, wave: "triangle", seed: 0, scale: RSCALE, roots: RROOT },
  { name: "Neon Rush", dbpm: 0, hue: 190, wave: "square", seed: 101, scale: [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25], roots: [130.81, 98, 110, 87.31] },
  { name: "Overdrive", dbpm: 6, hue: 350, wave: "sawtooth", seed: 202, scale: [293.66, 349.23, 392, 440, 523.25, 587.33, 698.46, 783.99], roots: [146.83, 116.54, 87.31, 130.81] },
  { name: "Cidade Neon", dbpm: -2, hue: 150, wave: "triangle", seed: 303, scale: [329.63, 392, 440, 493.88, 587.33, 659.25, 783.99, 880], roots: [82.41, 130.81, 98, 146.83] },
  { name: "Funk da Madrugada", dbpm: 2, hue: 45, wave: "square", seed: 404, scale: [392, 466.16, 523.25, 587.33, 698.46, 783.99, 932.33, 1046.5], roots: [98, 77.78, 116.54, 87.31] },
  { name: "Pixel Heart", dbpm: -12, hue: 320, wave: "triangle", seed: 505, scale: [349.23, 392, 440, 523.25, 587.33, 698.46, 783.99, 880], roots: [87.31, 130.81, 146.83, 116.54] },
  { name: "Bopeebo (estilo FNF)", dbpm: -20, hue: 280, wave: "square", seed: 606, scale: [261.63,311.13,349.23,392,466.16,523.25,622.25,698.46], roots: [130.81,103.83,87.31,98] },
  { name: "Fresh (estilo FNF)", dbpm: -10, hue: 200, wave: "square", seed: 707, scale: [293.66,349.23,392,440,523.25,587.33,698.46,783.99], roots: [146.83,116.54,98,110] },
  { name: "Dadbattle (estilo FNF)", dbpm: 0, hue: 0, wave: "sawtooth", seed: 808, scale: [246.94,293.66,329.63,392,493.88,587.33,659.25,783.99], roots: [123.47,98,82.41,110] },
  { name: "Spookeez (estilo FNF)", dbpm: 10, hue: 120, wave: "triangle", seed: 909, scale: [220,261.63,311.13,349.23,440,523.25,622.25,698.46], roots: [110,87.31,73.42,98] },
  { name: "South (estilo FNF)", dbpm: 8, hue: 160, wave: "square", seed: 1010, scale: [233.08,277.18,311.13,370,466.16,554.37,622.25,740], roots: [116.54,92.5,77.78,103.83] },
  { name: "Pico (estilo FNF)", dbpm: 18, hue: 90, wave: "sawtooth", seed: 1111, scale: [329.63,392,440,493.88,659.25,783.99,880,987.77], roots: [164.81,130.81,110,123.47] },
  { name: "Philly (estilo FNF)", dbpm: 12, hue: 320, wave: "square", seed: 1212, scale: [261.63,293.66,349.23,392,523.25,587.33,698.46,783.99], roots: [130.81,98,116.54,87.31] },
  { name: "Blammed (estilo FNF)", dbpm: 16, hue: 260, wave: "sawtooth", seed: 1313, scale: [277.18,329.63,370,440,554.37,659.25,740,880], roots: [138.59,110,92.5,123.47] },
  { name: "Satin Panties (estilo FNF)", dbpm: 4, hue: 340, wave: "triangle", seed: 1414, scale: [311.13,370,415.3,466.16,622.25,740,830.61,932.33], roots: [155.56,123.47,103.83,116.54] },
  { name: "High (estilo FNF)", dbpm: 6, hue: 180, wave: "square", seed: 1515, scale: [329.63,370,440,493.88,659.25,740,880,987.77], roots: [164.81,123.47,110,146.83] },
  { name: "M.I.L.F (estilo FNF)", dbpm: 24, hue: 30, wave: "sawtooth", seed: 1616, scale: [349.23,415.3,466.16,523.25,698.46,830.61,932.33,1046.5], roots: [174.61,138.59,116.54,130.81] },
  { name: "Cocoa (estilo FNF)", dbpm: 2, hue: 20, wave: "triangle", seed: 1717, scale: [261.63,311.13,349.23,415.3,523.25,622.25,698.46,830.61], roots: [130.81,103.83,87.31,98] },
  { name: "Eggnog (estilo FNF)", dbpm: 4, hue: 140, wave: "square", seed: 1818, scale: [293.66,349.23,392,466.16,587.33,698.46,783.99,932.33], roots: [146.83,116.54,98,110] },
  { name: "Senpai (estilo FNF)", dbpm: 14, hue: 300, wave: "triangle", seed: 1919, scale: [392,440,493.88,587.33,783.99,880,987.77,1174.66], roots: [196,146.83,123.47,164.81] },
  { name: "Roses (estilo FNF)", dbpm: 18, hue: 350, wave: "sawtooth", seed: 2020, scale: [329.63,392,440,523.25,659.25,783.99,880,1046.5], roots: [164.81,130.81,110,146.83] },
  { name: "Thorns (estilo FNF)", dbpm: 22, hue: 270, wave: "sawtooth", seed: 2121, scale: [246.94,293.66,349.23,392,493.88,587.33,698.46,783.99], roots: [123.47,98,82.41,110] },
];
const RSTAGES=[["Palco Neon","🎤","🌃"],["Cidade","🎧","🏙️"],["Fogo","🔥","🌋"],["Neon","💜","🌆"],["Madrugada","🌙","🌃"],["Coração","💖","✨"],["Palco do Pai","😈","🎭"],["Palco do Pai","😈","🎭"],["Batalha do Pai","👹","🔥"],["Mansão Assombrada","🎃","🏚️"],["Mansão","👻","🌕"],["Beco do Pico","🔫","🏙️"],["Trem","🚂","🌆"],["Trem","🚂","💥"],["Limousine","💋","🚗"],["Limousine","💄","🌇"],["Limousine","👩","🚗"],["Shopping de Natal","🎄","🛍️"],["Shopping de Natal","🎅","🎁"],["Escola Pixel","🌸","🏫"],["Escola Pixel","💢","🏫"],["Escola Sombria","👁️","🌑"]];
const rhythm = arcade({
  id: "rhythm", title: "Ritmo", W: 480, H: 640, def: "Normal",
  hud: [["COMBO", "0"], ["PRECISÃO", "100%"], ["PONTOS", "0"]],
  songs: RSONGS,
  diffs: {
    "Fácil": { k: 0, bpm: 96, bars: 24, speed: 300, miss: 4, seed: 11 },
    "Normal": { k: 1, bpm: 120, bars: 32, speed: 380, miss: 7, seed: 23 },
    "Difícil": { k: 2, bpm: 132, bars: 40, speed: 440, miss: 9, seed: 37 }
  },
  instr: ["As setas descem pelas 4 pistas: aperte a tecla da pista no instante em que a seta chega na linha de baixo. Cada acerto toca uma nota da música; errar deixa a melodia falhada. Notas longas (com cauda) pedem que você segure até o fim.",
    "Perfeito, Ótimo ou Bom conforme o tempo do acerto. Combos aumentam a pontuação (até ×4). Cada erro tira vida da barra de baixo: se ela zerar, a música termina. Chegue ao fim da música para vencer!",
    "Escolha a música na tela inicial (são 22, cada uma com seu ritmo e melodia) e troque quando quiser pelo PAUSADO. Teclado: D F J K ou as setas ← ↓ ↑ → (uma tecla por pista). Mouse/toque: toque diretamente na pista (dá para tocar várias ao mesmo tempo no celular). A música e as pistas param quando você pausa."],
  create(api) {
    const x = api.ctx, W = 480, H = 640, D = api.D, SONG = RSONGS[api.song || 0], BPM = D.bpm + SONG.dbpm, LX = [90, 190, 290, 390], HY = 520, C = rhChart(D.k, BPM, D.bars, D.seed + SONG.seed, SONG.scale), BEAT = C.beat;
    let notes, songT, perfT, health, score, combo, maxCombo, cnt, judged, accSum, keys, flash, pops, lastE, shake, lastDir, dirT, endT, over, tm, ptrLanes;
    const nowT = () => songT + Math.min(.05, (performance.now() - perfT) / 1000);
    const acc = () => judged ? accSum / judged * 100 : 100;
    const mult = () => Math.min(4, 1 + Math.floor(combo / 10));
    const hudAll = () => { api.hud(0, combo); api.hud(1, Math.round(acc()) + "%"); api.hud(2, Math.round(score)); };
    const init = () => { notes = C.notes.map(n => ({ ...n })); songT = 0; perfT = performance.now(); health = 60; score = 0; combo = 0; maxCombo = 0; cnt = { P: 0, G: 0, O: 0, M: 0 }; judged = 0; accSum = 0; keys = [false, false, false, false]; flash = [0, 0, 0, 0]; pops = []; lastE = -1; shake = 0; lastDir = -1; dirT = 0; endT = 0; over = false; tm = 0; ptrLanes = []; hudAll(); };
    const say = (text, col) => pops.push({ x: W / 2, y: 400, t: 0, text, col });
    const miss = (strong) => { cnt.M++; judged++; combo = 0; health -= strong ? 4 : D.miss; shake = .18; say("ERROU", "#fb7185"); hudAll(); sfx(95, .15, "sine", .25, -30); };
    const judge = (n, d) => {
      const g = d <= .045 ? "P" : d <= .09 ? "G" : "O"; n.hit = true; cnt[g]++; judged++; accSum += g === "P" ? 1 : g === "G" ? .75 : .4;
      combo++; maxCombo = Math.max(maxCombo, combo); score += ({ P: 300, G: 200, O: 100 })[g] * mult(); health = Math.min(100, health + ({ P: 1.6, G: 1, O: .4 })[g]);
      say(g === "P" ? "PERFEITO!" : g === "G" ? "ÓTIMO" : "BOM", g === "P" ? "#fde047" : g === "G" ? "#4ade80" : "#93c5fd"); lastDir = n.lane; dirT = .35;
      sfx(n.pitch, n.dur ? Math.min(.6, n.dur) : .22, SONG.wave, SONG.wave === "triangle" ? .28 : .16); if (n.dur) n.holding = true; else n.done = true; hudAll();
    };
    const press = lane => {
      if (over) return; keys[lane] = true; flash[lane] = .14; const T = nowT(); let best = null, bd = .15;
      for (const n of notes) { if (n.t - T > .2) break; if (n.lane !== lane || n.hit || n.miss) continue; const d = Math.abs(n.t - T); if (d < bd) { bd = d; best = n; } }
      if (best) judge(best, bd);
    };
    const release = lane => { keys[lane] = false; };
    const backing = e => { // bateria, baixo e contagem regressiva, tocados no ritmo da música (param junto com o jogo)
      const bar = Math.floor(e / 8), root = SONG.roots[bar % 4];
      if (e < 8) { if (e % 2 === 0) sfx(e === 0 ? 1320 : 880, .06, "triangle", .22); return; }
      sfx(6200, .03, "square", .025);
      if (e % 8 === 0 || e % 8 === 4) sfx(150, .14, "sine", .4, -95);
      if (e % 8 === 2 || e % 8 === 6) { sfx(230, .09, "square", .09, -120); sfx(3400, .05, "square", .035); }
      if (e % 8 === 0 || e % 8 === 3 || e % 8 === 4 || e % 8 === 6) sfx(root, .24, "triangle", .3);
    };
    init();
    return {
      start() { init(); api.msg(""); },
      idle() { init(); },
      dbg: () => ({ notes, T: nowT(), health, combo, score, cnt, keys, speed: D.speed, over, maxCombo, acc: acc(), songT, song: SONG.name, bpm: BPM }),
      ptr(type, px) {
        const lane = Math.max(0, Math.min(3, Math.floor((px - 40) / 100)));
        if (type === "down") { ptrLanes.push(lane); press(lane); } else if (type === "up") { const i = ptrLanes.indexOf(lane); const l = i >= 0 ? lane : ptrLanes[ptrLanes.length - 1]; if (l !== undefined) { release(l); ptrLanes.splice(ptrLanes.indexOf(l), 1); } }
      },
      key(e, down) { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key, lane = RKEYS[k]; if (lane === undefined) return false; if (down) { if (!e.repeat) press(lane); } else release(lane); return true; },
      update(dt) {
        tm += dt; songT += dt; perfT = performance.now(); flash = flash.map(v => Math.max(0, v - dt)); shake = Math.max(0, shake - dt); dirT = Math.max(0, dirT - dt); pops.forEach(p => { p.t += dt; }); pops = pops.filter(p => p.t < 1.1);
        const e2 = Math.floor(songT / (BEAT / 2)); while (lastE < e2) { lastE++; backing(lastE); }
        if (over) { endT += dt; if (endT > 1) { const a = acc(), rank = a >= 95 ? "S" : a >= 88 ? "A" : a >= 78 ? "B" : a >= 65 ? "C" : "D", win = health > 0, fc = win && cnt.M === 0, total = score + (fc ? 1000 : 0); api.finish(total, win ? "win" : "loss", { title: win ? (fc ? "FULL COMBO!" : "MÚSICA COMPLETA!") : "VOCÊ PERDEU O RITMO", lines: ["Nota: " + rank + "  •  Precisão: " + a.toFixed(1) + "%  •  Maior combo: " + maxCombo, "Perfeitos " + cnt.P + "  •  Ótimos " + cnt.G + "  •  Bons " + cnt.O + "  •  Erros " + cnt.M] }); } return; }
        const T = songT;
        for (const n of notes) { if (n.t > T + .3) break; if (!n.hit && !n.miss && T > n.t + .14) { n.miss = true; n.done = true; miss(false); } }
        for (const n of notes) {
          if (!n.holding) continue; const end = n.t + n.dur;
          if (keys[n.lane] && T < end) score += 40 * dt * mult();
          if (T >= end - .02) { n.holding = false; n.done = true; score += 100 * mult(); say("SEGUROU!", "#fde047"); sfx(n.pitch * 2, .12, "triangle", .15); hudAll(); }
          else if (!keys[n.lane] && T < end - .14) { n.holding = false; n.done = true; n.broke = true; combo = 0; health -= 4; shake = .12; say("SOLTOU CEDO", "#fb923c"); hudAll(); }
        }
        if (health <= 0) { health = 0; over = true; endT = 0; sfx(80, .6, "sawtooth", .3, -40); return; }
        if (T > C.end) { over = true; endT = 0; sfx(880, .4, "triangle", .3); }
      },
      draw() {
        const T = nowT(), bp = (T / BEAT) % 1, pulse = Math.pow(1 - bp, 3), sx = shake > 0 ? rnd(-4, 4) : 0, sy = shake > 0 ? rnd(-4, 4) : 0;
        x.save(); x.translate(sx, sy);
        let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `hsl(${SONG.hue + pulse * 10},60%,${9 + pulse * 5}%)`); g.addColorStop(1, `hsl(${SONG.hue + 20 + pulse * 10},55%,${12 + pulse * 6}%)`); x.fillStyle = g; x.fillRect(-10, -10, W + 20, H + 20);
        x.fillStyle = `rgba(255,255,255,${.03 + pulse * .05})`; for (let i = 0; i < 4; i++) x.fillRect(LX[i] - 48, 0, 96, H);
        x.strokeStyle = "rgba(255,255,255,.12)"; x.lineWidth = 1; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(40 + i * 100, 0); x.lineTo(40 + i * 100, H); x.stroke(); }
        // personagens
        const bob = Math.sin(T / BEAT * PI * 2) * 3 * (T > 0 ? 1 : 0);
        const fig = (cx, col, dir, up) => { x.save(); x.translate(cx, 120 + bob); x.strokeStyle = col; x.lineWidth = 5; x.lineCap = "round"; x.shadowColor = col; x.shadowBlur = 10; x.beginPath(); x.arc(0, -36, 14, 0, 7); x.moveTo(0, -22); x.lineTo(0, 14); x.moveTo(0, 14); x.lineTo(-12, 40); x.moveTo(0, 14); x.lineTo(12, 40); const ax = dir === 0 ? -26 : dir === 3 ? 26 : 0, ay = dir === 2 ? -30 : dir === 1 ? 22 : -4; x.moveTo(0, -12); x.lineTo(up ? ax : -22, up ? ay - 6 : 2); x.moveTo(0, -12); x.lineTo(22, 2); x.stroke(); x.restore(); };
        const ST=RSTAGES[api.song||0]||RSTAGES[0];
        x.font="90px sans-serif";x.textAlign="center";x.globalAlpha=.28;x.fillText(ST[2],240,300);x.globalAlpha=1;
        x.font="44px sans-serif";x.fillText(ST[1],120,110+bob);x.fillText("🧢",360,110-bob);
        x.fillStyle="rgba(255,255,255,.85)";x.font="800 15px sans-serif";x.fillText("FASE: "+ST[0],240,52);
        fig(120, "#e879f9", -1, false); fig(360, "#22d3ee", dirT > 0 ? lastDir : -1, dirT > 0);
        // progresso
        x.fillStyle = "rgba(255,255,255,.15)"; x.fillRect(0, 0, W, 5); x.fillStyle = "#e879f9"; x.fillRect(0, 0, W * clamp(T / C.end, 0, 1), 5);
        x.fillStyle = "#e2e8f0"; x.font = "800 13px sans-serif"; x.textAlign = "left"; x.fillText("♪ " + SONG.name + "  •  " + BPM + " BPM", 12, 28); x.textAlign = "right"; if (mult() > 1) { x.fillStyle = "#fde047"; x.fillText("×" + mult(), W - 12, 28); } x.textAlign = "left";
        const arrow = (cx, cy, s, lane, fill, stroke, lw) => { x.save(); x.translate(cx, cy); x.rotate([PI, PI / 2, -PI / 2, 0][lane]); x.beginPath(); x.moveTo(-s, -s * .45); x.lineTo(0, -s * .45); x.lineTo(0, -s * .9); x.lineTo(s, 0); x.lineTo(0, s * .9); x.lineTo(0, s * .45); x.lineTo(-s, s * .45); x.closePath(); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw || 3; x.stroke(); } x.restore(); };
        for (let l = 0; l < 4; l++) { const on = keys[l] || flash[l] > 0; if (on) { x.shadowColor = RLC[l]; x.shadowBlur = 24; } arrow(LX[l], HY, 36, l, on ? RLC[l] : null, on ? "#fff" : "rgba(255,255,255,.55)", 3); x.shadowBlur = 0; }
        for (const n of notes) {
          if (n.done && !n.holding) continue; const y0 = HY - (n.t - T) * D.speed, x0 = LX[n.lane]; const y1 = n.dur ? HY - (n.t + n.dur - T) * D.speed : y0; if (y0 < -60 && y1 < -60) continue; if (y1 > H + 60 && y0 > H + 60) continue;
          if (n.dur) { const top = Math.min(y1, y0), bot = n.holding ? Math.min(HY, y0) : y0; x.fillStyle = n.holding ? RLC[n.lane] : RLC[n.lane] + "99"; x.shadowColor = RLC[n.lane]; x.shadowBlur = n.holding ? 14 : 0; x.beginPath(); x.roundRect(x0 - 14, top, 28, Math.max(10, (n.holding ? HY : y0) - top), 12); x.fill(); x.shadowBlur = 0; }
          const yy = n.holding ? HY : y0; x.globalAlpha = n.miss ? .3 : 1; arrow(x0, yy, 34, n.lane, RLC[n.lane], "#fff", 3); x.globalAlpha = 1;
        }
        pops.forEach(p => { x.save(); const k = p.t / 1.1; x.globalAlpha = Math.max(0, 1 - k * k); x.font = "900 26px sans-serif"; x.textAlign = "center"; x.lineWidth = 5; x.strokeStyle = "rgba(0,0,0,.6)"; x.strokeText(p.text, p.x, p.y - k * 18); x.fillStyle = p.col; x.fillText(p.text, p.x, p.y - k * 18); x.restore(); });
        if (combo >= 5) { x.fillStyle = "#fff"; x.font = "900 44px sans-serif"; x.textAlign = "center"; x.shadowColor = "#e879f9"; x.shadowBlur = 16; x.fillText(combo, W / 2, 330); x.shadowBlur = 0; x.font = "700 13px sans-serif"; x.fillText("COMBO", W / 2, 350); }
        if (T < C.lead * BEAT) { const n = 4 - Math.floor(T / BEAT); x.fillStyle = "#fde047"; x.font = "900 70px sans-serif"; x.textAlign = "center"; x.fillText(n, W / 2, 300); }
        // vida
        x.fillStyle = "rgba(2,6,23,.7)"; x.fillRect(60, 604, 360, 16); const hg = x.createLinearGradient(60, 0, 420, 0); hg.addColorStop(0, "#ef4444"); hg.addColorStop(.5, "#facc15"); hg.addColorStop(1, "#4ade80"); x.fillStyle = hg; x.fillRect(60, 604, 360 * clamp(health / 100, 0, 1), 16); x.strokeStyle = "#e2e8f0"; x.lineWidth = 2; x.strokeRect(60, 604, 360, 16);
        x.fillStyle = "#e2e8f0"; x.font = "700 11px sans-serif"; x.textAlign = "center"; x.fillText("VIDA", 40, 617); x.textAlign = "left"; x.restore();
      }
    };
  }
});

/* ═══════════ integração com o portal ═══════════ */
const NEW = [{ id: "rhythm", name: "Ritmo", desc: "Aperte as setas no tempo da música (estilo FNF).", icon: "🎵", color: "#e879f9", tint: "#e879f920", cat: "Ritmo" }];
NEW.forEach(g => { if (!A.catalog.some(q => q.id === g.id)) A.catalog.push(g); });
const mine = { rhythm }, L1 = A.launch;
A.launch = (id, root, end) => mine[id] ? (A.stop(), mine[id](root, end)) : L1(id, root, end);
})();
