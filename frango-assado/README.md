# Frango Assado (versão adulta do Lança-Penas)

Humor ácido de desenho animado para adultos: as galinhas são espetadas, assadas ou depenadas a laser. Sem sangue nem nada gráfico.

- **Mesmo motor do Lança-Penas:** a mira, a física e as 24 fases são as mesmas.
- **Diferenças:**
  - textos de "chef" e mundos com clima de churrasco;
  - dificuldade "Desafio" por padrão;
  - sem narradora infantil, sem nome da criança e sem tela de nome.
- **Armas (desbloqueadas por estrelas):**

| Arma | Estrelas | O que faz com a galinha |
|---|---|---|
| Espeto de churrasco | 0 | Fica espetada e vai junto com a lança; várias viram "ESPETINHO x2, x3…" |
| Espeto em chamas | 3 | Pega fogo e vira frango assado com fumaça |
| Laser depilador | 8 | Sai voando depenada, rosada e com tarja de "CENSURADO" |
| Machadinho | 15 | Voa para longe (frases ácidas) |
| Varinha do caos | 25 | Voa para longe com brilho |

## Como gerar

O `index.html` daqui é **gerado** a partir do Lança-Penas (`../index.html`). Não edite o `index.html` à mão; mude o script:

```sh
python3 frango-assado/tools/gerar.py
```

Cada troca confere se o trecho original existe. Se o Lança-Penas mudar e alguma troca falhar, o script para e mostra qual.

Para rodar o mesmo robô de testes nesta versão (`LP_WEAPON` escolhe a arma):

```sh
LP_PAGE=frango-assado/index.html node tests/jogar-sozinho.cjs
```

`audio/` tem só os cacarejos (`c*.mp3`) copiados do Lança-Penas.

**Atenção:** este jogo é para adultos e fica separado do jogo infantil. Ele não deve ser publicado no mesmo app nem com o mesmo nome do Lança-Penas.
