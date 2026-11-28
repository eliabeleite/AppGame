// Converte um .glb em .gltf.json (glTF em JSON com o buffer embutido em base64).
// Serve para hospedagens que não aceitam .glb (o GLTFLoader lê os dois formatos).
// Uso: node tools/glb2json.cjs modelos/tralalero.glb saida/tralalero.gltf.json
const fs = require('fs');
const [src, out] = process.argv.slice(2);
if (!src || !out) { console.error('uso: node tools/glb2json.cjs <entrada.glb> <saida.gltf.json>'); process.exit(1); }
const b = fs.readFileSync(src);
if (b.toString('utf8', 0, 4) !== 'glTF') throw new Error('não é um GLB: ' + src);
let off = 12, json = null, bin = null;
while (off < b.length) {
  const len = b.readUInt32LE(off), type = b.readUInt32LE(off + 4), data = b.subarray(off + 8, off + 8 + len);
  if (type === 0x4E4F534A) json = JSON.parse(data.toString('utf8').replace(/[\0 ]+$/, ''));
  else if (type === 0x004E4942) bin = data;
  off += 8 + len;
}
if (!json) throw new Error('GLB sem bloco JSON');
// o buffer 0 sem uri é o bloco binário do GLB; os buffers de fallback do meshopt não são lidos
json.buffers.forEach((buf, i) => {
  if (i === 0 && buf.uri === undefined) {
    if (!bin) throw new Error('GLB sem bloco binário');
    buf.uri = 'data:application/octet-stream;base64,' + bin.subarray(0, buf.byteLength).toString('base64');
  }
});
fs.writeFileSync(out, JSON.stringify(json));
console.log(out, (fs.statSync(out).size / 1024).toFixed(0) + ' KB');
