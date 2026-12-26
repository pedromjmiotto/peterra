# Mais 60 idiomas (pedido do usuário em 2026-12-26)

**Pedido:** mais 60 idiomas; a lista em ordem alfabética; conferir se todos (os 19 de antes e os novos) têm tudo para funcionar. **Publicar só depois que tudo isso acabar** (o sim já foi dado, vale uma vez, para a versão completa).

Enquanto durar, este trabalho ocupa as rodadas do ciclo, no lugar de "melhoria" e "conteúdo".

## Os 60
Critério: ter nomes de países no CLDR, regra de plural no navegador e letra no jogo (pasta `node_modules/@fontsource`), sem baixar fonte nova.

- **Letra latina (28):** af, bs, ca, cy, da, et, eu, fi, ga, gl, hr, is, jv, lb, lt, lv, ms, mt, my, nb, sk, sl, so, sq, tk, tr, vi, xh, zu
- **Cirílico e grego (10):** be, bg, el, kk, ky, mk, mn, ru, sr, uk
- **Da direita para a esquerda (4):** ar, fa, he, ur
- **Índia e vizinhos (12):** as, bn, gu, hi, kn, ml, mr, ne, or, pa, ta, te
- **Outros (6):** am, ja, ko, my, th, zh

Fora por falta de letra no jogo: khmer, laosiano, armênio, georgiano e cingalês.

## Partes
- [x] Cada idioma vira um arquivo à parte, trazido só quando escolhido (79 no arquivo principal deixariam o app lento)
- [x] Lista em ordem alfabética
- [x] Teste que cobra tudo de cada idioma
- [x] Nomes de países, moedas, línguas, regiões, meses e pontuação dos números (rodada 562)
- [ ] Capitais, estados, cidades e lugares, e as línguas que o CLDR não tem (Wikidata)
- [x] Textos, em grupos
- [ ] Escrita da direita para a esquerda
- [ ] Varredura das telas (`textos.mjs`, `fontes.mjs`)
- [ ] Versão única, APK, exe e publicação

## Textos prontos
af, am, ar, as, be, bg, bn, bs, ca, cy, da, el, et, eu, fa, fi, ga, gl, gu, he, hi, hr, is, ja, jv, kk, kn, ko, ky, lb, lt, lv, mk, ml, mn, mr, ms, mt, my, nb, ne, or, pa, ru, sk, sl, so, sq, sr, ta, te, th, tk, tr, uk, ur, vi, xh, zh, zu (60 de 60)

## Como escrever um idioma
1. Um arquivo `src/i18n/textos/<código>.txt`, uma linha por frase, na ordem de `textos/en.txt`, com os mesmos blocos "@". `{0}` é o valor; `{0|uma|várias}` tem uma forma para cada categoria de plural do idioma.
2. Quando o nome do país mudaria de forma dentro da frase, use "{0}: pergunta".
3. Fim do arquivo: verde, azul, "Vermelho:", "Laranja:" (iguais aos usados nas frases) e os 15 nomes de divisões.
   No terminal, encerre o texto com `FIM_TXT`: a linha "E" (Leste) já cortou um arquivo.
4. `npx vitest run src/i18n/montar.test.ts` confere linhas, encaixes, plurais e cores.
   Línguas próximas (hr e bs, por exemplo): dá para adaptar por troca de palavras, mas leia o resultado; "točna" trocou também "Istočna".
5. Só entra em `NOMES_IDIOMAS` (`idiomas.ts`), e portanto na lista, depois de ter os nomes de países, capitais etc.

## Falta decidir ou lembrar
- **Como os nomes chegam:** `src/i18n/nomes/<código>.json`, gerado por `scripts/dados/build-nomes-novos.mjs` e trazido por `carregarIdioma`. Países vão por código; o resto em `nomes`, do inglês para o idioma. `textoDe`, `porIdioma` e `proprio` (sem reserva) já consultam esse mapa: para capitais e lugares basta acrescentar linhas nele. Nome em inglês que serve a duas coisas com traduções diferentes (Georgia, país e estado) não pode entrar.
- `nomeEstado` (`geo.ts`) dá os estados dos EUA em inglês em todo idioma que não é pt nem es.
- Faltam no CLDR: umas 15 a 20 línguas em todos, 66 em xhosa, e as moedas em maltês (sem elas o quiz de moedas não fecha uma rodada).
- **Ligar os 60 (testado em 562, 825 de 830 testes):** as linhas para `NOMES_IDIOMAS` saem de `Intl.DisplayNames([l], {type:'language'}).of(l)` com maiúscula. Ajustar então `config.test.ts` (usa "ja" como idioma que não existe), `copias.test.ts` e `nomesRegioes.test.ts` (gl e ca coincidem de verdade com o português), e as moedas em maltês.
- As 29 notas de disputa (`disputas.json`) também precisam de tradução.
- Marcar tudo para revisão em `docs/pendencias/revisar.md`: textos traduzidos pelo modelo.
- Dos 19 de antes, filipino, iorubá e hauçá têm muitos estados e lugares sem nome na fonte; aparecem em inglês.
