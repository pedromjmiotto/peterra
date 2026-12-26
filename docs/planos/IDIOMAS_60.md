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
- [ ] Nomes de países, moedas, línguas, regiões, capitais, estados e lugares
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
- Nomes (países, capitais, moedas, línguas, datas...): um arquivo por idioma, para não engordar os JSON que todos carregam.
- O celular não traz números, datas nem plural de: be bs cy eu ga gl is jv kk ky lb mk mn mt ne or pa as my so sq tk xh zu. Gerar pelo CLDR do Node (`NUMEROS_COMO`, `PLURAL_COMO`, `nomesDatas.json`); ga, cy e mt têm plural próprio e ainda não têm par.
- fa, bn, as, mr, ne e my usam outros algarismos: forçar os comuns (`-u-nu-latn`).
- As 29 notas de disputa (`disputas.json`) também precisam de tradução.
- Marcar tudo para revisão em `docs/pendencias/revisar.md`: textos traduzidos pelo modelo.
- Dos 19 de antes, filipino, iorubá e hauçá têm muitos estados e lugares sem nome na fonte; aparecem em inglês.
