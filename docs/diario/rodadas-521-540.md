# Rodadas 521 a 540

### Rodada 521 — Botões de zoom e mini-mapa saem de cima dos estados

- **O que mudou:** nos quizzes de estados e cidades de um país (Clicar), os botões de zoom vão para a esquerda quando cobrem estados na direita (Peru, Laos, Paraguai), e o mini-mapa ganhou um terceiro canto, embaixo da régua (Moçambique, Somália). No fim do quiz, os botões voltam para a direita.
- **Medido:** os 193 países, em dois celulares, contando quem tem um estado 20% ou mais escondido ao abrir. Em 360 x 740, de 3 para 1; em 320 x 568, de 21 para 4 (lista em `docs/pendencias/fazer.md`).
- **Quantos trocam de lado:** poucos; em 360 x 740, os botões mudam em 10 países.
- **Fluidez** (celular 4 vezes mais lento, 5 aberturas de cada): igual à de antes, Brasil de 33 a 36 ms (era 32 a 36) e Peru de 26 a 29 depois da primeira (era 22 a 32).
- **Arquivos:** `src/components/{MiniMapa.tsx,MiniMapa.css,GeoMap.css,miniMapaDesce.test.tsx}`, `src/game/JogoTela.css`, `ferramentas/tapado.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`, com um teste novo; fotos em 320, 360 e 1366 px. Os quizzes de cidades usam a mesma regra, mas não foram medidos. Não testado num celular de verdade.
- **Commit:** "Botões de zoom e mini-mapa saem de cima dos estados".

### Rodada 522 — Quiz de cidades abre sem travar

- **O que mudou:** abrir o quiz de cidades parava a tela por 55 a 103 ms; agora para de 25 a 48 (celular 4 vezes mais lento; Portugal, Índia, China e Canadá, duas medidas de cada versão). Os contornos que vão para a placa de vídeo são feitos em fatias, e o destaque do país no mini-mapa entra depois que o quiz já está na tela.
- **Outros mapas:** Mundo, Europa, Brasil, Canadá, EUA e Peru abrem igual ou um pouco melhor, com o desenho idêntico ponto a ponto.
- **Durante o jogo de cidades:** arrastar, pinçar, errar e responder ficam em 18 a 21 ms, com um quadro isolado de 47 a 56 em duas das cinco medições.
- **Cidades escondidas:** medido um estado de cada um de 196 países, 8.628 cidades, em 360 x 740 e 320 x 568. Só uma abre com o botão de zoom em cima (Sinaloa, México, em 360 x 740).
- **Arquivos:** `src/components/{mapaGl.ts,MiniMapa.tsx}`, `ferramentas/{cidades,cidadefps}.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`. Não testado num celular de verdade.
- **Commit:** "Quiz de cidades abre sem travar".

### Rodada 523 — Listas de estados por continente abrem sem travar

- **O que mudou:** em Mapas > Estados e no Modo domínio, tocar num continente parava a tela por 146 a 210 ms na primeira vez. Agora para de 33 a 78 (celular 4 vezes mais lento, toque rápido, cinco continentes). O título aparece na hora, e o mapa entra quando está calculado; a lista demora uns 20 ms a mais.
- **Como:** a tela passou a usar o `ComMapaPronto`, que a lista de cidades já usava.
- **Varredura:** os 83 botões de "Mais quizzes" ficam em até 64 ms. Capitais, Bandeiras, Maiores cidades e a lista de Cidades ficam em até 41; o Modo estudo, em até 60.
- **Arquivos:** `src/dominio/DominioAmerica.tsx`, `ferramentas/primeiro-toque.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos da Oceania e da Ásia em 360 px. Não testado num celular de verdade.
- **Commit:** "Listas de estados por continente abrem sem travar".

### Rodada 524 — Seis quizzes novos (rodada de conteúdo)

- **Novo, em "Mais quizzes":** Hemisfério da capital, Fronteiras no caminho (mostra o caminho depois da resposta), Lugar intruso (três estados do país e um do vizinho), Mesma moeda, Quantas vezes cabe e Independente há mais tempo.
- **Dados:** só fontes que o projeto já tinha; nada foi baixado (`DATA_SOURCES.md`).
- **Corrigido junto:** "Nur-Sultã" virou Astana, também no quiz do Cazaquistão. Jerusalém saiu do "País do estado", que podia dar "Israel" como certa. Em tela de 320 px, o ícone some quando a palavra do título não cabe ao lado dele.
- **Corrigido antes de salvar:** "Fronteiras no caminho" trazia caminhos que passavam por mar (Malásia, Indonésia, Papua-Nova Guiné) e por terra separada do país (Rússia e Polônia).
- **Fluidez** (celular 4 vezes mais lento, pior quadro ao abrir): de 18 a 34 ms.
- **Arquivos:** `src/extras/{Extras.tsx,tipos.ts,rodadas.test.ts}`, `src/components/Cabecalho.tsx`, `src/index.css`, `src/data/{estadosDoQuiz,estadosAmericaNomes}.json`, `scripts/dados/{build-estados-do-quiz,build-nomes-ptbr}.mjs`, `src/i18n/*`, docs.
- **Verificação:** todas as etapas do `npm run check`, com dois testes novos que conferem as respostas com as fontes; fotos em 360 px e, em alemão, em 320 px. Traduções sem revisão. Não testado num celular de verdade.
- **Commit:** "Seis quizzes novos: hemisférios, fronteiras, moedas e áreas".

### Rodada 525 — África no centro, revisão no dia certo e versão 0.123.0

Os dois primeiros itens e a publicação foram pedidos pelo usuário em 2026-12-26.

- **Mundo inteiro:** abre com a África e a Europa no meio; antes, com a Ásia e o Pacífico. A emenda do mapa passou do Atlântico para o estreito de Bering e não aparece ao arrastar.
- **Modo estudo:** o item só sobe de nível ao acertar no dia da revisão. Antes, quatro acertos no mesmo dia já o davam como dominado; agora são 24 dias. Errar continua voltando ao começo, e o progresso guardado fica como está.
- **Listas de países por continente:** o progresso das cidades é lido uma vez por desenho, e não três. No perfil, a leitura caiu de 8 para 2 ms; na medida da abertura inteira não houve ganho visível (Ásia: 51 a 68 ms antes, 57 a 67 depois).
- **Tentado e desfeito:** aquecer a placa de vídeo com as mesmas opções do mapa não mudou o tempo dela (16 a 38 ms).
- **Versão:** 0.122.0 → 0.123.0, pelos quizzes novos da rodada 524.
- **Arquivos:** `scripts/dados/build-mapa.mjs`, `src/data/enquadramentos.json`, `src/game/{leitner,leitner.test,dominio}.ts`, `src/dominio/DominioAmerica.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`, com dois testes novos da revisão; fotos do mundo em 360 px e 1280 px, normal e realista; arrastar e pinça no mundo com quadro pior de 22 ms (celular 4 vezes mais lento). Não testado num celular de verdade.
- **Commit:** "Versão 0.123.0: África no centro e revisão no dia certo".

### Rodada 526 — O mapa recém-aberto responde logo ao dedo

- **O que mudou:** depois de abrir, o mapa prepara os contornos de perto, os lugares dos nomes e as peças da placa de vídeo. Cada preparo ocupava a folga inteira do navegador, e o dedo que encostasse nesse meio-tempo esperava. Agora cada um para em 12 ms e continua na folga seguinte. Vale também para o mapa da próxima pergunta em "Mais quizzes".
- **Medida (celular 4 vezes mais lento):** a maior tarefa de preparo caiu de 28 a 46 ms para 16 a 19 ms. A abertura ficou igual: mundo com mediana de 181 ms antes e 163 depois; Europa, 130 a 133 antes e 140 a 146 depois.
- **Custo:** o preparo todo, no mundo, termina em até 0,8 s, e não em 0,4 s.
- **Tentado e desfeito:** fatias de 8 ms (o preparo passava de 1 s) e fatiar também o preparo dos menus (a Europa abria uns 25 ms mais tarde).
- **Arquivos:** `src/components/{folga,folga.test,mapaGl}.ts`, `src/components/GeoMap.tsx`, `src/extras/Extras.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`, com um teste novo. Não testado num celular de verdade.
- **Commit:** "O mapa recém-aberto responde logo ao dedo".

### Rodada 527 — Nomes de países inteiros com letra grande

- **Modo domínio:** com letra grande em celular de até 420 px, a lista passa a ter um país por linha. Antes, com dois por linha, "Aserbaidschan", "Bangladesch" e outros eram partidos no meio, sem hífen. Com letra normal, continuam dois por linha, com menos margem dentro do botão ("Demokratyczna", em polonês, não cabia em 320 px).
- **Modo estudo:** a mesma regra vale para os cartões. "Republika Środkowoafrykańska" saía pela borda da tela; nome com palavra de 14 letras ou mais agora sai menor, como o Modo domínio já fazia.
- **Robô novo:** `textos.mjs` abre as telas sozinho e aponta texto cortado, fora da tela ou partido.
- **Varredura em 320 e 360 px:** listas do estudo e do domínio em polonês, alemão, húngaro, usbeque, filipino e tcheco; os 89 botões de "Mais quizzes" em alemão, com letra grande. Só restam palavras divididas com hífen.
- **Bornholm (Dinamarca):** saiu da lista do que falta. Fica fora da tela por escolha (`mapas/regras.md`).
- **Arquivos:** `src/index.css`, `src/estudo/Estudo.{tsx,css}`, `src/dominio/DominioAmerica.tsx`, `src/components/NomeBotao.tsx`, `ferramentas/textos.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos em 320 px. Outros idiomas e as telas de fim de jogo não foram varridos.
- **Commit:** "Nomes de países inteiros com letra grande".

### Rodada 528 — O placar não fica mais embaixo do botão de pausa

- **Placar das perguntas:** no celular, o "10/10" ficava sob o botão de pausa quando a palavra para "Acertos" era comprida. Em 320 px, acontecia em 13 dos 19 idiomas com letra normal (menos de 2 px de folga ou por cima) e em 15 com letra grande; em 360 px com letra grande, em 10. Agora sempre sobra espaço. Com a letra para dislexia, o placar passa para duas linhas em quase todos os idiomas.
- **Fim do Digitar com a tela deitada:** o botão de recentralizar aparecia cortado; os três de zoom agora ficam lado a lado. Só vale no navegador, porque o app instalado não vira.
- **Varredura (320 px, letra grande):** telas de menu nos 15 idiomas que não tinham sido vistos na rodada 527, uns dois toques de fundo, e pausa, perguntas e fim de jogo em oito. Nenhum texto cortado nem fora da tela.
- **Robô:** `textos.mjs` agora também aponta texto coberto por outra coisa, e aceita a altura da tela em `H`.
- **Cuidado:** trocar o idioma pelo `localStorage` depois de abrir não funciona nos robôs, porque o `CFG` é regravado a cada abertura. Uma primeira medida saiu toda em português por isso e foi refeita.
- **Arquivos:** `src/perguntas/Perguntas.css`, `src/game/JogoTela.css`, `ferramentas/textos.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`; medida do pior caso ("10/10" e 10 acertos) com o texto dos 19 idiomas; fotos em 320 px. Não testado num celular de verdade.
- **Commit:** "O placar não fica mais embaixo do botão de pausa".

### Rodada 529 — Placar e nome cabem na tela nos quizzes de mapa

- **Placar do alto (Clicar):** com muitos erros e tempo longo, o fim do placar saía da tela. No pior caso (198/198, 100 erros, 100 minutos), em 320 px com letra grande, isso acontecia em 12 dos 19 idiomas, com o português no limite. A letra agora acompanha a largura da tela, e cabe em todos.
- **Nome perguntado:** com a letra para dislexia em 320 px, 4.928 dos 13.504 nomes de países e estados subiam para trás dos botões de zoom, e 55 saíam da tela. Agora nenhum. Parte da causa era uma regra antiga de 320 px que aumentava a letra de novo. Com letra normal, 3 nomes encostavam; agora nenhum.
- **Sobra:** com a letra para dislexia, 9 nomes em 360 px e 8 em 411 px (como "Archipiélago de San Andrés, Providencia y Santa Catalina") ainda encostam nos botões.
- **Robô novo:** `nomealvo.mjs`.
- **Arquivos:** `src/game/JogoTela.css`, `ferramentas/nomealvo.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`; medidas acima e fotos em 320 px. Não testado num celular de verdade.
- **Commit:** "Placar e nome cabem na tela nos quizzes de mapa".

### Rodada 530 — Seis quizzes novos (versão 0.124.0)

- **Conteúdo novo em "Mais quizzes", nos 19 idiomas:** "Vizinho em comum", "Área parecida", "População parecida", "País com o ponto mais alto", "Direção entre capitais" e "Capital intrusa".
- **Sem dado novo:** tudo sai de fontes que o projeto já tinha (`DATA_SOURCES.md`). As folgas entre a certa e as erradas evitam pergunta que mude de resposta conforme a fonte.
- **Troca no plano:** a ideia era "cidade intrusa", mas a lista de cidades grandes tem nomes só no idioma local ou em inglês. Com capitais, os nomes já existem em todos os idiomas.
- **França e Holanda:** as duas se tocam na ilha de São Martinho; a França não sai mais como resposta errada nesse caso, e "Fronteiras no caminho" também evita esses pares.
- **Tela:** a linha de explicação depois da resposta fica centralizada também quando ocupa duas linhas.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/tipos.ts`, `src/extras/rodadas.test.ts`, `src/i18n/*.ts`, docs.
- **Verificação:** todas as etapas do `npm run check`; 40 rodadas de cada quiz conferidas contra as fontes; telas sem texto cortado em 8 idiomas (320 e 360 px) e fotos em português. As traduções não foram revisadas por falantes. Não testado num celular de verdade.
- **Commit:** "Versão 0.124.0: seis quizzes novos".

### Rodada 531 — O primeiro toque do app responde melhor

Medidas 4x mais lentas, como num celular fraco; o ideal é 16 ms.

- **"Modo treino":** a pior parada caiu de cerca de 40 para 28 ms (média de 8 aberturas). O carregamento de "Mais quizzes", que acontecia logo depois do toque, passou de um bloco de 52 ms para 18.
- **Lista "Mais quizzes":** de 28 para 18 ms. Os grupos entram um por quadro, em vez de 95 botões de uma vez.
- **Preparo dos mapas nos menus:** medir os países e calcular o mapa rodavam juntos e seguravam o dedo por até 94 ms; separados, até 60.
- **Mapas:** tocando rápido, abrem no mesmo tempo ou um pouco antes.
- **Códigos:** o emoji de chave virou um cadeado do próprio jogo; o emoji fazia o navegador procurar outra fonte.
- **Fontes:** nas telas olhadas, em português e mais oito idiomas, nenhum texto usa fonte de fora do jogo.
- **Tentado e desfeito:** pular o desenho dos botões fora da tela (sem ganho).
- **Robôs novos:** `tarefas.mjs` e `fontes.mjs`.
- **Arquivos:** `src/App.tsx`, `src/components/GeoMap.tsx`, `src/components/Codigos.tsx`, `src/extras/Extras.tsx`, `ferramentas/tarefas.mjs`, `ferramentas/fontes.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`; medidas antes e depois, alternadas; fotos em 360 px. Não testado num celular de verdade.
- **Commit:** "O primeiro toque do app responde melhor".

### Rodada 532 — Menus seguram menos o dedo

Medidas 4x mais lentas, como num celular fraco; o ideal é 16 ms.

- **Preparo dos mapas nos menus:** descobrir as partes grandes de cada país (para a Guiana Francesa não esticar a Europa, por exemplo) era feito de uma vez, junto com a conta do mapa. Agora vai país por país, nas folgas. A conta caiu de uns 45 para 25 a 38 ms.
- **Busca:** ao abrir, o app traduzia nomes e apelidos de todos os países, que só servem depois de digitar. Agora espera o texto, e a lista de resultados entra em pedaços. A pior parada caiu de cerca de 36 para 30 ms (3 aberturas de cada).
- **Enquadramento:** igual ao de antes nos cinco continentes, em 360 px e no computador. Um teste novo compara a conta adiantada com a direta.
- **Robô novo:** `blocos.mjs`.
- **Arquivos:** `src/components/mapaGeometria.ts`, `src/components/mapaGeometria.test.ts`, `src/components/GeoMap.tsx`, `src/App.tsx`, `src/pesquisa/Pesquisa.tsx`, `ferramentas/blocos.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`; medidas antes e depois. Não testado num celular de verdade.
- **Commit:** "Menus seguram menos o dedo".

### Rodada 533 — O mapa do mundo abre com menos paradas

Medidas 4x mais lentas, como num celular fraco; o ideal é 16 ms.

- **Placa de vídeo:** pouco depois de o mapa abrir, a placa assume o desenho, e tudo isso rodava de uma vez (43 a 48 ms). Agora são cinco passos com a tela livre entre eles, de até 20 ms. Quem tocava no país logo ao abrir esperava essa parada.
- **Desenho:** seis fotos idênticas ponto a ponto às de antes (mundo, Ásia e África, normal e realista).
- **Tentado e desfeito:** esconder as formas até o mapa tomar posição (sem ganho).
- **Sobra:** a primeira parada, no toque em "Jogar", continua em 50 a 60 ms.
- **Arquivos:** `src/components/mapaGl.ts`, `src/components/GeoMap.tsx`, `ferramentas/blocos.mjs`, docs.
- **Verificação:** todas as etapas do `npm run check`; medidas antes e depois, alternadas. Não testado num celular de verdade.
- **Commit:** "O mapa do mundo abre com menos paradas".

### Rodada 534 — Ajustes, Busca e Modo estudo abrem mais leves

Medidas 4x mais lentas, como num celular fraco; o ideal é 16 a 18 ms por quadro.

- **Letras prontas:** na primeira vez que um tamanho de letra aparece, o navegador precisa prepará-lo, e isso caía no toque. Agora o app prepara as letras das próximas telas com a tela inicial parada. O arranjo do texto caiu pela metade.
- **Pior quadro ao abrir (4 medidas de cada, alternadas):** Ajustes de 35 a 39 para 18 a 21 ms; Modo estudo de 21 a 30 para 18 a 23; Busca de 37 a 44 para 25 a 31.
- **Seletor de idioma:** era o mais pesado de Ajustes (até 17 ms), por medir os nomes dos 19 idiomas. Agora leva 1 a 2 ms.
- **Medido e sem mexer:** arrastar e aproximar o mundo já está em 17 ms por quadro (6x mais lento), com o pior em 21.
- **Arquivos:** `src/fontes/letras.ts`, `src/fontes/letras.test.ts`, `src/App.tsx`, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos das três telas comparadas com as de antes. Não testado num celular de verdade.
- **Commit:** "Ajustes, Busca e Modo estudo abrem mais leves".

### Rodada 535 — Base para mais 60 idiomas

- **Pedido do usuário:** mais 60 idiomas, lista em ordem alfabética e todos conferidos. Plano em `docs/planos/IDIOMAS_60.md`.
- **Lista de idiomas:** agora em ordem alfabética, pelo nome de cada idioma.
- **App mais leve ao abrir:** cada idioma virou um arquivo à parte, trazido quando escolhido. O arquivo principal caiu de 1,93 para 1,52 MB.
- **Aparelho em norueguês ou hebraico:** os códigos antigos `no` e `iw` já apontam para os novos `nb` e `he`.
- **Formato novo:** os idiomas novos são uma linha por frase (`src/i18n/montar.ts`), com teste de linhas, encaixes, plurais e cores.
- **Escritos:** africâner e dinamarquês. Ainda não aparecem na lista: faltam os nomes de países e capitais.
- **Arquivos:** `src/i18n/`, `src/main.tsx`, `src/App.tsx`, `src/config.ts`, `src/daltonico.ts`, `src/dominio/divisoes.ts`, `vite.config.ts`, docs.
- **Verificação:** todas as etapas do `npm run check`. Traduções feitas pelo modelo, sem revisão de falante nativo.
- **Commit:** "Base para mais 60 idiomas e lista em ordem alfabética".

### Rodada 536 — Textos de mais cinco idiomas

- **Escritos:** norueguês, catalão, galego, croata e bósnio. São 7 de 60. Ainda não aparecem na lista: faltam os nomes de países e capitais.
- **Bósnio:** adaptado do croata por troca de vocabulário; o resultado foi lido, e uma troca errada ("Istačna") foi corrigida.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Sem revisão de falante nativo.
- **Commit:** "Textos em croata e bósnio".

### Rodada 537 — Textos em russo, turco e ucraniano

- **Escritos:** russo, turco e ucraniano. São 10 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Corrigido na releitura:** em russo, a conquista de digitar tinha saído como "maquinista"; em turco, "capital intrusa" parecia "capital estrangeira", e "divisões" era o termo militar.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em russo, turco e ucraniano".

### Rodada 538 — Textos em eslovaco, búlgaro e sérvio

- **Escritos:** eslovaco, búlgaro e sérvio (alfabeto cirílico). São 13 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Sérvio:** adaptado do bósnio por troca de vocabulário e de alfabeto. O texto foi relido inteiro uma vez, e dezenas de formas que ainda eram do bósnio foram trocadas.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em eslovaco, búlgaro e sérvio".

### Rodada 539 — Textos em chinês, japonês e coreano

- **Escritos:** chinês simplificado, japonês e coreano. São 16 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Não vistos nas telas nem lidos por falante nativo; a letra dessas escritas ainda precisa ser conferida no app.
- **Commit:** "Textos em chinês, japonês e coreano".

### Rodada 540 — Textos em vietnamita e grego, e versão 0.124.1

- **Escritos:** vietnamita e grego. São 18 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Versão 0.124.1:** APK e exe da rodada 540, com as melhorias das rodadas 531 a 535. Não publicada no site.
- **Arquivos:** `src/i18n/textos/`, `package.json`, `android/app/build.gradle`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em vietnamita e grego; versão 0.124.1".
