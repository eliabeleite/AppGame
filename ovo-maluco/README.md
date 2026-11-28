# Ovo Maluco

Jogo de letras e sons para crianças de 4 anos: a narradora pede uma letra ("Cadê a letra Bê?") ou o som inicial de uma palavra ("Com que letra começa *bola*?"). Cada 5 acertos chocam um ovo e nasce uma criatura maluca para o Zoológico.

- Começa pelas vogais e libera 2 letras novas quando a criança vai bem; repete mais as letras que ela erra.
- Área dos pais (engrenagem, pergunta de multiplicação): modo de letras, adicionar criaturas com imagens do próprio aparelho, apagar progresso.
- Criaturas em 3D: modeladas em `tools/modelos.js` (Three.js) e renderizadas em `img/criaturas/` com `npm install && npm run render3d` (requer Playwright).
- Modelos do Tripo Studio: `modelos/<id>.glb` (tabela `GLB` em `index.html`) substitui o modelo montado no visualizador 3D; se não carregar, volta ao modelo de `tools/modelos.js`. O PNG dessas criaturas é renderizado do GLB e o `render3d` não o sobrescreve (lista `FEITOS_NO_TRIPO`). Para hospedagens que não servem `.glb` (ex.: artefato do Claude): `node tools/glb2txt.cjs modelos/x.glb x.glb.txt` e troque a `url` para o `.glb.txt`. Hoje: Tralalero, Tung, Chimpanzini, Ballerina, Cocofanto, Bombardiro e Lirilì.
- Figuras das palavras (avião, abacaxi…): SVG gerado por `node tools/desenhos.cjs` (degradês, brilho, sombra; sem API externa). Edite lá; o script reescreve o bloco `/*PICS-START*/…/*PICS-END*/` do `index.html`.
- Falas: `python ../scripts/gen-audio.py` dentro desta pasta (Fish Audio; veja o script).

**Uso privado.** As 10 primeiras criaturas (Tung Tung Tung Sahur, Tralalero Tralala etc.) são fan art de memes de terceiros, feitas só para a família. Antes de publicar ou vender, remova-as (`privado: true` em `index.html` e `tools/modelos.js`) e apague as imagens correspondentes.
