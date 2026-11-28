// Converte um .glb em .glb.txt (o mesmo arquivo em base64), que o jogo decodifica sozinho.
// Serve para hospedagens que não aceitam .glb e bloqueiam downloads de endereços data: (ex.: artefatos do Claude).
// Uso: node tools/glb2txt.cjs modelos/tralalero.glb saida/tralalero.glb.txt
const fs = require('fs');
const [src, out] = process.argv.slice(2);
if (!src || !out) { console.error('uso: node tools/glb2txt.cjs <entrada.glb> <saida.glb.txt>'); process.exit(1); }
const b = fs.readFileSync(src);
if (b.toString('utf8', 0, 4) !== 'glTF') { console.error('não é um GLB: ' + src); process.exit(1); }
fs.writeFileSync(out, b.toString('base64'));
console.log(out, (fs.statSync(out).size / 1024).toFixed(0) + ' KB');
