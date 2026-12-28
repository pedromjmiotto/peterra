# Rodadas 581 a 600

### Rodada 581 — O mapa não espera mais a placa de vídeo

- **O que mudou:** ao abrir um mapa, a página ficava parada uns 14 ms à espera de a placa de vídeo se preparar (mundo, 4x mais lento). Agora pergunta se ela terminou e, se não, segue livre e volta a perguntar. Em 5 medidas, a espera apareceu em 4 das de antes e em nenhuma das de depois. O toque em "Jogar" em si não mudou.
- **Textos sem uso:** 10 frases que nenhuma tela mostra saíram dos 79 idiomas, com a troca de verde por azul do modo daltonismo, que só valia para uma delas. A troca de vermelho por laranja na ajuda continua. Os textos restantes são idênticos aos de antes nos 79.
- **Como:** `KHR_parallel_shader_compile` em `mapaGl.ts`; sem a extensão, vale o jeito antigo.
- **Arquivos:** `src/components/mapaGl.ts`, `src/daltonico.ts`, `src/i18n/`, testes, docs.
- **Verificação:** todas as etapas do `npm run check`; respostas e fotos do mundo e da Europa iguais às de antes. Não testado num celular de verdade.
- **Commit:** "O mapa não espera mais a placa de vídeo".

### Rodada 582 — Modo domínio em ordem de progresso, dois por linha, e letras sem atraso

- **Pedido do usuário:** no Modo domínio, os liberados e os países com porcentagem ficam no topo, do maior para o menor, com empate pelo alfabeto. Antes, a França com 80% ficava no meio da Europa.
- **Pedido do usuário:** dois países por linha também com texto grande e em telas de 320 px, onde era um. O app mede os nomes: em 360 px, 71 dos 79 idiomas cabem em dois; búlgaro, macedônio, polonês, malaiala, norueguês, sérvio, ucraniano e tâmil ficam com um. "Estados Unidos" vira "EUA" e "Emirados Árabes Unidos", "EAU". O cadeado foi para o canto da bandeira. Nenhuma palavra quebra mais no meio ("Guatemal-a").
- **Letras:** para desenhar o "←", o navegador baixava 6 a 7 arquivos de árabe, guzerate, japonês e chinês, e cada um que chegava refazia a tela. Agora são 4, pequenos, na abertura. As letras próprias de cada idioma também vêm antes: em nenhum dos 78 idiomas medidos sobra arquivo chegando nas primeiras telas (eram uns 25).
- **Medidas (4x mais lento):** pior quadro depois de abrir o app, de 39-47 para 19-20 ms em português e de 42 para 19-20 em tcheco; em japonês e chinês, de 26-31 para 29-33 (um pouco pior). Bloco ao abrir Buscar: de 67-81 para 39-58 ms. Listas de países: igual.
- **Arquivos:** `src/components/{ListaPaises,useDuasColunas}`, `src/dominio/`, `src/fontes/letras.ts`, `src/index.css`, `src/data/siglasPaises.json`, `scripts/dados/build-siglas-paises.mjs`, testes, docs.
- **Verificação:** todas as etapas do `npm run check`; fotos em 320 e 360 px, texto grande e árabe. Não testado num celular de verdade.
- **Commit:** "Modo domínio em ordem de progresso e dois países por linha".

### Rodada 583 — Títulos inteiros em celular pequeno

- **O que mudou:** em tela de 320 px com texto grande, os títulos "Argentina", "Bandeiras" e "Europa Ocidental" (e "Nachbarn", "Pääkaupungit"...) quebravam no meio da palavra. Agora a palavra é medida: a letra encolhe um pouco ou o título toma o lugar do ícone. Antes, o código adivinhava pelo número de letras.
- **Abas em alemão:** "Länder" saía da tela nas abas de Mapas; em telas de menos de 360 px, a letra das abas ficou menor.
- **Perguntas:** uma palavra mais larga que a tela passa para a linha de baixo em vez de sair.
- **Ferramenta nova:** `ferramentas/quebras.mjs` percorre as telas e lista palavras partidas ou fora da tela, em qualquer idioma.
- **Verificação:** todas as etapas do `npm run check`; varredura em 320 px com texto grande: português (cerca de 100 telas) e alemão (57) sem palavra partida, e 19 telas cada em finlandês, russo, húngaro, búlgaro e luxemburguês. Malaiala e tâmil ainda têm algumas (em pendências). Abrir as telas leva o mesmo tempo. Não testado num celular de verdade.
- **Arquivos:** `src/components/{Cabecalho.tsx,useDuasColunas.ts}`, `src/index.css`, `src/perguntas/Perguntas.css`, `ferramentas/quebras.mjs`, docs.
- **Commit:** "Títulos inteiros em celular pequeno".

### Rodada 584 — Cinco quizzes novos (rodada de conteúdo)

- **Novo, em "Mais quizzes", nos 79 idiomas:** Que horas são lá? (usa a hora do aparelho e mostra a diferença depois da resposta), População, Sem fronteira por terra, País e capital certos e Capital perto do Equador (mostra a distância até a linha).
- **Dados:** só fontes que o projeto já tinha; nada foi baixado (`DATA_SOURCES.md`). Casos disputados ficam fora.
- **Fluidez** (4x mais lento, pior quadro ao abrir): 18 a 33 ms. "Que horas são lá?" segurava 45 ms por criar um formatador de hora para cada opção; com um só, 25 a 28.
- **Arquivos:** `src/extras/{Extras.tsx,tipos.ts,rodadas.test.ts}`, `src/data/fusosCapitais.json`, `scripts/dados/build-fusos-capitais.mjs`, `src/i18n/`, docs.
- **Verificação:** todas as etapas do `npm run check`, com três testes novos que conferem 40 rodadas de cada quiz com as fontes; as cinco telas em 320 px com texto grande em 12 idiomas, sem palavra partida. Traduções sem revisão de falantes. Não testado num celular de verdade.
- **Commit:** "Cinco quizzes novos: hora, população, fronteiras e capitais".

### Rodada 585 — Letra para dislexia sem palavras partidas

- **Respostas:** com a letra para dislexia, nomes como "Liechtenstein" e "Afeganistão" partiam no meio. Em tela estreita, agora fica uma resposta por linha, como já era com o texto grande; com mapa ou bandeira em cima, seguem duas, com letra menor.
- **Linhas:** títulos e respostas de duas linhas quase se encostavam com essa letra; ganharam mais espaço.
- **Abas de Mapas:** em alemão, a primeira saía da tela com essa letra. Agora cabe, e com o texto grande junto a terceira aba vai para a linha de baixo.
- **Título das telas:** medir a palavra (rodada 583) custava de 6 a 9 ms ao abrir cada tela, 4x mais lento; agora, no máximo 1. O tempo total de abrir a tela ficou parecido.
- **Verificação:** todas as etapas do `npm run check`; varredura com a letra para dislexia em português, francês, polonês e alemão, em 320 e 360 px. Sobra "Zentralafrikanische" em alemão com texto grande. Não testado num celular de verdade.
- **Arquivos:** `src/index.css`, `src/perguntas/Perguntas.css`, `src/components/Cabecalho.tsx`, `ferramentas/quebras.mjs`, docs.
- **Commit:** "Letra para dislexia sem palavras partidas".

### Rodada 586 — Contornos dos países com um terço a menos de memória

- **O que mudou:** cada ponto de fronteira era guardado uma vez para cada vizinho e outra no contorno simplificado. Agora é um só para todos, nos países, nos estados e nos vizinhos de perto: 6,0 → 4,0 MB nos contornos dos países e 663 mil → 556 mil objetos no app inteiro. Nada muda na tela.
- **O que não mudou:** a pausa da limpeza de memória do navegador (22 a 25 ms, 4x mais lento) e o tempo de abrir o mundo. A pausa vem do próprio navegador.
- **Medido ao mexer no mapa (sem lentidão simulada, perto de 500 quadros cada):** Mundo, Rússia e União Europeia sem quadro perdido; Américas e Indonésia com 1 cada (42 e 71 ms). Canadá, nenhum; no Mundo e no Canadá em outra passada, nenhum e 1 (64 ms).
- **Verificação:** todas as etapas do `npm run check`; os contornos dos países e dos EUA iguais número por número; fotos e respostas idênticas à versão anterior em Rússia, Indonésia, Suíça, EUA e África. Teste novo em `simplificar.test.ts`. Não testado num celular de verdade.
- **Arquivos:** `src/components/simplificar.ts`, `src/data/geo.ts`, `src/dominio/DominioAmerica.tsx`, docs.
- **Commit:** "Contornos dos países com um terço a menos de memória".

### Rodada 587 — Jogando como quem acabou de instalar

- **América do Sul no meio:** "América do Sul" e "América do Sul e Caribe" abriam deslocadas para a direita, porque a Ilha de Páscoa entrava na conta do centro. Agora o meio é o das terras grandes, e as ilhas distantes continuam na tela. Os outros continentes quase não mudam.
- **Aviso do cadeado:** "Ativar agora" e "Entendi" eram iguais; agora o primeiro é o botão verde.
- **Tela do nome:** centralizada, com título do tamanho das outras telas de boas-vindas.
- **Verificação:** todas as etapas do `npm run check`; fotos de antes e depois dos 20 quizzes de países em 390 x 800; América do Sul, Oceania e África em 320, 768 e 1280 px sem país escondido; América do Sul sem mar além dos polos ao arrastar. Não testado num celular de verdade.
- **Arquivos:** `src/components/GeoMap.tsx`, `src/components/Bloqueado.tsx`, `src/usuarios/Usuarios.css`, `ferramentas/novato.mjs`, docs.
- **Commit:** "América do Sul abre no meio da tela".

### Rodada 588 — Disputas entre países só para quem quiser ver

- **Pedido do usuário:** os avisos de disputa ("Venezuela: Essequibo") só aparecem se a pessoa ligar o ajuste "Disputas entre países", em Ajustes > Mapas. Vem desligado, também para quem já usa o app. Vale para os mapas, as perguntas e as fichas do Modo estudo. O nome do ajuste está nos 79 idiomas, traduzido pelo modelo (para revisão).
- **Abas dos ajustes:** em tâmil, num celular de 320 px, a última saía da tela; agora a barra rola para o lado.
- **Verificação:** todas as etapas do `npm run check`; teste novo em `NotasDisputa.test.tsx`; fotos do mapa ligado e desligado e do ajuste em português, alemão e tâmil. Não testado num celular de verdade.
- **Arquivos:** `src/components/NotasDisputa.tsx`, `src/config.ts`, `src/App.tsx`, `src/estudo/Estudo.tsx`, `src/components/Abas.css`, `src/i18n/`, docs.
- **Commit:** "Disputas entre países só com o ajuste ligado".

### Rodada 589 — Continentes na mesma ordem e um próximo passo claro no fim do jogo

- **Continentes:** em Bandeiras e Capitais, a África ficava depois da Oceania. Agora a ordem é a mesma de Mapas e do Modo estudo. O progresso salvo não muda.
- **Fim de jogo:** os botões eram todos iguais. Agora "Treinar só os erros" fica verde; sem erros, o verde é "Jogar de novo". Vale para mapas (Clicar e Digitar), perguntas, Mais quizzes, desafio diário e Modo estudo.
- **Ferramenta:** `resultado.mjs` procurava o botão "Começar", que saiu do app; voltou a funcionar.
- **Verificação:** todas as etapas do `npm run check`; fotos do fim de jogo em Clicar, Digitar e Bandeiras; cartão de resultado em português, alemão, húngaro, tâmil, malaiala e holandês em 360 x 640. O fim do desafio diário, de Mais quizzes e do Modo estudo não foi olhado em foto. Não testado num celular de verdade.
- **Arquivos:** `src/perguntas/GruposRegiao.tsx`, `src/perguntas/Perguntas.tsx`, `src/game/ClickGame.tsx`, `src/game/TypeGame.tsx`, `src/extras/Extras.tsx`, `src/diario/Diario.tsx`, `src/estudo/Estudo.tsx`, `ferramentas/resultado.mjs`, docs.
- **Commit:** "Continentes na mesma ordem e próximo passo claro no fim do jogo".

### Rodada 590 — Três quizzes novos e versão 0.127.0

- **Quizzes novos, em Mais quizzes:** "Capital mais ao sul", "Menor país" e "País intruso" (qual destes países não fica no continente?). Todos nos 79 idiomas.
- **Versão:** 0.127.0, com as rodadas 581 a 590.
- **Verificação:** teste novo compara as respostas de 60 rodadas de cada quiz com os dados de área, posição e continente; todas as etapas do `npm run check`; fotos dos três em português, "País intruso" em tâmil e "Menor país" em árabe. As traduções não foram revisadas por falantes. Não testado num celular de verdade.
- **Arquivos:** `src/extras/Extras.tsx`, `src/extras/tipos.ts`, `src/extras/rodadas.test.ts`, `src/i18n/` (79 idiomas), docs.
- **Commit:** "Três quizzes novos: capital ao sul, menor país e país intruso" e "Versão 0.127.0".

### Rodada 591 — "Mais quizzes" com dois por linha

- **O que mudou:** no celular, os 103 quizzes ficavam um por linha. Agora ficam dois por linha, e a lista tem 31% menos altura (de 5.711 para 3.912 px em 390 de largura). Em idioma de palavras muito longas, como o tâmil, continua um por linha.
- **Defeito pego antes de salvar:** a primeira versão derrubava a tela ao abrir um quiz; corrigida e conferida jogando uma rodada inteira.
- **Verificação:** todas as etapas do `npm run check`; fotos em português (320, 360 e 390 px, e texto grande em 390), alemão, tâmil, árabe e francês; nenhum título sai do botão. Não testado num celular de verdade.
- **Arquivos:** `src/extras/Extras.tsx`, `src/components/useDuasColunas.ts`, `src/components/Marca.css`, `ferramentas/novato.mjs` (largura por `W`), docs.
- **Commit:** "Mais quizzes com dois por linha no celular".

### Rodada 592 — Ilhas do mundo, começando pelo Canadá

- **O que mudou:** novo quiz "Ilhas do mundo" em Mapas: 305 ilhas do Canadá em 23 partes, por província, clicando ou digitando. Cada ilha com o seu nome, sem repetir numa parte.
- **Corrigido antes de salvar:** separadas por tamanho, as ilhas pequenas sumiam no celular; agora as partes juntam ilhas próximas, o mapa abre perto e a ilhota ganha traço grosso. Abrir uma parte parava a tela por até 0,17 s; agora, menos de 0,045 s (4x mais lento).
- **Decisão nova:** grupo de ilhas com um nome só vale; quiz por número fica para depois.
- **Verificação:** todas as etapas do `npm run check`; uma parte jogada até o fim nos dois modos; fotos em 390 px em português, árabe, tâmil com letra grande e no realista; quadros ao mexer rápido: de 0 a 1 perdido por medição, na limpeza de memória do navegador. Não testado num celular de verdade; nomes não revisados por falantes.
- **Commit:** "Ilhas do mundo: 305 ilhas do Canadá em 23 quizzes".

### Rodada 593 — Mais ilhas do Canadá e os grupos

- **O que mudou:** o quiz "Ilhas do mundo" passou de 305 para 1.265 ilhas do Canadá, em 76 partes. Entraram 43 grupos com um nome só, como Fox Islands: tocar em qualquer ilha do grupo acerta e marca todas. O menu ficou separado por província, em duas colunas, com o nome da maior ilha de cada parte.
- **Fora por enquanto:** ilhas de lago e rio, porque o mapa não desenha essa água; ilhas de menos de 3 km.
- **Verificação:** todas as etapas do `npm run check`; clique em Fox Islands marcou o grupo; fotos em 390 px em português, malaiala com letra grande e realista; nenhuma parada acima de 45 ms nas telas medidas (4x mais lento); ao mexer rápido, 0 quadros perdidos em 4 de 5 medições e 2 numa. Não testado num celular de verdade.
- **Commit:** "Ilhas do Canadá: 1.265 ilhas, com os grupos".

### Rodada 594 — Mais cinco países nas ilhas do mundo

- **O que mudou:** entraram Grécia, Filipinas, Japão, Noruega e Indonésia: 1.787 ilhas a mais, 3.052 no total. A primeira tela agora é a lista de países, e cada um abre a sua lista de partes. Em grego e em japonês, as ilhas do próprio país aparecem na escrita local.
- **Corrigido antes de salvar:** Bornéu aparecia só com o lado indonésio, e Nova Guiné e Timor faltavam; agora a ilha dividida entre países entra inteira.
- **Verificação:** todas as etapas do `npm run check`; o teste das partes vale para os seis países; fotos em 390 px em português, grego, japonês, indonésio e realista. Uma parada de 55 ms ao entrar na parte 1 da Indonésia (4x mais lento); nas outras telas medidas, menos de 45 ms. Quadros ao mexer rápido: 1 perdido em 2 de 4 medições. Não testado num celular de verdade; nomes não revisados.
- **Commit:** "Ilhas do mundo: Grécia, Filipinas, Japão, Noruega e Indonésia".

### Rodada 595 — Nove países da Europa nas ilhas do mundo

- **O que mudou:** entraram Portugal, Espanha, Itália, Croácia, Dinamarca, Estônia, Reino Unido, Suécia e Finlândia. São 3723 ilhas em 221 partes, de 15 países. A costa dos países vizinhos, que aparecia em linhas retas, agora usa o contorno detalhado que o app já tinha.
- **Nomes corrigidos:** Sicília, Formentera (vinha com o nome do conselho da ilha) e Sant'Antioco. Fora: duas ilhas disputadas do Danúbio.
- **Verificação:** todas as etapas do `npm run check`; fotos em 390 px de onze mapas; 0 quadros perdidos no Reino Unido e na Suécia; maior parada medida ao abrir uma parte, 49 ms (4x mais lento). Não testado num celular de verdade; nomes não revisados.
- **Commit:** "Ilhas do mundo: nove países da Europa e costas vizinhas detalhadas".

### Rodada 596 — Ilhas do Brasil e de mais sete países

- **O que mudou:** entraram Brasil, Irlanda, Coreia do Sul, Turquia, Chile, Austrália, Bahamas e Cuba. São 4995 ilhas em 293 partes, de 23 países. A lista de países ficou em duas colunas.
- **Corrigido antes de salvar:** nomes ingleses antigos ou trocados na Coreia ("Montressar Island" virou Cheongsando); nome do arquipélago repetido em ilhas do Chile; Great Abaco, a maior das Bahamas em extensão, tinha ficado de fora; a Austrália abria longe demais por causa de duas ilhas perto da Antártida.
- **Fora:** Ilha Brasileira (disputada), Bananal e outras ilhas de rio.
- **Verificação:** todas as etapas do `npm run check`; teste novo da romanização; fotos em 390 px dos oito países em português e da Coreia em coreano; 0 quadros perdidos mexendo rápido no Brasil e no Chile; nenhuma parada acima de 45 ms em três telas do Chile. Não testado num celular de verdade; nomes não revisados.
- **Commit:** "Ilhas do mundo: Brasil e mais sete países".

### Rodada 597 — Marcas de jogado e dominado, ilhas por bandeira e mapa sem piscar

- **O que mudou:**
  - O mapa não pisca mais em preto ao abrir. Ele nascia preto e aparecia antes de estar pronto; agora nasce da cor do mar e só aparece desenhado.
  - Quiz jogado ao menos uma vez fica verde com ✓; dominado, dourado com estrela. Vale em Mapas, Mais quizzes, ilhas, bandeiras, Busca, favoritos e Modo domínio, com legenda. Antes, só contava o quiz levado até o fim.
  - A conta do grupo (0/3) aparece sempre: antes, só depois de terminar um quiz de dentro, e a África ficava sem ela.
  - As fontes saíram de baixo dos quizzes e foram para Sobre, que ganhou o OpenStreetMap.
  - Ilhas do mundo: países com bandeira, depois províncias com bandeira, depois as partes. Mais sete países: 5363 ilhas em 319 quizzes. Saíram 33 ilhas sem água em volta.
  - "Mundo inteiro" ganhou um globo de mesa próprio.
  - "Mapa com fundo escuro" não fazia efeito, porque o mapa novo pintava o mar por cima. Voltou a funcionar.
- **Verificação:** todas as etapas do `npm run check`; oito aberturas filmadas sem quadro preto (`ferramentas/preto.mjs`); fotos em 390 px em português, claro e escuro; 0 quadros perdidos em Nunavut e no Vietnã; nenhuma parada acima de 45 ms em dez telas de ilhas. Não testado num celular de verdade; nomes das ilhas não revisados; telas novas não fotografadas em outros idiomas.
- **Commit:** "Marcas de jogado e dominado, ilhas por bandeira e mapa sem piscar".

### Rodada 598 — Ilhas por estado em todos os países grandes

- **O que mudou:** o caminho país, estado e lista de quizzes, que só existia no Canadá, vale agora em mais 21 países, como Brasil, Indonésia e Japão. Estados com menos de quatro ilhas ficam juntos do mais perto. Oito países com até 30 ilhas continuam abrindo direto. São 5359 ilhas em 366 quizzes.
- **Corrigido:** bandeira em branco quando o estado não tem bandeira guardada (agora a do país); palavra comprida partida ao meio em alemão com letra grande; lista de estados colada no cabeçalho.
- **Verificação:** todas as etapas do `npm run check`; fotos em 390 px em português, alemão, malaiala, árabe e japonês, claro e escuro. Mexendo rápido, 0 quadros perdidos nas Molucas e 1 (32 ms) no Pará; nenhuma parada acima de 45 ms em 8 telas da Indonésia (4x mais lento). Não testado num celular de verdade; nomes não revisados.
- **Commit:** "Ilhas do mundo por estado, com bandeira".

### Rodada 599 — Ilhas da França e da China

- **O que mudou:** entraram França (127 ilhas) e China (141): 5627 ilhas em 389 quizzes, 32 países. A França vai por região e território, com a bandeira de cada um: Polinésia Francesa, Nova Caledônia, Guiana Francesa e outros. Hong Kong também tem lugar próprio.
- **Corrigido antes de salvar:** ilhas de Taiwan na lista da China; Hengqin em Macau; quatro ilhas de rio na fronteira com a Rússia.
- **Fora:** 159 ilhas chinesas só com nome em chinês; ilhas disputadas.
- **Verificação:** todas as etapas do `npm run check`; fotos em 390 px de seis mapas, em português e francês, claro e escuro. Nenhuma parada acima de 45 ms em 8 telas da França (4x mais lento). Mexendo rápido: 0 quadros perdidos em Zhejiang; na Polinésia, 1 em cada uma de 3 medições (até 55 ms; o de 55 ms é a limpeza de memória do navegador, já anotada em pendências). Não testado num celular de verdade; nomes não revisados.
- **Commit:** "Ilhas do mundo: França, com os territórios, e China".

### Rodada 600 — Versão 0.129.0

- **O que mudou:** as rodadas 594 a 599 viraram a versão 0.129.0, no site, no APK e no exe.
- **Verificação:** todas as etapas do `npm run check`; assinatura do APK igual à das versões anteriores; exe aberto até um mapa. APK não instalado num celular de verdade.
- **Commit:** "Versão 0.129.0: ilhas de 32 países e marcas de jogado e dominado".
