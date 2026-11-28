// Ovo Maluco: desenhos das palavras (SVG 64x64), feitos só com código.
// Estilo "brinquedo": degradês de volume (luz em cima à esquerda), brilho de plástico,
// sombra no chão e contorno marrom arredondado. Cada SVG tem ids próprios (pk-<palavra>-n).
// Uso: node tools/desenhos.cjs            -> atualiza o bloco /*PICS-START*/…/*PICS-END*/ do index.html
//      node tools/desenhos.cjs --json f   -> só grava as figuras em f (para conferir)
const fs = require('fs'), path = require('path');

const INK = '#3b2414';
const S = `stroke="${INK}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`;
const S1 = `stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
const hex = c => c.replace('#', '').match(/../g).map(h => parseInt(h, 16));
const mix = (a, b, t) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
const slug = k => k.normalize('NFD').replace(/[^a-z]/gi, '');

function mk(key, draw) {
  let n = 0; const defs = [], id = () => `pk-${slug(key)}-${n++}`;
  const t = {
    // volume: radial do claro (em cima, à esquerda) ao escuro (borda)
    v(c, o = {}) {
      const i = id();
      defs.push(`<radialGradient id="${i}" cx="${o.cx ?? .36}" cy="${o.cy ?? .3}" r="${o.r ?? .78}"><stop offset="0" stop-color="${mix(c, '#ffffff', o.hi ?? .5)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, '#000000', o.lo ?? .22)}"/></radialGradient>`);
      return `fill="url(#${i})"`;
    },
    // degradê linear (vertical por padrão)
    l(c1, c2, h) { const i = id(); defs.push(`<linearGradient id="${i}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`); return `fill="url(#${i})"`; },
    // recorte por uma forma
    clip(shape) { const i = id(); defs.push(`<clipPath id="${i}">${shape}</clipPath>`); return `clip-path="url(#${i})"`; },
  };
  const body = draw(t);
  return `<svg viewBox="0 0 64 64">${defs.length ? `<defs>${defs.join('')}</defs>` : ''}${body}</svg>`;
}
// peças comuns
const sh = (cx = 32, rx = 18, cy = 59.5) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="2.6" fill="${INK}" opacity=".15"/>`;
const gl = (cx, cy, rx, ry, rot = -25, op = .6) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${op}" transform="rotate(${rot} ${cx} ${cy})"/>`;
const eye = (x, y, r = 2.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2b1a10"/><circle cx="${(x - r * .35).toFixed(1)}" cy="${(y - r * .4).toFixed(1)}" r="${(r * .4).toFixed(1)}" fill="#fff"/>`;
const blush = (x, y, r = 2.6) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .65}" fill="#ff7a8a" opacity=".45"/>`;
const smile = (x, y, w = 4) => `<path d="M${x - w} ${y}c${w * .6} ${w * .7} ${w * 1.4} ${w * .7} ${w * 2} 0" fill="none" ${S1}/>`;

const D = {};

D.abelha = mk('abelha', t => {
  const body = '<ellipse cx="33" cy="38" rx="19" ry="14"/>';
  return sh(33, 17) +
    `<ellipse cx="25" cy="18" rx="9" ry="12" ${t.l('#ffffff', '#bfe6ff')} ${S} opacity=".95" transform="rotate(-28 25 18)"/>` +
    `<ellipse cx="39" cy="16" rx="8" ry="11" ${t.l('#ffffff', '#bfe6ff')} ${S} opacity=".95" transform="rotate(24 39 16)"/>` +
    `<path d="M51 38l8 2.5-8 3z" fill="${INK}"/>` +
    `<ellipse cx="33" cy="38" rx="19" ry="14" ${t.v('#ffcf2e')}/>` +
    `<g ${t.clip(body)}><path d="M28 22v34M36 22v34M44 22v34" stroke="#3a2a1a" stroke-width="5"/></g>` +
    `<ellipse cx="33" cy="38" rx="19" ry="14" fill="none" ${S}/>` +
    gl(24, 30, 6, 2.5) +
    `<circle cx="16" cy="34" r="9" ${t.v('#ffcf2e')} ${S}/>` +
    `<path d="M13 26c-2-5-5-7-8-7M19 26c0-5 2-8 5-9" fill="none" ${S1}/><circle cx="5" cy="19" r="1.8" fill="${INK}"/><circle cx="24" cy="17" r="1.8" fill="${INK}"/>` +
    eye(13, 33, 2.4) + eye(20, 33, 2.4) + blush(11, 38, 1.8) + smile(16.5, 38, 2.2);
});

D.elefante = mk('elefante', t =>
  sh(32, 20) +
  `<ellipse cx="13" cy="30" rx="11" ry="15" ${t.v('#a9b6c6')} ${S}/><ellipse cx="51" cy="30" rx="11" ry="15" ${t.v('#a9b6c6')} ${S}/>` +
  `<ellipse cx="13" cy="30" rx="6" ry="9.5" fill="#f6b3c4"/><ellipse cx="51" cy="30" rx="6" ry="9.5" fill="#f6b3c4"/>` +
  `<circle cx="32" cy="29" r="17" ${t.v('#bcc8d6')} ${S}/>` +
  `<path d="M28 36c0 9-1 14 4 18 3 2 7 1 8-2-4 0-6-3-6-8v-8z" ${t.v('#bcc8d6', { cx: .3 })} ${S}/>` +
  gl(25, 19, 6, 3) + eye(25, 27, 2.8) + eye(39, 27, 2.8) + blush(21, 34) + blush(43, 34) +
  `<path d="M24 39c-3 2-4 4-3 6M40 39c3 2 4 4 3 6" fill="none" stroke="#fffaf0" stroke-width="3" stroke-linecap="round"/>`);

D.ilha = mk('ilha', t =>
  `<path d="M0 46c6-3 10 2 16 0s10-3 16 0 10 3 16 0 10-2 16 0v18H0z" ${t.l('#7fd3ff', '#2f8ee0')}/>` +
  `<path d="M2 50c5-2 8 1 12 0M40 54c5-2 8 1 12 0" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>` +
  `<path d="M9 47c4-11 42-11 46 0z" ${t.v('#f7d58c', { cy: .2 })} ${S}/>` +
  `<path d="M31 45c1-11 3-21 7-28" fill="none" stroke="${INK}" stroke-width="6.2" stroke-linecap="round"/><path d="M31 45c1-11 3-21 7-28" fill="none" stroke="#a8693a" stroke-width="3.6" stroke-linecap="round"/>` +
  `<path d="M32.5 40l2 .6M33.5 33l2 .6M35 26l2 .6" stroke="#6e4019" stroke-width="1.2"/>` +
  `<path d="M38 17c-7-6-17-5-22 1 7-1 13 0 17 4zM38 17c7-6 17-3 20 3-7-2-12-2-16 1zM38 17c-1-8 4-13 11-13-3 3-6 8-7 12zM38 17c-4-6-10-9-15-7 5 1 9 4 11 8z" ${t.v('#5cc35c')} ${S}/>` +
  `<circle cx="36" cy="20" r="2.6" ${t.v('#8a5a32')} ${S1}/><circle cx="40.5" cy="20.5" r="2.6" ${t.v('#8a5a32')} ${S1}/>` +
  `<circle cx="52" cy="10" r="5" ${t.v('#ffd23f')}/>`);

D.ovo = mk('ovo', t =>
  sh(32, 16) +
  `<path d="M32 6c-12 0-20 20-20 32a20 20 0 0 0 40 0C52 26 44 6 32 6z" ${t.v('#fff3dd', { lo: .14 })} ${S}/>` +
  `<circle cx="24" cy="36" r="2.4" fill="#f0d9b0"/><circle cx="40" cy="44" r="1.8" fill="#f0d9b0"/><circle cx="37" cy="28" r="1.4" fill="#f0d9b0"/>` +
  gl(24, 22, 4, 8, 15, .8));

D.uva = mk('uva', t => {
  const grapes = [[24, 24], [40, 24], [32, 25], [20, 34], [32, 35], [44, 34], [26, 45], [38, 45], [32, 55]];
  return `<path d="M32 16c2-7 9-9 15-6-2 7-9 8-15 6z" ${t.v('#5cc35c')} ${S}/><path d="M32 12v8" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><path d="M32 12v8" stroke="#8a5a32" stroke-width="1.6" stroke-linecap="round"/>` +
    grapes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.6" ${t.v('#9b5de5', { hi: .45 })} ${S}/>` + gl(x - 2.5, y - 2.8, 2, 1.2, -30, .75)).join('');
});

D.bola = mk('bola', t => {
  const c = '<circle cx="32" cy="31" r="25"/>';
  return sh(32, 18, 60) +
    `<g ${t.clip(c)}><rect x="0" y="0" width="64" height="64" fill="#fff"/>` +
    `<path d="M32 31L32 2 62 14z" fill="#ef5b5b"/><path d="M32 31L62 14 62 48z" fill="#ffd23f"/><path d="M32 31L62 48 32 62z" fill="#3b82f6"/>` +
    `<path d="M32 31L32 62 2 48z" fill="#4cc26a"/><path d="M32 31L2 48 2 14z" fill="#ff8a1f"/><path d="M32 31L2 14 32 2z" fill="#fff"/>` +
    `<circle cx="32" cy="31" r="25" ${t.v('#000000', { hi: 1, lo: 0, cx: .3, cy: .25 })} opacity=".18"/></g>` +
    `<circle cx="32" cy="31" r="25" fill="none" ${S}/><circle cx="32" cy="31" r="4.5" fill="#fff" ${S1}/>` + gl(21, 18, 7, 3.4, -35, .7);
});

D.dado = mk('dado', t =>
  sh(32, 20) +
  `<path d="M16 12h34l8 8v32H24l-8-8z" fill="#d9d2c4" ${S}/>` +
  `<rect x="8" y="16" width="40" height="40" rx="9" ${t.v('#ffffff', { lo: .12 })} ${S}/>` +
  [[18, 26], [38, 26], [28, 36], [18, 46], [38, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.2" ${t.v('#ef5b5b')}/>`).join('') +
  gl(17, 21, 5, 2, -10, .8));

D.foca = mk('foca', t =>
  sh(32, 22) +
  `<path d="M6 54c3-14 11-25 23-30 11-4 20 1 22 9 1 6-2 11-8 11-6 0-10 4-12 10z" ${t.v('#8fa6ba')} ${S}/>` +
  `<path d="M7 56c-2-5 5-7 10-4M33 56c1-5 11-5 13 0" ${t.v('#7d93a8')} ${S}/>` +
  `<path d="M30 40c-3 5-2 9 3 10" fill="none" ${S1}/>` +
  gl(28, 30, 7, 3) + eye(43, 30, 2.6) + `<ellipse cx="51" cy="36" rx="2.4" ry="1.8" fill="#2b1a10"/>` + blush(40, 37, 2) +
  `<path d="M49 39l8-1.5M49 41l8 2" stroke="${INK}" stroke-width="1.2" stroke-linecap="round"/>` +
  `<circle cx="29" cy="11" r="7.5" ${t.v('#ef5b5b')} ${S}/><path d="M24 9c2-3 6-4 9-2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>`);

D.lua = mk('lua', t =>
  `<path d="M52 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM56 30l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" fill="#ffd23f"/><circle cx="46" cy="50" r="1.6" fill="#ffd23f"/>` +
  `<path d="M36 6A26 26 0 1 0 58 44 20 20 0 0 1 36 6z" ${t.v('#f9d84a', { cx: .3, cy: .3, hi: .45, lo: .2 })} ${S}/>` +
  `<circle cx="17" cy="20" r="2.6" fill="#e3b92a" opacity=".55"/><circle cx="30" cy="52" r="2" fill="#e3b92a" opacity=".55"/><circle cx="11" cy="40" r="1.6" fill="#e3b92a" opacity=".55"/>` +
  gl(16, 28, 3, 7, 15, .5) + eye(22, 33, 2.6) + eye(33, 36, 2.6) + blush(19, 39, 2) + blush(36, 42, 2) +
  `<path d="M24 41c2.5 3 6.5 3.6 9 1.6" fill="none" ${S1}/>`);

D['maçã'] = mk('maçã', t =>
  sh(32, 17) +
  `<path d="M32 19c-7-5-23-4-23 14 0 15 10 26 16 26 3 0 4-2 7-2s4 2 7 2c6 0 16-11 16-26 0-18-16-19-23-14z" ${t.v('#ef3f3f')} ${S}/>` +
  `<path d="M32 19c0-6 2-10 6-13" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M32 19c0-6 2-10 6-13" fill="none" stroke="#8a5a32" stroke-width="2" stroke-linecap="round"/>` +
  `<path d="M36 12c6-6 15-4 17 0-6 4-13 4-17 0z" ${t.v('#5cc35c')} ${S}/><path d="M38 12c5 0 10-1 13 0" fill="none" stroke="#3e8f3e" stroke-width="1.2"/>` +
  gl(19, 30, 3.5, 7, 10, .65));

D.nuvem = mk('nuvem', t =>
  `<path d="M16 48a11 11 0 0 1-1-22 15 15 0 0 1 28-6 12 12 0 0 1 7 28z" ${t.v('#ffffff', { lo: .16, cy: .25 })} ${S}/>` +
  `<path d="M18 26a9 9 0 0 1 7-4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>` +
  eye(25, 36, 2.6) + eye(38, 36, 2.6) + blush(21, 41) + blush(42, 41) + smile(31.5, 41, 3) +
  `<path d="M20 54l-2 5M30 54l-2 5M40 54l-2 5" stroke="#5ab8ef" stroke-width="2.6" stroke-linecap="round"/>`);

D.pato = mk('pato', t =>
  sh(32, 22, 60) +
  `<path d="M6 40c0 11 10 17 26 17s26-6 26-15c0-3-3-4-6-2-3 2-7 2-10-1a14 14 0 1 0-24 2C14 39 6 37 6 40z" ${t.v('#ffd83d')} ${S}/>` +
  `<path d="M30 44c6 4 14 2 18-4" ${t.v('#f5c400')} ${S1}/>` +
  `<path d="M16 23l-12 2.5 11 4.5z" ${t.v('#ff9a1f')} ${S}/><path d="M5 25.5l10 1" stroke="${INK}" stroke-width="1.2"/>` +
  gl(24, 16, 4, 2.4) + eye(29, 21, 2.8) + blush(26, 27, 2));

D.sol = mk('sol', t =>
  `<g stroke="${INK}" stroke-width="2" stroke-linejoin="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M29 13l3-9 3 9z" ${t.v('#ffb21f')} transform="rotate(${a} 32 32)"/>`).join('')}</g>` +
  `<circle cx="32" cy="32" r="15" ${t.v('#ffd23f')} ${S}/>` + gl(26, 25, 4.5, 2.4) +
  eye(27, 30, 2.4) + eye(37, 30, 2.4) + blush(23.5, 35, 2) + blush(40.5, 35, 2) + smile(32, 36, 3.2));

D.tomate = mk('tomate', t =>
  sh(32, 19) +
  `<path d="M32 15c13 0 23 8 23 21s-10 22-23 22S9 49 9 36s10-21 23-21z" ${t.v('#f0453a')} ${S}/>` +
  `<path d="M32 14l-11-5 7 7-11 2 12 2-2 8 5-8 5 8-2-8 12-2-11-2 7-7z" ${t.v('#4cae4c')} ${S}/>` +
  gl(20, 28, 4, 7, 15, .6) + `<path d="M44 42c2-3 3-6 3-9" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>`);

D.vaca = mk('vaca', t =>
  `<path d="M15 16l-7-8M49 16l7-8" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M15 16l-7-8M49 16l7-8" stroke="#e8d6b0" stroke-width="3.4" stroke-linecap="round"/>` +
  `<ellipse cx="9" cy="24" rx="8" ry="5" ${t.v('#ffffff', { lo: .15 })} ${S} transform="rotate(-15 9 24)"/><ellipse cx="55" cy="24" rx="8" ry="5" ${t.v('#ffffff', { lo: .15 })} ${S} transform="rotate(15 55 24)"/>` +
  `<ellipse cx="9" cy="24" rx="4" ry="2.2" fill="#ffb3c6" transform="rotate(-15 9 24)"/><ellipse cx="55" cy="24" rx="4" ry="2.2" fill="#ffb3c6" transform="rotate(15 55 24)"/>` +
  `<path d="M14 18c4-9 32-9 36 0 4 10 2 22-2 30H16c-4-8-6-20-2-30z" ${t.v('#ffffff', { lo: .14 })} ${S}/>` +
  `<path d="M18 15c6 2 8 8 4 12-6-2-8-8-4-12zM45 25c4-2 6 2 4 7-4 0-6-4-4-7z" fill="#2b2b2b"/>` +
  `<ellipse cx="32" cy="47" rx="16" ry="10" ${t.v('#ffb3c6')} ${S}/>` +
  `<ellipse cx="26" cy="47" rx="2.4" ry="3" fill="#8a3a4a"/><ellipse cx="38" cy="47" rx="2.4" ry="3" fill="#8a3a4a"/>` +
  eye(24, 31, 3) + eye(40, 31, 3) + gl(22, 22, 4, 2));

D.aviao = mk('aviao', t =>
  `<path d="M8 50c4-1 6 2 10 1M44 12c4-1 6 2 10 1" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>` +
  `<path d="M28 30l-9-17h9l15 17z" ${t.v('#ef5b5b')} ${S}/>` +
  `<path d="M5 35c0-4 4-6 10-6h31c8 0 13 3 13 6s-5 6-13 6H15c-6 0-10-2-10-6z" ${t.v('#ffffff', { lo: .18, cy: .2 })} ${S}/>` +
  `<path d="M7 33l-4-11h6.5l7 11z" ${t.v('#3b82f6')} ${S}/>` +
  `<path d="M28 40l-9 15h9l15-15z" ${t.v('#ef5b5b')} ${S}/>` +
  `<path d="M52 30c3 1 5 3 5 5l-7-.5z" fill="#7fd0ff" ${S1}/>` +
  [44, 37, 30, 23].map(x => `<circle cx="${x}" cy="34" r="2.3" ${t.v('#7fd0ff')} ${S1}/>`).join('') +
  `<path d="M12 39h34" stroke="#3b82f6" stroke-width="1.6" opacity=".7"/>` + gl(22, 31, 8, 1.6, 0, .8) +
  `<g transform="translate(59 35)"><ellipse rx="1.6" ry="8" fill="#9aa5b1" ${S1}/><circle r="1.8" fill="${INK}"/></g>`);

D.abacaxi = mk('abacaxi', t => {
  const body = '<ellipse cx="32" cy="42" rx="15" ry="18"/>';
  return sh(32, 15, 60.5) +
    `<path d="M32 26c-6-6-4-15 0-21 4 6 6 15 0 21zM32 26c-10-4-15-11-14-18 7 1 12 8 14 18zM32 26c10-4 15-11 14-18-7 1-12 8-14 18zM32 26c-12-1-18-5-20-11 8-1 15 3 20 11zM32 26c12-1 18-5 20-11-8-1-15 3-20 11z" ${t.v('#3fae4c')} ${S}/>` +
    `<ellipse cx="32" cy="42" rx="15" ry="18" ${t.v('#ffc23d')}/>` +
    `<g ${t.clip(body)} stroke="#c98a00" stroke-width="1.6" opacity=".9"><path d="M12 30l40 34M12 40l34 30M16 22l40 34M12 20l40 34M52 30L12 64M52 40L18 70M48 22L8 56M52 20L12 54"/></g>` +
    `<g ${t.clip(body)}>` + [[26, 34], [38, 34], [32, 40], [26, 46], [38, 46], [32, 52], [20, 40], [44, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.1" fill="#8a5a00"/>`).join('') + `</g>` +
    `<ellipse cx="32" cy="42" rx="15" ry="18" fill="none" ${S}/>` + gl(25, 34, 3, 7, 10, .45);
});

D.estrela = mk('estrela', t =>
  sh(32, 14, 60) +
  `<path d="M32 4l8.4 16.6 18.4 2.6-13.3 13 3.1 18.3L32 45.8l-16.6 8.7 3.1-18.3-13.3-13 18.4-2.6z" ${t.v('#ffd23f', { cy: .35 })} ${S}/>` +
  `<path d="M32 11l5 10" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>` +
  eye(26.5, 30, 2.4) + eye(37.5, 30, 2.4) + blush(23, 35, 2) + blush(41, 35, 2) + smile(32, 36, 3));

D.envelope = mk('envelope', t =>
  sh(32, 22) +
  `<rect x="7" y="16" width="50" height="36" rx="4" ${t.v('#fffaf0', { lo: .1 })} ${S}/>` +
  `<path d="M7 50l19-16M57 50L38 34" fill="none" stroke="#e3cfa6" stroke-width="2"/>` +
  `<path d="M7 19l25 19 25-19" ${t.l('#fff3dc', '#f3dfbb')} ${S}/>` +
  `<path d="M32 44c-7-5-10-9-7-12 2-2 5-1 7 1.5 2-2.5 5-3.5 7-1.5 3 3 0 7-7 12z" ${t.v('#ef4b5b')} ${S1}/>` +
  `<rect x="44" y="20" width="9" height="10" rx="1" fill="#7fd0ff" ${S1} opacity=".9"/>`);

D.iglu = mk('iglu', t => {
  const dome = '<path d="M6 51a26 26 0 0 1 52 0z"/>';
  return `<path d="M0 51h64v13H0z" ${t.l('#ffffff', '#cfe8fb')}/>` +
    `<path d="M6 51a26 26 0 0 1 52 0z" ${t.v('#f2faff', { lo: .2 })}/>` +
    `<g ${t.clip(dome)} stroke="#9fc8e8" stroke-width="1.8"><path d="M4 41h56M8 32h48M14 24h36M22 17h20M18 51V41M32 41V32M46 51V41M24 32v-8M40 32v-8M31 24v-7"/></g>` +
    `<path d="M6 51a26 26 0 0 1 52 0z" fill="none" ${S}/>` +
    `<path d="M24 51a8 8 0 0 1 16 0z" ${t.v('#3f5f86', { cy: .2 })} ${S}/>` +
    `<path d="M2 51h60" fill="none" ${S}/>` + gl(20, 32, 6, 2.4, -35, .8) +
    `<path d="M50 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#7fd0ff"/>`;
});

D.ima = mk('ima', t =>
  sh(32, 18) +
  `<path d="M13 14v18a19 19 0 0 0 38 0V14H39v18a7 7 0 0 1-14 0V14z" ${t.v('#ef4545')} ${S}/>` +
  `<rect x="13" y="7" width="12" height="11" rx="1.5" ${t.v('#dfe5ec')} ${S}/><rect x="39" y="7" width="12" height="11" rx="1.5" ${t.v('#dfe5ec')} ${S}/>` +
  gl(18, 30, 2, 8, 0, .5) +
  `<path d="M5 5l4 4M59 5l-4 4M3 15h5M61 15h-5" stroke="#ffb400" stroke-width="2.6" stroke-linecap="round"/>`);

D.olho = mk('olho', t =>
  `<path d="M3 34c8-13 18-19 29-19s21 6 29 19c-8 13-18 19-29 19S11 47 3 34z" ${t.v('#ffffff', { lo: .12 })} ${S}/>` +
  `<circle cx="32" cy="34" r="12" ${t.v('#3b82f6', { hi: .35 })} ${S}/>` +
  `<circle cx="32" cy="34" r="5.5" fill="#15100a"/><circle cx="28" cy="29.5" r="3" fill="#fff"/><circle cx="36" cy="38" r="1.4" fill="#fff"/>` +
  `<path d="M13 19l3 5M23 13l1.5 6M41 13l-1.5 6M51 19l-3 5" fill="none" ${S}/>`);

D.onibus = mk('onibus', t =>
  sh(32, 27, 58) +
  `<rect x="3" y="12" width="58" height="36" rx="7" ${t.v('#ffd23f', { cy: .2 })} ${S}/>` +
  [9, 21, 33].map(x => `<rect x="${x}" y="18" width="10" height="11" rx="2" ${t.l('#bfeaff', '#5ab8ef')} ${S1}/>`).join('') +
  `<rect x="46" y="18" width="10" height="22" rx="2" ${t.l('#bfeaff', '#5ab8ef')} ${S1}/>` +
  `<path d="M3 35h41" stroke="#ef5b5b" stroke-width="3.4"/>` + gl(14, 15, 9, 1.4, 0, .7) +
  `<rect x="56" y="40" width="5" height="3" rx="1" fill="#fff3a0" ${S1}/>` +
  [16, 46].map(x => `<circle cx="${x}" cy="48" r="6.5" ${t.v('#3a3a3a', { hi: .3 })} ${S}/><circle cx="${x}" cy="48" r="2.6" fill="#cfd6e0"/>`).join(''));

D.urso = mk('urso', t =>
  sh(32, 20, 60) +
  `<circle cx="15" cy="15" r="9" ${t.v('#a0703f')} ${S}/><circle cx="49" cy="15" r="9" ${t.v('#a0703f')} ${S}/>` +
  `<circle cx="15" cy="15" r="4.5" fill="#e8bd90"/><circle cx="49" cy="15" r="4.5" fill="#e8bd90"/>` +
  `<circle cx="32" cy="34" r="23" ${t.v('#b07a45')} ${S}/>` + gl(22, 20, 6, 3) +
  `<ellipse cx="32" cy="43" rx="11" ry="8.5" ${t.v('#f0cfa6')} ${S1}/>` +
  `<ellipse cx="32" cy="38.5" rx="4.4" ry="3.2" fill="#2b1a10"/><circle cx="30.6" cy="37.6" r="1.1" fill="#fff"/>` +
  `<path d="M32 42v2M28 45c2 2 6 2 8 0" fill="none" ${S1}/>` +
  eye(23.5, 30, 2.8) + eye(40.5, 30, 2.8) + blush(19, 37) + blush(45, 37));

D.pipoca = mk('pipoca', t => {
  const pops = [[20, 15], [32, 10], [44, 15], [25, 21], [39, 21], [15, 23], [49, 23], [32, 19]];
  const cup = '<path d="M13 25h38l-5 33H18z"/>';
  return sh(32, 15, 60) +
    pops.map(([x, y]) => `<g ${S1}><circle cx="${x - 2.5}" cy="${y + 1}" r="4.2" ${t.v('#fff6d6', { lo: .12 })}/><circle cx="${x + 2.5}" cy="${y + 1}" r="4.2" ${t.v('#fff6d6', { lo: .12 })}/><circle cx="${x}" cy="${y - 2}" r="4.4" ${t.v('#fffbea', { lo: .1 })}/></g>`).join('') +
    `<g ${t.clip(cup)}><path d="M13 25h38l-5 33H18z" fill="#fff"/><path d="M17 25l3 33h6l-1-33zM31 25v33h6l1-33zM45 25l-2 33h3l5-33z" fill="#ef4b4b"/>` +
    `<path d="M13 25h38l-5 33H18z" ${t.v('#ffffff', { hi: 0, lo: .3, cx: .3 })} opacity=".35"/></g>` +
    `<path d="M13 25h38l-5 33H18z" fill="none" ${S}/><path d="M12 25h40" fill="none" ${S}/>` + gl(19, 36, 1.6, 7, 0, .55);
});

D.peixe = mk('peixe', t =>
  `<path d="M44 32l16-12v24z" ${t.v('#ff8a1f')} ${S}/>` +
  `<path d="M26 18c4-6 12-6 16-2zM26 46c4 6 12 6 16 2z" ${t.v('#ff8a1f')} ${S}/>` +
  `<ellipse cx="28" cy="32" rx="22" ry="15" ${t.v('#ffa94d')} ${S}/>` +
  `<path d="M24 19c4 6 4 20 0 26" fill="none" stroke="#e8731a" stroke-width="2.4"/>` +
  [[33, 27], [39, 32], [33, 37], [45, 27], [45, 37]].map(([x, y]) => `<path d="M${x - 2} ${y - 2.4}c2.6 0 4 1.2 4 2.4" fill="none" stroke="#e8731a" stroke-width="1.4" stroke-linecap="round"/>`).join('') +
  gl(20, 23, 6, 2.6) + `<circle cx="15" cy="28" r="4" fill="#fff" ${S1}/>` + eye(15.5, 28.5, 2.2) +
  `<path d="M7 36c2 1.4 4 1.4 6 0" fill="none" ${S1}/>` + blush(16, 35, 2) +
  `<circle cx="6" cy="18" r="2.2" fill="#bfeaff" ${S1}/><circle cx="10" cy="11" r="1.5" fill="#bfeaff" ${S1}/>`);

D.banana = mk('banana', t =>
  sh(36, 18) +
  `<path d="M12 13c-5 19 6 39 31 43 8 1 13-2 13-4-21-4-35-18-35-38z" ${t.v('#ffe066', { cx: .6, cy: .6 })} ${S}/>` +
  `<path d="M20 15c2 13 11 25 27 33" fill="none" stroke="#e0b800" stroke-width="2"/>` +
  `<path d="M15 20c0 12 6 24 17 31" fill="none" stroke="#fff6b0" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>` +
  `<path d="M9 9l2.5 6.5 9-2-2.5-6.5z" ${t.v('#8a5a32')} ${S}/>` +
  `<path d="M55 51.5l4 2-2.4 3.2-4-1.2z" fill="#5a3410"/><circle cx="36" cy="44" r="1" fill="#8a5a32"/><circle cx="42" cy="47" r=".8" fill="#8a5a32"/>`);

D.bone = mk('bone', t =>
  sh(34, 22) +
  `<path d="M5 42h42c9 0 15 3 15 7H10c-5 0-5-7-5-7z" ${t.v('#2a62c0', { cy: .2 })} ${S}/>` +
  `<path d="M9 42c0-17 10-28 23-28s23 11 23 28z" ${t.v('#3b82f6')} ${S}/>` +
  `<path d="M32 14v28M20 19c4 6 6 15 6 23M44 19c-4 6-6 15-6 23" fill="none" stroke="#2a62c0" stroke-width="1.8"/>` +
  `<circle cx="32" cy="14" r="3.2" ${t.v('#ef5b5b')} ${S1}/>` +
  `<path d="M26 30a6 6 0 0 1 12 0z" fill="#ffd23f" ${S1}/>` + gl(20, 24, 6, 2.6, -40, .55));

D.macaco = mk('macaco', t =>
  sh(32, 20, 60) +
  `<circle cx="10" cy="31" r="8.5" ${t.v('#8a5a32')} ${S}/><circle cx="54" cy="31" r="8.5" ${t.v('#8a5a32')} ${S}/>` +
  `<circle cx="10" cy="31" r="4.4" fill="#f0c9a0"/><circle cx="54" cy="31" r="4.4" fill="#f0c9a0"/>` +
  `<circle cx="32" cy="31" r="22" ${t.v('#94603a')} ${S}/><path d="M26 10c2 3 6 4 6 0 2 3 5 3 6 0" fill="none" ${S1}/>` +
  `<path d="M19 27c0-9 26-9 26 0 6 4 6 23-13 23S13 31 19 27z" ${t.v('#f3d2ad', { cy: .2 })} ${S1}/>` +
  eye(25, 26, 3) + eye(39, 26, 3) + `<circle cx="29" cy="36" r="1.5" fill="#2b1a10"/><circle cx="35" cy="36" r="1.5" fill="#2b1a10"/>` +
  `<path d="M24 41c4 5 12 5 16 0" ${t.v('#c2414b')} ${S1}/>` + blush(20, 35) + blush(44, 35) + gl(22, 16, 5, 2.4));

D.mala = mk('mala', t =>
  sh(32, 24) +
  `<path d="M23 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" fill="none" stroke="${INK}" stroke-width="5.2" stroke-linecap="round"/><path d="M23 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" fill="none" stroke="#6e4019" stroke-width="2.6" stroke-linecap="round"/>` +
  `<rect x="7" y="18" width="50" height="37" rx="7" ${t.v('#cf7e3c')} ${S}/>` +
  `<path d="M7 31h50" stroke="#8a4a1e" stroke-width="2.6"/><path d="M18 18v37M46 18v37" stroke="#a8622c" stroke-width="3.2"/>` +
  `<rect x="27" y="26" width="10" height="9" rx="2" ${t.v('#ffd23f')} ${S1}/><circle cx="32" cy="30.5" r="1.3" fill="${INK}"/>` +
  gl(15, 23, 5, 1.8, 0, .55) + `<rect x="40" y="40" width="11" height="8" rx="1.5" fill="#fff" ${S1} transform="rotate(-8 45 44)"/>`);

D.tambor = mk('tambor', t => {
  const body = '<path d="M11 27v20c0 5 9 10 21 10s21-5 21-10V27z"/>';
  return sh(32, 22, 60) +
    `<path d="M11 27v20c0 5 9 10 21 10s21-5 21-10V27" ${t.v('#ef4b4b', { cy: .4 })} ${S}/>` +
    `<g ${t.clip(body)} stroke="#ffd23f" stroke-width="2.4" fill="none"><path d="M11 31l8 22 7-22 6 22 6-22 7 22 8-22"/></g>` +
    [17, 32, 47].map(x => `<circle cx="${x}" cy="${x === 32 ? 31 : 30}" r="1.6" fill="#ffd23f" ${S1}/>`).join('') +
    `<path d="M11 47c0 5 9 10 21 10s21-5 21-10" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/>` +
    `<path d="M11 47c0 5 9 10 21 10s21-5 21-10" fill="none" ${S}/>` +
    `<ellipse cx="32" cy="27" rx="21" ry="8" ${t.v('#fffaf0', { cy: .2, lo: .12 })} ${S}/>` +
    `<path d="M17 6l14 18M49 6L35 24" stroke="${INK}" stroke-width="5.4" stroke-linecap="round"/><path d="M17 6l14 18M49 6L35 24" stroke="#c98a4a" stroke-width="3" stroke-linecap="round"/>` +
    `<circle cx="16" cy="5" r="4" ${t.v('#ffffff', { lo: .15 })} ${S1}/><circle cx="50" cy="5" r="4" ${t.v('#ffffff', { lo: .15 })} ${S1}/>` +
    gl(16, 38, 2, 6, 0, .45);
});

D.trem = mk('trem', t =>
  `<circle cx="13" cy="6" r="4" fill="#e6edf3" ${S1}/><circle cx="20" cy="3.5" r="3" fill="#e6edf3" ${S1}/>` +
  `<path d="M9 10h9v12H9z" ${t.v('#3a3a3a', { hi: .3 })} ${S}/><path d="M7 9h13" ${S}/>` +
  `<rect x="5" y="22" width="31" height="24" rx="3" ${t.v('#4cc26a')} ${S}/>` +
  `<rect x="35" y="13" width="23" height="33" rx="3" ${t.v('#2f9a4a')} ${S}/><path d="M33 13h27" ${S}/>` +
  `<rect x="40" y="18" width="13" height="11" rx="2" ${t.l('#bfeaff', '#5ab8ef')} ${S1}/>` +
  `<path d="M5 34h31M35 36h23" stroke="#ffd23f" stroke-width="2.6"/>` + gl(13, 26, 6, 1.6, 0, .6) +
  `<path d="M1 47l5-4" fill="none" ${S}/>` +
  [15, 31, 47].map(x => `<circle cx="${x}" cy="50" r="6.2" ${t.v('#ef5b5b')} ${S}/><circle cx="${x}" cy="50" r="2" fill="${INK}"/>`).join('') +
  `<path d="M1 58.5h62" ${S}/>`);

D.dente = mk('dente', t =>
  sh(32, 13, 60.5) +
  `<path d="M13 18c0-9 9-13 19-9 10-4 19 0 19 9 0 10-4 15-6 25-2 10-4 16-8 16s-4-10-5-14c-1 4-1 14-5 14s-6-6-8-16c-2-10-6-15-6-25z" ${t.v('#ffffff', { lo: .14 })} ${S}/>` +
  eye(25, 25, 2.6) + eye(39, 25, 2.6) + blush(21, 31) + blush(43, 31) + smile(32, 31, 3.4) +
  gl(21, 15, 3, 6, 10, .9) + `<path d="M50 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#7fd0ff"/>`);

D.dinossauro = mk('dinossauro', t =>
  sh(32, 24) +
  `<path d="M22 30l-4-7 6 3zM30 27l-1-8 5 6zM38 30l3-7 1 7z" fill="#ffb21f" ${S1}/>` +
  `<path d="M5 50c6 0 10-2 14-6 2 6 6 10 14 10h7l2 5h6l-1-7c6-4 8-10 8-18V22c0-8 4-12 6-12-4-5-15-3-17 5-1 6 0 14-4 18-6-4-14-4-20 0-6 4-10 13-17 17z" ${t.v('#6cc24a')} ${S}/>` +
  `<path d="M30 52v6M22 49v8" fill="none" ${S}/>` + `<path d="M28 44c3 3 8 4 12 2" fill="none" stroke="#a8e08a" stroke-width="2.4" stroke-linecap="round"/>` +
  eye(51, 13, 2.4) + `<path d="M53 18c2 1 4 1 5 0" fill="none" ${S1}/>` + blush(49, 18, 1.8) +
  [[24, 40], [32, 38], [40, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#4a9a3a"/>`).join('') + gl(38, 22, 2, 5, 15, .45));

D.sapo = mk('sapo', t =>
  sh(32, 22) +
  `<path d="M8 37c0-10 10-17 24-17s24 7 24 17-10 18-24 18S8 47 8 37z" ${t.v('#6cc24a')} ${S}/>` +
  `<circle cx="20" cy="18" r="9" ${t.v('#6cc24a')} ${S}/><circle cx="44" cy="18" r="9" ${t.v('#6cc24a')} ${S}/>` +
  `<circle cx="20" cy="18" r="5.4" fill="#fff"/><circle cx="44" cy="18" r="5.4" fill="#fff"/>` + eye(21, 19, 3) + eye(45, 19, 3) +
  `<path d="M16 37c8 8 24 8 32 0" fill="none" ${S}/>` + blush(16, 42, 3) + blush(48, 42, 3) +
  `<ellipse cx="32" cy="47" rx="10" ry="4" fill="#c8f0a8" opacity=".7"/>` + gl(18, 28, 5, 2.2) +
  `<path d="M10 54c-3 2-3 4 0 4h6M54 54c3 2 3 4 0 4h-6" ${t.v('#5cb23c')} ${S1}/>`);

D.sorvete = mk('sorvete', t => {
  const cone = '<path d="M19 33l13 27 13-27z"/>';
  return `<path d="M19 33l13 27 13-27z" ${t.v('#e8b46a')} ${S}/>` +
    `<g ${t.clip(cone)} stroke="#c98a3a" stroke-width="1.6"><path d="M16 38l28 20M18 32l28 20M48 38L20 58M46 32L18 52"/></g>` +
    `<path d="M19 33l13 27 13-27z" fill="none" ${S}/>` +
    `<path d="M17 29c-3-10 5-17 15-17s18 7 15 17c-2 4-6 2-8 4s-5 0-7 2-5-2-7-1-6-1-8-5z" ${t.v('#ff8fb8')} ${S}/>` +
    `<path d="M21 31c1 3 3 4 4 7M41 31c0 3-1 5-2 7" fill="none" stroke="#ff8fb8" stroke-width="3.2" stroke-linecap="round"/>` +
    `<circle cx="32" cy="9" r="4.6" ${t.v('#e11d48')} ${S}/><path d="M33 5c1-3 3-4 5-4" fill="none" ${S1}/>` +
    [['#3b82f6', 24, 19, 30], ['#ffd23f', 37, 17, -20], ['#4cc26a', 30, 24, 60], ['#fff', 41, 24, 20], ['#8f6bff', 23, 26, -40]].map(([c, x, y, r]) => `<rect x="${x}" y="${y}" width="4.4" height="1.8" rx=".9" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`).join('') +
    gl(24, 17, 4, 2);
});

D.leao = mk('leao', t =>
  sh(32, 20, 61) +
  `<g ${S}>${Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2, x = (32 + Math.cos(a) * 20).toFixed(1), y = (32 + Math.sin(a) * 20).toFixed(1); return `<circle cx="${x}" cy="${y}" r="9" ${t.v('#e8822a', { lo: .2 })}/>`; }).join('')}</g>` +
  `<circle cx="16" cy="18" r="5" ${t.v('#ffc35a')} ${S}/><circle cx="48" cy="18" r="5" ${t.v('#ffc35a')} ${S}/>` +
  `<circle cx="32" cy="33" r="18" ${t.v('#ffc35a')} ${S}/>` + gl(24, 22, 5, 2.4) +
  `<ellipse cx="32" cy="41" rx="8" ry="5.5" fill="#fff0cc"/>` +
  eye(25.5, 30, 2.6) + eye(38.5, 30, 2.6) + blush(21, 36) + blush(43, 36) +
  `<path d="M28.5 36h7l-3.5 3.5z" fill="#8a4a1e" ${S1}/><path d="M32 39.5v2M27.5 42c2 2 6.5 2 9 0" fill="none" ${S1}/>`);

D.lapis = mk('lapis', t =>
  sh(32, 20) +
  `<g transform="rotate(-38 32 32)">` +
  `<rect x="12" y="24" width="34" height="16" ${t.l('#ffe066', '#e6a800')} ${S}/>` +
  `<path d="M12 29.3h34M12 34.6h34" stroke="#c98a00" stroke-width="1.4"/>` +
  `<path d="M46 24l14 8-14 8z" ${t.v('#f2d7a2')} ${S}/><path d="M55 29.2l5 2.8-5 2.8z" fill="#3a3a3a"/>` +
  `<rect x="9" y="23" width="5" height="18" fill="#cfd6e0" ${S1}/>` +
  `<rect x="2" y="24" width="8" height="16" rx="3.5" ${t.v('#ff8fb8')} ${S}/>` +
  `<path d="M14 26.5h30" stroke="#fff" stroke-width="1.6" opacity=".7"/></g>`);

D.navio = mk('navio', t =>
  `<circle cx="44" cy="5" r="3.6" fill="#e6edf3" ${S1}/><circle cx="50" cy="3" r="2.6" fill="#e6edf3" ${S1}/>` +
  `<rect x="37" y="9" width="9" height="14" rx="1.5" ${t.v('#ef5b5b')} ${S}/><path d="M37 13h9" stroke="#fff" stroke-width="2.4"/>` +
  `<rect x="15" y="21" width="36" height="15" rx="2.5" ${t.v('#ffffff', { lo: .14 })} ${S}/>` +
  [23, 33, 43].map(x => `<circle cx="${x}" cy="28.5" r="3" ${t.v('#7fd0ff')} ${S1}/>`).join('') +
  `<path d="M5 36h54l-8 15H13z" ${t.v('#ef4b4b', { cy: .2 })} ${S}/><path d="M7 40h50" stroke="#fff" stroke-width="2.4"/>` +
  `<path d="M0 53c5-3 9 3 13 0s9 3 13 0 9 3 13 0 9 3 13 0 9 3 12 0v11H0z" ${t.l('#7fd3ff', '#2f8ee0')}/>` +
  `<path d="M0 53c5-3 9 3 13 0s9 3 13 0 9 3 13 0 9 3 13 0 9 3 12 0" fill="none" stroke="#fff" stroke-width="2" opacity=".9"/>`);

D.nariz = mk('nariz', t =>
  sh(33, 15) +
  `<path d="M30 6c-4 14-14 26-14 36 0 8 6 12 14 12s20-2 20-10c0-6-6-8-10-8C36 28 36 16 30 6z" ${t.v('#ffc1a1', { cx: .3 })} ${S}/>` +
  `<ellipse cx="28" cy="46" rx="4" ry="2.8" fill="#9a4a3e"/><ellipse cx="42" cy="45" rx="3.4" ry="2.4" fill="#9a4a3e"/>` +
  gl(24, 30, 2.6, 8, 15, .7) + blush(20, 44, 3));

D.flor = mk('flor', t =>
  sh(32, 13, 61) +
  `<path d="M32 36v24" stroke="${INK}" stroke-width="5.6" stroke-linecap="round"/><path d="M32 36v24" stroke="#4cae4c" stroke-width="3" stroke-linecap="round"/>` +
  `<path d="M32 50c-6-8-15-8-17-4 4 4 11 6 17 4zM32 46c6-8 15-8 17-4-4 4-11 6-17 4z" ${t.v('#5cc35c')} ${S}/>` +
  Array.from({ length: 6 }, (_, i) => { const a = i / 6 * Math.PI * 2 - Math.PI / 2, x = (32 + Math.cos(a) * 11).toFixed(1), y = (24 + Math.sin(a) * 11).toFixed(1); return `<circle cx="${x}" cy="${y}" r="9" ${t.v('#ff7eb0')} ${S}/>`; }).join('') +
  `<circle cx="32" cy="24" r="8" ${t.v('#ffd23f')} ${S}/>` + eye(29, 23, 1.8) + eye(35, 23, 1.8) + smile(32, 27, 2) + blush(27, 27, 1.4) + blush(37, 27, 1.4));

D.foguete = mk('foguete', t =>
  `<path d="M25 49l7 14 7-14z" ${t.v('#ff8a1f', { cy: 0 })}/><path d="M28 49l4 8 4-8z" fill="#ffe066"/>` +
  `<path d="M20 37l-9 13h11zM44 37l9 13H42z" ${t.v('#ef4b4b')} ${S}/>` +
  `<path d="M32 3c10 8 14 20 12 46H20C18 23 22 11 32 3z" ${t.v('#ffffff', { lo: .16, cx: .3 })} ${S}/>` +
  `<path d="M32 3c4 3 7 7 9 12H23c2-5 5-9 9-12z" ${t.v('#ef4b4b')} ${S}/>` +
  `<circle cx="32" cy="27" r="6.5" ${t.v('#7fd0ff')} ${S}/><circle cx="30" cy="25" r="2" fill="#fff" opacity=".9"/>` +
  `<path d="M28 49V40M36 49V40" stroke="#cfd6e0" stroke-width="2"/>` + gl(25, 33, 1.8, 8, 0, .7) +
  `<path d="M54 10l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM8 22l.8 2.4 2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8z" fill="#ffd23f"/>`);

D.vela = mk('vela', t =>
  sh(32, 18, 61) +
  `<circle cx="32" cy="14" r="11" fill="#ffd23f" opacity=".25"/>` +
  `<path d="M32 3c6 8 8 12 4 18-2 3-6 3-8 0-4-6-2-10 4-18z" ${t.v('#ffb400', { cy: .7 })} ${S}/><path d="M32 11c2 4 3 6 1 9-1 1-2 1-3 0-1-3 0-5 2-9z" fill="#fff3a0"/>` +
  `<path d="M32 21v6" stroke="${INK}" stroke-width="2.4"/>` +
  `<rect x="22" y="27" width="20" height="28" rx="3" ${t.v('#fff0f5', { lo: .14 })} ${S}/>` +
  `<path d="M27 27v8c0 3 4 3 4 0v-8" fill="#fff0f5" ${S1}/>` + gl(26, 40, 1.6, 7, 0, .7) +
  `<rect x="15" y="54" width="34" height="6" rx="3" ${t.v('#ffd23f')} ${S}/>`);

D.violao = mk('violao', t =>
  sh(30, 16, 61) +
  `<g transform="rotate(35 32 32)">` +
  `<rect x="29" y="3" width="6" height="28" ${t.l('#9a6a3a', '#6e4019', true)} ${S}/>` +
  `<path d="M29 9h6M29 15h6M29 21h6" stroke="#d9c7a8" stroke-width="1"/>` +
  `<rect x="27" y="-2" width="10" height="7" rx="2" ${t.v('#5a3410')} ${S}/>` +
  `<path d="M32 27c-8 0-10 6-8 10-6 2-8 8-8 12 0 8 8 14 16 14s16-6 16-14c0-4-2-10-8-12 2-4 0-10-8-10z" ${t.v('#f0aa5e')} ${S}/>` +
  `<circle cx="32" cy="43" r="5" fill="#3a2410" ${S1}/>` +
  `<path d="M30.4 4v53M33.6 4v53" stroke="#fffaf0" stroke-width=".7"/>` +
  `<rect x="27" y="53" width="10" height="3" rx="1" fill="#5a3410"/></g>` + gl(22, 46, 2.4, 5, 35, .55));

// ---------- saída ----------
const ORDEM = ['abelha', 'elefante', 'ilha', 'ovo', 'uva', 'bola', 'dado', 'foca', 'lua', 'maçã', 'nuvem', 'pato', 'sol', 'tomate', 'vaca',
  'aviao', 'abacaxi', 'estrela', 'envelope', 'iglu', 'ima', 'olho', 'onibus', 'urso', 'pipoca', 'peixe', 'banana', 'bone', 'macaco', 'mala',
  'tambor', 'trem', 'dente', 'dinossauro', 'sapo', 'sorvete', 'leao', 'lapis', 'navio', 'nariz', 'flor', 'foguete', 'vela', 'violao'];
const PICS = {}; for (const k of ORDEM) { if (!D[k]) throw new Error('falta o desenho: ' + k); PICS[k] = D[k]; }
for (const k of Object.keys(D)) if (!ORDEM.includes(k)) throw new Error('desenho sem uso: ' + k);

const arg = process.argv.indexOf('--json');
if (arg > 0) { fs.writeFileSync(process.argv[arg + 1], JSON.stringify(PICS)); console.log(Object.keys(PICS).length, 'desenhos ->', process.argv[arg + 1]); }
else {
  const f = path.join(__dirname, '..', 'index.html'); let s = fs.readFileSync(f, 'utf8');
  const bloco = `/*PICS-START*/ // gerado por tools/desenhos.cjs: edite lá, não aqui\nconst PICS = ${JSON.stringify(PICS)};\n/*PICS-END*/`;
  const a = s.indexOf('/*PICS-START*/'), b = s.indexOf('/*PICS-END*/');
  if (a < 0 || b < 0) throw new Error('marcadores /*PICS-START*/ e /*PICS-END*/ não encontrados em index.html');
  s = s.slice(0, a) + bloco + s.slice(b + '/*PICS-END*/'.length);
  fs.writeFileSync(f, s); console.log(Object.keys(PICS).length, 'desenhos gravados em index.html (' + (bloco.length / 1024).toFixed(0) + ' KB)');
}
