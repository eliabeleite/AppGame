#!/usr/bin/env python3
"""Gera frango-assado/index.html a partir do Lança-Penas (../../index.html).

Frango Assado é a versão adulta: mesma física e fases, mas a lança é em chamas,
a galinha acertada vira frango assado (humor de desenho, sem sangue), textos de
"chef", sem narração infantil, sem nome da criança, dificuldade "Desafio" por padrão.

Uso (na raiz do repositório):  python3 frango-assado/tools/gerar.py
Cada troca confere se o trecho original ainda existe; se o Lança-Penas mudar e uma
troca falhar, o script para e diz qual.
"""
import os, re, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src = open(os.path.join(RAIZ, 'index.html'), encoding='utf-8').read()
s = src

def troca(antigo, novo, n=1):
    global s
    c = s.count(antigo)
    if c < 1 or (n == 1 and c != 1):
        sys.exit(f'troca falhou ({c} ocorrências): {antigo[:90]!r}')
    s = s.replace(antigo, novo) if n != 1 else s.replace(antigo, novo, 1)

# ---------- página ----------
troca('<title>Lança-Penas</title>', '<title>Frango Assado</title>')
troca('<link rel="manifest" href="manifest.webmanifest">\n', '')
troca('<link rel="apple-touch-icon" href="icons/icon-192.png">\n', '')
troca('<meta name="theme-color" content="#6cc7f5">', '<meta name="theme-color" content="#2a0f0a">')
troca("navigator.serviceWorker.register('sw.js').catch(() => {});", '/* sem service worker na versão adulta */')
troca('<h1 class="logo">Lança<br>Penas<small>galinhas voadoras</small></h1>', '<h1 class="logo">Frango<br>Assado<small>churrascaria do caos</small></h1>')
troca('<p class="tag" id="titleTag">Mire, lance e veja as galinhas voarem!</p>', '<p class="tag" id="titleTag">Espeta, assa, depena. Nenhuma galinha sai inteira.</p>')
troca('<button class="big alt sm" id="bName">', '<button class="big alt sm" id="bName" hidden>')
troca("""function updateTag() { $('titleTag').textContent = kidName() ? `Oi, ${kidName()}! Mire, lance e veja as galinhas voarem!` : 'Mire, lance e veja as galinhas voarem!'; }""",
      """function updateTag() { $('titleTag').textContent = 'Espeta, assa, depena. Nenhuma galinha sai inteira.'; }""")
troca("function kidName() { return (Save.d.kid || '').trim(); }", "function kidName() { return ''; }")
# CSS: fundo de brasa
troca('</style>', """#title .logo{color:#ffb21f;text-shadow:0 0 18px rgba(255,90,20,.7),0 6px 0 #6e1a0a}
#title .logo small{color:#ffe0b0}
</style>""")

# ---------- salvamento e dificuldade ----------
troca("k: 'lancapenas.v3', d: { stars: {}, best: {}, music: true, sound: true, kid: '', kidSay: '', ttsVoice: '', diff: 'normal',",
      "k: 'frangoassado.v1', d: { stars: {}, best: {}, music: true, sound: true, kid: '', kidSay: '', ttsVoice: '', diff: 'hard',")
troca("b.dataset.v === (Save.d.diff || 'normal')", "b.dataset.v === (Save.d.diff || 'hard')")

# ---------- sem narração infantil: só as vozes de galinha (c*.mp3) ----------
troca("""  say(k, o = {}) {
    if (!Save.d.sound || !LINES[k]) return;""", """  say(k, o = {}) {
    return; // versão adulta: sem narradora (ficam só os cacarejos)
    if (!Save.d.sound || !LINES[k]) return;""")
troca("    const keys = Object.keys(LINES); let i = 0;\n    const next = () => { if (i >= keys.length) return; this.get(keys[i++]).finally(next); };",
      "    const keys = Object.keys(LINES).filter(k => /^c/.test(k)); let i = 0;\n    const next = () => { if (i >= keys.length) return; this.get(keys[i++]).finally(next); };")
troca("$('bPlay').onclick = () => { Snd.init(); Snd.click(); if (!kidName()) { goName('levels'); return; } playGreeting(); goLevels(); };",
      "$('bPlay').onclick = () => { Snd.init(); Snd.click(); goLevels(); };")

# ---------- mundos ----------
troca("""  { name: 'Fazenda', icon: 'sun', sky: ['#78cdfb', '#d9f4ff'], far: '#a9c9e6', farDk: '#8db2d6', hill1: '#9fd97c', hill2: '#7cc55c', tree: '#4fa83a',
    grass: '#5fb846', grassDk: '#4a9c35', bg: ['#5ab8ef', '#bfe9ff'], time: 'day' },""", """  { name: 'Quintal do açougueiro', icon: 'sun', sky: ['#4e5d72', '#e0b58a'], far: '#7a7f92', farDk: '#5e6478', hill1: '#8a9a5a', hill2: '#6e7e46', tree: '#4e6a2e',
    grass: '#6a7a3a', grassDk: '#4e5c2a', bg: ['#2e2a30', '#6a4a3a'], time: 'day' },""")
troca("{ name: 'Pôr do sol', icon: 'sunset',", "{ name: 'Churrasco no fim de tarde', icon: 'sunset',")
troca("{ name: 'Noite', icon: 'moon',", "{ name: 'Brasa da madrugada', icon: 'moon',")
troca("""  { name: 'Arco-íris', icon: 'rainbow', sky: ['#b9a6ff', '#ffd9f1'], far: '#cbb9ff', farDk: '#ab98ee', hill1: '#a5e8c9', hill2: '#86dbb5', tree: '#ff8fb8',
    grass: '#7ed9a8', grassDk: '#5cc48d', bg: ['#a58cff', '#ffcce9'], time: 'rainbow' },""",
      """  { name: 'Inferno do chef', icon: 'sunset', sky: ['#2a0606', '#ff5a1f'], far: '#6e1a12', farDk: '#4a0e0a', hill1: '#5a2a16', hill2: '#3e1c10', tree: '#8a3a1a',
    grass: '#5a3a1a', grassDk: '#3a2410', bg: ['#1a0402', '#7a1a08'], time: 'dusk' },""")

# ---------- textos de resultado ----------
troca("msg = n > 1 ? `${n} galinhas voaram!` : '1 galinha voou!';", "msg = (n > 1 ? `${n} galinhas ` : '1 galinha ') + pick([['virou almoço', 'viraram almoço'], ['foi pro cardápio', 'foram pro cardápio'], ['nunca mais canta de manhã', 'nunca mais cantam de manhã'], ['pediu demissão do galinheiro', 'pediram demissão do galinheiro']])[n > 1 ? 1 : 0] + ', chef!';")
troca("$('resTitle').textContent = ['Muito bem', 'Incrível', 'Parabéns'][st - 1] + (kidName() ? ', ' + kidName() : '') + '!';",
      "$('resTitle').textContent = ['Mal passado', 'Ao ponto', 'Bem passado'][st - 1] + '!';")
troca("$('resTitle').textContent = 'Quase lá' + (kidName() ? ', ' + kidName() : '') + '!';", "$('resTitle').textContent = 'Ficou cru!';")
troca("$('resMsg').textContent = 'Faltou ' + n + (n > 1 ? ' galinhas' : ' galinha') + '. Tente de novo!';",
      "$('resMsg').textContent = n + (n > 1 ? ' galinhas escaparam e estão rindo de você.' : ' galinha escapou e está rindo de você.') + ' ' + pick(['Vergonha no churrasco.', 'Até a vó acerta.', 'Reacende o carvão.']);")
troca("$('resScore').textContent = 'Na próxima tentativa você ganha lanças extras!';", "$('resScore').textContent = 'Na próxima tentativa vêm espetos extras.';")
troca("s: pick(['PLOFT!', 'CÓÓ!', 'POW!', 'TCHUF!', 'PÁ!', 'CRÁS!'])", "s: pick(FALAS[curWeapon()] || FALAS.outra)")
troca("function popText(x, y, s, col, size) {", """// frases ácidas por arma
const FALAS = {
  lanca: ['ESPETINHO!', 'TÁ NO PALITO!', 'CHURRASQUINHO!', 'PRÓXIMA DA FILA!', 'R$ 8 O ESPETO!'],
  flecha: ['FSSSH!', 'TOSTOU!', 'AO PONTO!', 'BEM PASSADO!', 'PURURUCA!', 'NA BRASA!'],
  cenoura: ['DEPENADA!', 'ZAP!', 'PELADONA!', 'CADÊ MINHAS PENAS?', 'DEPILAÇÃO A LASER!'],
  outra: ['TCHAU, GALINHA!', 'CÓÓ...!', 'POW!', 'FOI PRO ESPAÇO!', 'APOSENTADA!'],
};
function popText(x, y, s, col, size) {""")

# ---------- acerto: a galinha pega fogo e vira frango assado ----------
troca("""  c.vx = sp.dx * 90 + rnd(-50, 50); c.vy = -140; c.vs = rnd(-4, 4);""",
      """  const wpn = curWeapon();
  c.vx = sp.dx * 90 + rnd(-50, 50); c.vy = -140; c.vs = rnd(-4, 4);
  if (wpn === 'lanca') {      // espetinho: fica presa na lança e vai junto; várias se empilham
    sp.kebab = (sp.kebab || 0) + 1; c.skewer = sp; c.skOff = 14 + 30 * (sp.kebab - 1); c.hang = 0;
    if (sp.kebab >= 2) popText(c.px, c.py - 96, 'ESPETINHO x' + sp.kebab + '!', '#ffd23f', 28);
  } else if (wpn === 'flecha') { c.roast = true; c.vx = sp.dx * 40 + rnd(-20, 20); c.vy = -70; c.vs = rnd(-1.2, 1.2); }
  else if (wpn === 'cenoura') { c.plucked = true; c.vy = -190; }""")
troca("""  burst(c.px, c.py, 18, 'feather'); burst(c.px, c.py, 8, 'star');
  rings.push({ x: c.px, y: c.py, r: 14, age: 0, life: .45, col: '#ffd23f' });""",
      """  if (wpn === 'flecha') { burst(c.px, c.py, 26, 'fire'); burst(c.px, c.py - 10, 10, 'smoke'); burst(c.px, c.py, 6, 'feather'); }
  else if (wpn === 'cenoura') { burst(c.px, c.py, 46, 'feather'); burst(c.px, c.py, 12, 'spark'); rings.push({ x: c.px, y: c.py, r: 10, age: 0, life: .4, col: '#ff3030' }); }
  else { burst(c.px, c.py, 22, 'feather'); burst(c.px, c.py, 6, 'star'); }
  rings.push({ x: c.px, y: c.py, r: 14, age: 0, life: .5, col: wpn === 'flecha' ? '#ff6a1a' : '#ffffff' });
""")
troca("  if (Math.random() < .4 || c.kind === 'mama') eggs.push(", "  if (false) eggs.push(")
# física: chamusca no lugar, depois cai como frango assado
troca("""      if (c.ht > .12) { c.vy -= 260 * dt; c.px += c.vx * dt; c.py += c.vy * dt; c.spin += c.vs * dt; c.sc = Math.max(.5, c.sc - dt * .25); c.alpha = clamp(c.alpha - dt * .4, 0, 1); }""",
      """      if (c.skewer || c.falling) {
        const s2 = c.skewer;
        if (s2) {
          const d = Math.hypot(s2.dx, s2.dy) || 1;
          c.px = s2.x - s2.dx / d * c.skOff; c.py = s2.y - s2.dy / d * c.skOff; c.spin = Math.sin(T * 9 + c.ph) * .18;
          if (s2.done) { c.hang += dt; if (c.hang > 1.4) { c.skewer = null; c.falling = true; c.vy = -40; c.vx = rnd(-30, 30); c.vs = rnd(-3, 3); c.ft = 0; } }
        } else { c.ft += dt; c.vy += 700 * dt; c.px += c.vx * dt; c.py += c.vy * dt; c.spin += c.vs * dt; if (c.ft > .9) c.alpha = clamp(c.alpha - dt * 2, 0, 1); }
      } else if (c.roast) {
        if (c.ht < .45) { if (Math.random() < .6) burst(c.px + rnd(-14, 14), c.py + rnd(-20, 10), 1, 'fire'); }
        else { c.vy += 700 * dt; c.px += c.vx * dt; c.py += c.vy * dt; c.spin += c.vs * dt; if (Math.random() < .25) burst(c.px, c.py - 20, 1, 'smoke'); if (c.ht > 1.3) c.alpha = clamp(c.alpha - dt * 1.6, 0, 1); }
      } else if (c.ht > .12) { c.vy -= 260 * dt; c.px += c.vx * dt; c.py += c.vy * dt; c.spin += c.vs * dt; c.sc = Math.max(.5, c.sc - dt * .25); c.alpha = clamp(c.alpha - dt * .4, 0, 1); }""")
# desenho: durante o fogo a galinha escurece; depois vira frango assado
troca("""function drawChicken(c) {
  const fly = c.state === 'fly';
  if (fly && c.alpha <= 0) return;""", """function drawRoast(c) {
  // frango assado de desenho: corpo dourado, coxinhas com papel, vapor
  ctx.save(); ctx.globalAlpha = c.alpha; ctx.translate(c.px, c.py); ctx.rotate(c.spin); ctx.scale(c.size, c.size);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (const s of [-1, 1]) {
    ctx.save(); ctx.translate(s * 12, -8); ctx.rotate(s * .55);
    ctx.fillStyle = '#f7efe0'; ctx.strokeStyle = '#6e3a12'; ctx.lineWidth = 2; ctx.fillRect(-2.5, -30, 5, 12); ctx.strokeRect(-2.5, -30, 5, 12);
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); for (let i = 0; i <= 6; i++) { const x = -6 + i * 2, y = -32 - (i % 2 ? 4 : 0); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.lineTo(6, -27); ctx.lineTo(-6, -27); ctx.closePath(); ctx.fill(); ctx.stroke();
    const lg = ctx.createRadialGradient(-3, -16, 1, 0, -10, 12); lg.addColorStop(0, '#f6c06a'); lg.addColorStop(.6, '#c8701e'); lg.addColorStop(1, '#7a3a0e');
    ctx.fillStyle = lg; ctx.beginPath(); ctx.ellipse(0, -10, 8, 11, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  const g = ctx.createRadialGradient(-10, -4, 3, 0, 6, 32); g.addColorStop(0, '#ffd27a'); g.addColorStop(.5, '#d27a24'); g.addColorStop(1, '#7a3a0e');
  ctx.fillStyle = g; ctx.strokeStyle = '#5a2a0a'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse(0, 6, 27, 20, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(110,50,10,.45)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-4, 8, -14, 18); ctx.moveTo(14, 0); ctx.quadraticCurveTo(4, 8, 14, 18); ctx.stroke();
  ctx.fillStyle = 'rgba(255,240,200,.75)'; ctx.beginPath(); ctx.ellipse(-10, -4, 8, 3.4, -.4, 0, 7); ctx.fill();
  ctx.fillStyle = '#3a6a1a'; for (const [x, y] of [[-4, 2], [6, 10], [10, -2], [-12, 12]]) { ctx.beginPath(); ctx.ellipse(x, y, 1.8, 1, .6, 0, 7); ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 2.4;
  for (let i = -1; i <= 1; i++) { const x = i * 11, o = Math.sin(T * 6 + i) * 3; ctx.beginPath(); ctx.moveTo(x, -18); ctx.bezierCurveTo(x + 5 + o, -26, x - 5 - o, -32, x + o, -42); ctx.stroke(); }
  ctx.restore();
}
function drawChicken(c) {
  const fly = c.state === 'fly';
  if (fly && c.alpha <= 0) return;
  if (fly && c.roast && c.ht >= .45) { drawRoast(c); return; }
  if (fly && c.roast) { const k = Math.min(1, c.ht / .45); ctx.save(); ctx.filter = `sepia(${k}) saturate(${1 + k * 1.5}) brightness(${1 - k * .45})`; c._burn = true; }
  if (fly && c.plucked) { ctx.save(); ctx.filter = 'grayscale(1) sepia(.7) saturate(3.2) hue-rotate(-38deg) brightness(1.22)'; c._burn = true; }""")
troca("""  const expr = fly ? 'yay' : c.state""", """  const expr = fly ? (c.roast || c.skewer || c.falling ? 'dizzy' : c.plucked ? 'scared' : 'yay') : c.state""")

# fecha o filtro de queimado no fim de drawChicken (a função termina com ctx.restore(); seguido de "}\nfunction drawChick(")
troca("""}

function drawChick(k) {""", """  if (c._burn) { c._burn = false; ctx.restore(); }
  if (fly && c.plucked && c.alpha > 0) {
    ctx.save(); ctx.globalAlpha = c.alpha; ctx.translate(c.px, c.py + 8 * c.size * c.sc); ctx.rotate(c.spin); ctx.scale(c.size * c.sc, c.size * c.sc);
    ctx.fillStyle = '#111'; ctx.fillRect(-26, -7, 52, 14); ctx.fillStyle = '#fff'; ctx.font = '700 9px Fredoka, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CENSURADO', 0, .5);
    ctx.restore();
  }
}

function drawChick(k) {""")

# ---------- partículas de fogo e fumaça ----------
troca("""    const v = kind === 'feather' ? rnd(60, 230)""", """    if (kind === 'fire' || kind === 'smoke') {
      const fire = kind === 'fire';
      parts.push({ kind, x: x + rnd(-6, 6), y: y + rnd(-6, 6), vx: rnd(-50, 50) * (fire ? 1.4 : .6), vy: fire ? rnd(-170, -60) : rnd(-60, -25), life: fire ? rnd(.35, .7) : rnd(.9, 1.6),
        age: 0, rot: 0, vr: 0, ph: rnd(0, 6), r: fire ? rnd(5, 10) : rnd(7, 12), col: fire ? pick(['#ffd23f', '#ff8a1f', '#ff4d1a']) : '#5a4a44' });
      continue;
    }
    const v = kind === 'feather' ? rnd(60, 230)""")
troca("""    else if (p.kind === 'sweat') { p.y += 40 * dt; }""", """    else if (p.kind === 'sweat') { p.y += 40 * dt; }
    else if (p.kind === 'fire' || p.kind === 'smoke') { p.x += (p.vx + Math.sin(T * 9 + p.ph) * 18) * dt; p.y += p.vy * dt; p.vx *= (1 - 2 * dt); }""")
troca("""    else if (p.kind === 'conf') { ctx.fillStyle = p.col; ctx.fillRect(-p.r / 2, -p.r, p.r, p.r * 2); }""",
      """    else if (p.kind === 'conf') { ctx.fillStyle = p.col; ctx.fillRect(-p.r / 2, -p.r, p.r, p.r * 2); }
    else if (p.kind === 'fire') { const k = p.age / p.life, r1 = p.r * 1.3 * (1 - k * .6), fl = (q, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, -q * 1.9); ctx.quadraticCurveTo(q, -q * .2, 0, q); ctx.quadraticCurveTo(-q, -q * .2, 0, -q * 1.9); ctx.fill(); }; ctx.globalAlpha = 1 - k * k; fl(r1, k < .5 ? '#ff4d1a' : '#c2410c'); fl(r1 * .62, p.col === '#ff4d1a' ? '#ff8a1f' : p.col); fl(r1 * .3, '#fff3b0'); }
    else if (p.kind === 'smoke') { const k = p.age / p.life; ctx.globalAlpha = (1 - k) * .45; ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(0, 0, p.r * (1 + k * 1.8), 0, 7); ctx.fill(); }""")

troca("  const cols = ['#e5533d', '#ffd23f', '#3b82f6', '#22c55e', '#a855f7', '#ff8fb1'];", "  const cols = ['#ff4d1a', '#ffd23f', '#ff8a1f', '#fff3b0', '#c2410c', '#7a1a08'];")

# ---------- armas ----------
troca("""  { id: 'lanca', name: 'Lança', stars: 0 },
  { id: 'flecha', name: 'Flecha', stars: 6 },
  { id: 'cenoura', name: 'Cenoura', stars: 15 },
  { id: 'machado', name: 'Machadinho', stars: 25 },
  { id: 'varinha', name: 'Varinha mágica', stars: 40 },""", """  { id: 'lanca', name: 'Espeto de churrasco', stars: 0 },
  { id: 'flecha', name: 'Espeto em chamas', stars: 3 },
  { id: 'cenoura', name: 'Laser depilador', stars: 8 },
  { id: 'machado', name: 'Machadinho', stars: 15 },
  { id: 'varinha', name: 'Varinha do caos', stars: 25 },""")
troca("""function drawSpear(x, y, ang, a = 1, big = 0, fly = false, wid) {
  const w = wid || curWeapon();""", """function drawSpear(x, y, ang, a = 1, big = 0, fly = false, wid) {
  const w = wid || curWeapon();
  if (w === 'cenoura') { // laser: feixe vermelho com núcleo branco e emissor
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(ang); if (big) ctx.scale(1.8, 1.8); ctx.lineCap = 'round';
    ctx.shadowColor = '#ff2a2a'; ctx.shadowBlur = 14; ctx.strokeStyle = '#ff3030'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(6, 0); ctx.stroke();
    ctx.shadowBlur = 0; ctx.strokeStyle = '#fff4f4'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.fillStyle = '#4a4f5a'; ctx.strokeStyle = '#1d2026'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-82, -6, 22, 12, 3) : ctx.rect(-82, -6, 22, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7fd0ff'; ctx.fillRect(-76, -2, 10, 4);
    ctx.restore(); return;
  }
  if (w === 'flecha') { // espeto em chamas: o espeto normal com fogo na ponta
    drawSpear(x, y, ang, a, big, fly, 'lanca');
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(ang); if (big) ctx.scale(1.8, 1.8);
    for (const [ox, q, col] of [[-6, 9, '#ff4d1a'], [-4, 6, '#ff8a1f'], [-3, 3, '#fff3b0']]) {
      const fl = Math.sin(T * 30 + ox) * 1.5; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(ox - q * 2.2 + fl, 0); ctx.quadraticCurveTo(ox, -q, ox + q * .8, 0); ctx.quadraticCurveTo(ox, q, ox - q * 2.2 - fl, 0); ctx.fill();
    }
    ctx.restore(); return;
  }""")

# ---------- espeto em chamas: rastro de fogo no voo ----------
troca("""    drawSpear(sp.x, sp.y, Math.atan2(sp.dy, sp.dx), 1, sp.big, true);
  }""", """    drawSpear(sp.x, sp.y, Math.atan2(sp.dy, sp.dx), 1, sp.big, true);
    if (curWeapon() === 'flecha' && Math.random() < .7) burst(sp.x, sp.y, 1, 'fire');
    else if (curWeapon() === 'cenoura' && Math.random() < .5) burst(sp.x, sp.y, 1, 'spark');
  }""")

# ---------- laser: som, rastro e textos no lugar dos da cenoura ----------
troca("    else if (w === 'cenoura') { this.tone(300, .12, { to: 900, vol: .3 }); this.noise(.3, { freq: 600, to: 2000, vol: .3 }); }",
      "    else if (w === 'cenoura') { this.tone(1600, .18, { type: 'square', to: 260, vol: .16 }); this.tone(2400, .1, { type: 'sine', to: 900, vol: .12 }); }")
troca("popText(d.x, d.y - 26, 'NHAC!', '#ffb35c', 22);", "popText(d.x, d.y - 26, 'ZZT!', '#ff5050', 22);")
troca("  if (curWeapon() === 'cenoura') popText(c.px + 30, c.py - 30, 'CROC!', '#ff8a1f', 24);\n", "")
troca("    else if (w === 'cenoura') col = i % 2 ? '#ffb35c' : '#8fe07a';", "    else if (w === 'cenoura') col = i % 2 ? '#ff3030' : '#ffb0b0';")
troca("  if (w === 'cenoura' && Math.random() < .25) parts.push(", "  if (false) parts.push(")

troca("  comic(c.px - 10, c.py - 40);", "  comic(c.px - 10, c.py - 118);")
troca("    popText(c.px, c.py - 70, String(hitCount), '#ffd23f', 54);", "    popText(c.px + 46, c.py - 62, String(hitCount), '#ffd23f', 40);")

out = os.path.join(RAIZ, 'frango-assado', 'index.html')
open(out, 'w', encoding='utf-8').write(s)
print('gerado', out, len(s) // 1024, 'KB')
