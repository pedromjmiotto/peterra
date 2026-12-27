# Rodadas 561 a 580

### Rodada 561 — Textos em amárico e birmanês: os 60 estão escritos

- **Escritos:** amárico e birmanês. São 60 de 60. Eles continuam fora da lista do app até os nomes de países, capitais e lugares ficarem prontos, que é a próxima etapa do plano.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em amárico e birmanês: os 60 idiomas escritos".

### Rodada 562 — Nomes de países, moedas, línguas e meses nos 60 idiomas

- **Nomes:** os 60 idiomas têm agora os nomes de países, regiões, moedas, línguas, dias e meses, num arquivo por idioma, trazido só quando ele é escolhido. Tudo da fonte Unicode CLDR.
- **Números e calendário:** cada idioma novo tem a pontuação certa nos números, com os algarismos comuns, e o calendário comum (o persa e o tailandês usariam outro). O xhosa usa a pontuação do inglês, porque o celular não tem a dele.
- **Digitar:** em hindi, tâmil, tailandês, birmanês e parecidos, as vogais escritas como marca agora contam; antes seriam apagadas. O português e os outros idiomas atuais não mudam.
- **Faltam:** capitais, estados e lugares; umas 15 a 20 línguas em cada idioma (66 em xhosa); as moedas em maltês.
- **Arquivos:** `scripts/dados/build-nomes-novos.mjs`, `scripts/dados/nomes-aceitos.mjs`, `src/i18n/{idiomas,nomes.test}.ts`, `src/i18n/nomes/`, `src/data/{nomesPaises,nomesRegioes,aliases,geo}.ts`, `src/game/normalizar.ts`, `src/diario/semana.ts`, docs.
- **Verificação:** com os 60 ligados só para testar, 825 de 830 testes passaram, e as 5 falhas estão explicadas no plano. Desligados de novo, todas as etapas do `npm run check`. Telas não vistas nos idiomas novos.
- **Commit:** "Nomes de países, moedas, línguas e meses nos 60 idiomas".

### Rodada 563 — "Texto grande" aumenta também os menus e os títulos

- **Antes:** com "Texto grande", os títulos, os botões dos menus, as abas, os Ajustes e parte das Estatísticas, do Modo estudo e do Desafio diário ficavam do mesmo tamanho.
- **Agora:** 34 tamanhos fixos multiplicam por `--escala-texto` (1 no normal, 1,18 no grande). No tamanho normal nada muda.
- **Fica como estava:** a barra de cima durante o jogo, que tem conta própria para caber.
- **Arquivos:** `src/index.css`, `src/components/{Abas,ListaItens,Reacao}.css`, `src/diario/Diario.css`, `src/estatisticas/Estatisticas.css`, `src/estudo/Estudo.css`, `src/usuarios/Usuarios.css`, docs.
- **Verificação:** `textos.mjs` com letra grande em pt, fr e hu (360 px) e de (320 px), umas 29 telas em cada: nenhum texto cortado nem fora da tela. Fotos do início, Modo treino, Modo estudo e Ajustes. Todas as etapas do `npm run check`. Não testado num celular de verdade.
- **Commit:** "Texto grande aumenta também os menus e os títulos".

### Rodada 564 — Capitais, estados e lugares nos 60 idiomas

- **Nomes:** 7.931 lugares consultados na Wikidata. Em russo, japonês, chinês, hindi e árabe, uns 3.000 estados cada; em xhosa, 53. Sem nome na fonte, aparece o inglês.
- **Corrigido antes de entrar:** dois estados do mesmo país com o mesmo nome traduzido ("Altai") travariam o modo digitar; ficam com o inglês. Um estado sem tradução pegava o nome da capital homônima (Buenos Aires).
- **Estados dos EUA:** nos idiomas novos já saem traduzidos.
- **Peso:** 8 MB de nomes, um arquivo por idioma, trazido só quando escolhido.
- **Falta:** o quiz de moedas em maltês, a escrita da direita para a esquerda, as notas de disputa e ver as telas.
- **Arquivos:** `scripts/dados/{baixar-nomes-novos,build-nomes-novos}.mjs`, `data/fontes/wikidata-nomes-novos.json`, `src/i18n/`, `src/data/{geo,nomesEstadosAmerica}.ts`, `src/dominio/DominioAmerica.tsx`, `ferramentas/testar-idiomas.sh`, testes, docs.
- **Verificação:** com os 60 ligados só para testar, 888 de 889 testes. Desligados, todas as etapas do `npm run check`. Telas não vistas.
- **Commit:** "Capitais, estados e lugares nos 60 idiomas".

### Rodada 565 — Árabe, persa, hebraico e urdu da direita para a esquerda

- **Menus, estudo, perguntas e painel do computador:** viram por inteiro nesses quatro idiomas (`dir` na página e medidas de começo e fim no lugar de esquerda e direita).
- **Quiz de mapa:** os botões ficam onde estavam, porque as folgas do mapa são contadas a partir deles; só o texto corre ao contrário.
- **Letra certa desde a abertura:** a escrita do idioma escolhido vem logo, e não depois de 1,5 s; antes a tela inicial abria com outra letra. Japonês usa o desenho japonês dos ideogramas.
- **Dias da semana no painel do computador:** em suaíli apareciam cinco "Jum" (defeito antigo, no site também); agora vale a inicial. Hebraico e vietnamita repetiam a palavra "dia".
- **Listas e datas:** vírgula própria em ar, fa, ur, ja e zh; ano primeiro em ja, ko e zh.
- **Moedas em maltês:** sempre 4 opções.
- **Arquivos:** CSS de `src/`, `src/config.ts`, `src/main.tsx`, `src/fontes/escritas.ts`, `src/i18n/idiomas.ts`, `src/diario/`, `src/components/{Nivel,PainelLado}.tsx`, `src/extras/Extras.tsx`, telas com listas, docs.
- **Verificação:** com os idiomas ligados só para testar, fotos em ar, ur e ja (360 px) e he (1280 px); `textos.mjs` nos quatro da direita para a esquerda, 28 telas cada, sem texto cortado (feita antes dos últimos ajustes). Teste novo dos dias da semana em todo idioma. Todas as etapas do `npm run check`. Não testado num celular de verdade nem revisto por quem fala os idiomas.
- **Commit:** "Árabe, persa, hebraico e urdu da direita para a esquerda".

### Rodada 566 — Telas dos idiomas novos conferidas em celular pequeno

- **Abas estreitas:** em quirguiz, mongol, marata, panjabi e tâmil, a aba de palavra curta tinha de 27 a 34 px; agora tem pelo menos 36, para o dedo.
- **Calendário em birmanês:** os nomes dos dias ficavam um por cima do outro; agora saem curtos.
- **Russo e ucraniano:** "Minha posição" virou "Где я" e "Де я", que cabem sem partir a palavra.
- **Arquivos:** `src/index.css`, `src/components/Abas.css`, `src/diario/`, `src/i18n/textos/{ru,uk}.txt`, docs.
- **Verificação:** `textos.mjs` em 320 px com os idiomas ligados só para testar: 16 telas em cada um (menus, listas, jogo de tocar e de digitar, fichas, perguntas). O que sobra é o "..." de propósito e a quebra normal de japonês, chinês, tailandês e birmanês. Todas as etapas do `npm run check`. Não testado num celular de verdade.
- **Commit:** "Telas dos idiomas novos conferidas em celular pequeno".

### Rodada 567 — Idiomas novos com letra grande

- **Búlgaro e bielorrusso:** "Minha posição" virou "Къде съм" e "Дзе я", que cabem sem partir a palavra.
- **Japonês:** a lista de idiomas mostrava alguns nomes com letra do aparelho; agora usa as do jogo.
- **Peso medido:** os 60 idiomas somam 3,1 MB comprimidos num app de 36 MB. Ficam guardados inteiros: trocar de idioma funciona sem internet.
- **Arquivos:** `src/index.css`, `src/i18n/textos/{be,bg}.txt`, docs.
- **Verificação:** `textos.mjs` com letra grande em 360 px, até 16 telas em cada um dos 60: só hifenização, o "..." de propósito e a quebra normal de japonês, chinês, tailandês e birmanês. `fontes.mjs` nos 60: nenhuma letra faltando nas telas vistas. Todas as etapas do `npm run check`. Não testado num celular de verdade.
- **Commit:** "Idiomas novos conferidos com letra grande".

### Rodada 568 — Notas de disputa em dez idiomas novos

- **Notas:** as 29 de territórios em disputa em árabe, catalão, chinês, coreano, dinamarquês, japonês, russo, turco, ucraniano e vietnamita. Nos outros 50 aparece o inglês.
- **Arquivos:** `src/i18n/disputas/`, `src/i18n/{idiomas,disputas.test}.ts`, `src/components/NotasDisputa.tsx`, `DATA_SOURCES.md`, docs.
- **Verificação:** teste novo confere as 29 linhas e os anos de cada nota contra o inglês, e a nota mostrada em catalão. Todas as etapas do `npm run check`. Não vistas na tela nem revistas por quem fala os idiomas.
- **Commit:** "Notas de disputa em dez idiomas novos".

### Rodada 569 — Notas de disputa em mais dez idiomas

- **Notas:** búlgaro, croata, eslovaco, finlandês, galego, grego, hebraico, hindi, norueguês e sérvio. São 20 dos 60; nos outros aparece o inglês.
- **Arquivos:** `src/i18n/disputas/`, docs.
- **Verificação:** teste das 29 linhas e dos anos nos 20; nota lida na ficha da Grécia em hebraico, japonês, grego e hindi, com foto em hebraico (360 px). Todas as etapas do `npm run check`. Não revistas por quem fala os idiomas.
- **Commit:** "Notas de disputa em mais dez idiomas".

### Rodada 570 — Versão 0.125.2, APK e exe

- **Junta:** as rodadas 561 a 569 ("Texto grande" nos menus, dias da semana em suaíli e a base dos 60 idiomas, ainda fora da lista do app).
- **Arquivos:** `package.json`, `package-lock.json`, `README.md`, `android/app/build.gradle`, docs.
- **Verificação:** todas as etapas do `npm run check`. A conferência do APK e do exe é feita depois deste commit.
- **Commit:** "Versão 0.125.2".

### Rodada 571 — Notas em mais dez idiomas e nomes sem sobra da Wikipédia

- **Notas:** bengali, esloveno, estoniano, letão, lituano, macedônio, malaio, persa, tailandês e urdu. São 30 dos 60.
- **Mesmo nome em todo lugar:** as notas de 10 idiomas chamavam algum país por um nome diferente do resto do jogo (em urdu, a Turquia); agora usam o nome do app.
- **Nomes limpos:** em 20 idiomas novos, uns 50 nomes vinham com "Categoria:", sublinhado, vírgula ou colchete sobrando. Corrigido em `scripts/dados/build-nomes-novos.mjs`, com teste para o prefixo e o sublinhado.
- **Publicação:** a versão 0.125.2 (commit `9cc00be`, da rodada 570) foi enviada ao `main` a pedido do usuário. Regra nova em `docs/usuario/decisoes.md`: versão lançada é publicada junto.
- **Arquivos:** `src/i18n/{disputas,nomes}/`, `src/i18n/disputas.test.ts`, `scripts/dados/build-nomes-novos.mjs`, docs.
- **Verificação:** nota lida na ficha da Grécia em urdu, persa, bengali e tailandês; fotos em urdu e bengali. Todas as etapas do `npm run check`. Não revistas por quem fala os idiomas.
- **Commit:** "Notas de disputa em mais dez idiomas e nomes limpos".

### Rodada 572 — Notas de disputa em mais cinco idiomas

- **Notas:** africâner, albanês, bielorrusso, bósnio e islandês. São 35 dos 60. Rodada curta por causa do limite semanal.
- **Arquivos:** `src/i18n/disputas/`, docs.
- **Verificação:** teste das 29 linhas e dos anos; nomes de países comparados com os do jogo. Todas as etapas do `npm run check`. Não vistas na tela nem revistas por quem fala os idiomas.
- **Commit:** "Notas de disputa em mais cinco idiomas".

### Rodada 573 — Notas de disputa em mais cinco idiomas (40 de 60)

- **Notas:** basco, cazaque, luxemburguês, marata e nepalês. Faltam 20 idiomas.
- **Arquivos:** `src/i18n/disputas/`, docs.
- **Verificação:** teste das 29 linhas e dos anos; nomes de países comparados com os do jogo e acertados em marata e nepalês. Todas as etapas do `npm run check`. Não vistas na tela nem revistas por quem fala os idiomas.
- **Commit:** "Notas de disputa em 40 dos 60 idiomas".

### Rodada 574 — Notas de disputa em mais cinco idiomas (45 de 60)

- **Notas:** galês, guzerate, mongol, quirguiz e tâmil. Faltam 15 idiomas.
- **Arquivos:** `src/i18n/disputas/`, docs.
- **Verificação:** teste das 29 linhas e dos anos; nomes de países comparados com os do jogo e acertados nos cinco. Todas as etapas do `npm run check`. Não vistas na tela nem revistas por quem fala os idiomas.
- **Commit:** "Notas de disputa em 45 dos 60 idiomas".

### Rodada 575 — Notas de disputa em mais cinco idiomas (50 de 60)

- **Notas:** canarês, javanês, punjabi, telugu e turcomeno. Faltam 10 idiomas.
- **Arquivos:** `src/i18n/disputas/`, docs.
- **Verificação:** teste das 29 linhas e dos anos; nomes de países comparados com os do jogo e acertados em quatro deles. Todas as etapas do `npm run check`. Não vistas na tela nem revistas por quem fala os idiomas.
- **Commit:** "Notas de disputa em 50 dos 60 idiomas".

### Rodada 576 — Notas de disputa em mais cinco idiomas (55 de 60)

- **Notas:** assamês, irlandês, malaiala, maltês e somali. Faltam 5 idiomas.
- **Arquivos:** `src/i18n/disputas/`, docs.
- **Verificação:** teste das 29 linhas e dos anos; nomes de países comparados com os do jogo e acertados em quatro deles. Todas as etapas do `npm run check`. Não vistas na tela nem revistas por quem fala os idiomas; assamês e somali são os textos mais fracos.
- **Commit:** "Notas de disputa em 55 dos 60 idiomas".

### Rodada 577 — Notas de disputa nos 60 idiomas

- **Notas:** amárico, birmanês, odia, xhosa e zulu. Os 60 idiomas novos têm as 29 notas. Eles ainda não estão na lista do app.
- **Arquivos:** `src/i18n/disputas/`, docs.
- **Verificação:** teste das 29 linhas e dos anos com os 60 ligados; nomes de países comparados com os do jogo e acertados em quatro idiomas. Uma nota vista em 360 px em 16 idiomas (os 15 das rodadas 575 a 577 e o tâmil), sem passar da largura. Todas as etapas do `npm run check`. Nenhuma tradução revista por quem fala os idiomas.
- **Commit:** "Notas de disputa nos 60 idiomas".

### Rodada 578 — Os 60 idiomas na lista (79 no total)

- **Lista:** os 60 entraram, em ordem alfabética pelo nome na própria língua; primeiro os de letra latina, depois as outras escritas. Na primeira abertura, o app usa o idioma do aparelho.
- **Abertura:** a amostra escondida com o nome de todos os idiomas trazia as letras de todas as escritas: 39 arquivos e 856 KB, contra 12 e 214 KB antes. Saiu, e a caixa de escolha mede só o idioma marcado: 9 arquivos e 138 KB.
- **Arquivos:** `src/i18n/idiomas.ts`, `src/fontes/letras.ts`, `src/index.css`, docs.
- **Verificação:** celular 4x mais lento, 4 aberturas de cada: quadros acima de 25 ms iguais aos de antes (2 a 5; o pior, 46 ms contra 39). Troca pela lista em 6 idiomas (até 62 ms) e primeira abertura em 4, em 360 px, sem passar da largura. `npm run check` por etapas, 893 testes. Não testado num celular de verdade; navegador sem `field-sizing` só traz as letras ao abrir os ajustes.
- **Commit:** "Os 60 idiomas na lista".

### Rodada 579 — O preparo dos mapas para menos a tela

- **O que mudou:** depois de abrir Buscar ou escolher um quiz, o app prepara os mapas nas folgas. A conta do mundo segurava a tela por 63 a 75 ms de uma vez; agora, 31 a 33.
- **Como:** achar as ilhotas, os alvos de toque dos países pequenos, o desenho dos ampliados pela lupa e os tons dos vizinhos eram feitos juntos. Agora cada um só é calculado quando é usado, e o preparo os pede um por vez.
- **Arquivos:** `src/components/GeoMap.tsx`, docs.
- **Verificação:** `blocos.mjs` com o celular 4x mais lento, duas vezes em cada versão. Mesmos toques na versão de antes e na nova (`iguais.mjs`): respostas e fotos idênticas no mundo, nas Américas, na Oceania, na Europa e nos estados da Indonésia. Abrir o mundo ficou igual (54 a 61 ms contra 54 a 58). Buscar em hindi, árabe, birmanês e japonês: até 62 ms, contra 50 em português. Todas as etapas do `npm run check`. Não testado num celular de verdade.
- **Commit:** "O preparo dos mapas para menos a tela".

### Rodada 580 — Versão 0.126.1

- **Versão:** 0.126.1, com a melhoria da rodada 579, no site, no APK e no exe.
- **Tentado e desfeito:** montar a lista do Buscar um quadro depois dos filtros. Três medidas de cada, em dois medidores: sem ganho (53 ms antes e depois em português; 49 e 50 em birmanês).
- **Arquivos:** números da versão, docs.
- **Verificação:** todas as etapas do `npm run check`; exe aberto e jogado; assinatura do APK conferida. Não testado num celular de verdade.
- **Commit:** "Versão 0.126.1".
