# Rodadas 641 a 660

### Rodada 641 — Sem "Jogar", continentes mais perto, Malvinas e Estudar em cada quiz

- **O que mudou:**
  - Tocar em Clicar, Digitar ou Cronômetro abre o jogo direto.
  - Continentes e regiões abrem nos países do quiz; afastar continua indo só até os polos.
  - Quizzes de ilhas novos: Malvinas (2) e Geórgia do Sul e Sandwich do Sul (1).
  - Cada quiz de mapa tem "Estudar": o mesmo mapa sem pergunta, nome ao tocar, "Mostrar todos os nomes", lista e, nos países, bandeira, capital, ficha e os cartões do Modo estudo.
  - "Modo estudo" saiu do início; "Revisão do dia" aparece lá quando há o que revisar.
- **Por quê:** os quatro pedidos aprovados em 2026-12-28.
- **Arquivos:** `src/game/EstudarMapa.tsx` (novo), `GeoMap.tsx` (`noQuiz`), `App.tsx`, telas de ilhas, domínio e maiores cidades.
- **Verificação:** `npm run check`; fotos em 320x568, 390x800, 768x1024 e 1280x800. O estudo não foi medido em fluidez nem testado em celular de verdade.
- **Commit:** um por pedido.

### Rodada 642 — Primeiro toque no país da pessoa e seta no lugar do salto

- **O que mudou:**
  - A tela de boas-vindas pede o país de quem abre o app, no mapa da região dele ("Toque na Polônia"). Sem país conhecido, vale o Brasil.
  - Depois de 3 erros, o mapa não anda mais sozinho até o lugar: uma seta vermelha e branca na borda da tela mostra o rumo, acompanha o arraste e some quando o lugar aparece.
  - O idioma do aparelho (com inglês de reserva) já funcionava; nada mudou.
- **Por quê:** pedido de 2026-12-28; arrastando até o lugar, a pessoa fixa onde ele fica.
- **Arquivos:** `src/usuarios/paisDoAparelho.ts`, `fraseToque.ts`, `BoasVindas.tsx`, `src/components/setaRumo.ts`, `GeoMap.tsx`.
- **Verificação:** `npm run check`; fotos da seta em 390x800. Fluidez não medida; sem celular de verdade.

### Rodada 643 — Tudo do continente numa tela

- **O que mudou:**
  - Tocar num continente abre uma tela com países e sub-regiões, capitais e bandeiras, geografia física (rios, lagos, cordilheiras, desertos, penínsulas), estados e cidades por país.
  - Busca no topo e o melhor resultado de cada quiz, também em 0% (inclusive nas listas de países de Estados).
  - Quatro grupos novos com mapa: União Europeia, Benelux, Escandinávia e Caribe.
  - Geografia física, estados e cidades pedem o Modo complexo, como antes.
- **Por quê:** pedido de 2026-12-28, com prints de outro jogo como referência.
- **Arquivos:** `src/continente/` (novo), `quizzesMundo.ts`, `Extras.tsx`, `PaisesDominio.tsx`, `lugaresContinente.json` (gerado por `scripts/dados/build-lugares-continente.mjs`).
- **Verificação:** `npm run check`; fotos em 390x800. Sem medida de fluidez nem celular de verdade.

### Pedido de 2026-12-29 (fora de ciclo) — recordes, modo sem fronteira e cores

- **O que mudou:** a lista dos 10 melhores junta os três modos e as duas dificuldades; um filtro de botões colados (Todos, Clicar, Digitar, Contagem regressiva) mostra um modo por vez, e Todos vem marcado. O modo sem fronteira sai das configurações e de Pesquisa: fica liberado por quiz na primeira vez que a pessoa fecha o quiz com 100% no modo com fronteiras. Liberado, aparece no topo da tela de modos um seletor só com ícones (com fronteiras / sem fronteiras). Concluído: 100% fica dourado com brilho e texto escuro; jogado (verde) ficou mais discreto.
- **Por quê:** quem só tinha jogado com fronteiras via os recordes sumirem ao trocar o modo; o dourado ficava apagado e parecia pior que o verde.
- **Arquivos:** `src/game/recordes.ts` (liberação), `src/game/zerar.ts` (zerar apaga a liberação), `src/App.tsx` (desbloqueio no fim do quiz, seletor, configurações), `src/components/SeletorFronteira.tsx` e `.css` (novo), `src/usuarios/Usuarios.tsx` e `FiltroModos.css` (novo), `src/components/Marca.css`, `src/pesquisa/Pesquisa.tsx`, `src/game/semFronteira.test.ts` (novo).
- **Verificação:** testes (1046 mais o novo), build e tipos passaram. Não conferi visualmente no celular nem no navegador.
- **Commit:** "Versão 0.136.0: recordes com filtro de modo e sem fronteiras liberado por quiz".

### Pedido de 2026-12-29 (fora de ciclo) — municípios do Brasil nos quizzes de cidades
- Contornos dos municípios (IBGE 2024) em `src/data/municipiosBR/`, gerados por `scripts/dados/build-municipios-br.mjs`.
- Município com 2+ cidades do quiz e bairros do IBGE (Rio): sai o contorno do município e entram os bairros (Censo 2022).
- DF: as 33 regiões administrativas (Geoportal SEDUH, 2021) substituem o contorno de Brasília, conferidas pela área (5.767 km² contra 5.761 km² do IBGE).
- Lista de cidades não mudou: bairros e distritos seguem na lista (ex.: Barra da Tijuca, Botafogo).
- Testes: a suíte inteira passa com `--maxWorkers=2`; com o padrão de workers, a memória deste computador estoura em algumas rodadas.
- Ainda não verificado visualmente no navegador.

### Versão 0.137.0 — municípios do Brasil e ajustes de tela (2026-12-29)
- **O que mudou:** quizzes de cidades do Brasil com contornos dos municípios (IBGE 2024), bairros do Rio (Censo 2022) e regiões administrativas do DF (Geoportal SEDUH). Botões de modo com "Jogar: Clicar", "Jogar: Digitar" e "Jogar: Contagem regressiva". Estudar com contorno tracejado e livro. Lista de idiomas no estilo do app, no lugar do seletor do sistema. Lista dos três pontos com entrada suave.
- **Verificação:** build e tipos passam; testes passam com `--maxWorkers=2` (o padrão de workers estoura a memória deste computador). Não conferi visualmente no navegador: o preview local servia o build antigo do service worker.
- **Pendente:** exe e APK não foram gerados (dependem de senha de assinatura e de sim do usuário).

### Versão 0.137.1 — faixa branca do mapa e fundo escuro (2026-12-29)
- **Faixa branca embaixo da Antártida:** o arraste do mapa do mundo parava no cartão de baixo, não na borda da tela; o mar além do polo Sul aparecia por trás do cartão, na cor do fundo claro. O limite agora vai até a borda de baixo da tela.
- **Fundo escuro do mapa:** a opção some quando o tema efetivo é escuro (escolhido ou do aparelho no automático), nas configurações e no menu de pausa.
- **Verificação:** build e tipos passam; testes passam com `--maxWorkers=2`. Não consegui conferir no navegador: o preview local não carregou o app, então a faixa precisa ser conferida no aparelho.

### Versão 0.139.0 — Caribe com países e territórios, filtro dos recordes (2026-12-30)
- **Caribe: países e territórios (novo quiz, ao lado do Caribe original, que não mudou):** as ilhas do quiz Caribe mais 10 ilhas de tamanho caribenho que antes ficavam em verde escuro (Margarita, Klein Curaçao, Saona, La Tortuga, Île à Vache, Coche, La Désirade, Blanquilla, La Orchila, Cayemites). Territórios vêm com o dono entre parênteses, por exemplo "Porto Rico (EUA)". Fontes e regras em DATA_SOURCES.md.
- **Filtro dos 10 melhores:** ícone roxo de seleção ao lado de "10 melhores resultados". Caixas Clicar e Digitar, as duas marcadas por padrão. Contagem regressiva entra junto com Clicar, porque é o mesmo recorde contra o relógio.
- **Pendente:** nomes em português de algumas ilhas extras (aparecem em inglês); marcadores de ilhas pequenas no estilo do Seterra original (bolinhas clicáveis), que ainda não foram feitos.
- **Verificação:** build passa; testes passam com `--maxWorkers=2`. Não conferi visualmente no navegador nem no aparelho.

### Versão 0.138.0 — estrelas, ajuda e capitais/bandeiras (2026-12-29)
- **Três estrelas por continente (Mapas):** 1ª, todos os quizzes de país do continente jogados, grupos incluídos; 2ª, estados completos de todos os países do continente que têm quiz de estados; 3ª, capitais e bandeiras a 100% nos quatro modos. Brancas enquanto faltam, douradas quando conquistadas.
- **Capitais e bandeiras:** cada acerto fica salvo por país e modo; a rodada passa por todos os países do continente naquele modo; nova tela com contorno ou bandeira de cada país (verde = já acertado); porcentagem por modo na tela do continente.
- **Ajuda:** guia "Como jogar" em português, em seções ilustradas com os componentes do próprio jogo; botão ? no topo de Mapas. Outros idiomas mantêm o texto antigo (as traduções são montadas linha a linha a partir de en.ts).
- **Modo complexo sempre ligado;** seta para voltar no fim do quiz (no lugar de Compartilhar, que continua no diário); modo sem fronteiras só vale no quiz que o liberou.
- **Verificação:** build e tipos passam; testes passam com `--maxWorkers=2`. Não conferi visualmente no navegador.


### Versão 0.142.0 — rodada 660 (2026-12-31)
- Clicar e Digitar de lagos, cordilheiras e penínsulas agora entram no histórico por continente, como as quatro opções. Conferido no Digitar dos lagos.
- Juntando as rodadas 651 a 660.

### Rodada 659 — cordilheiras e penínsulas com Clicar e Digitar (2026-12-31)
- Os dois modos da rodada 658 valem também para cordilheiras e penínsulas. Os maiores são desenhados primeiro, para o pequeno de dentro receber o toque.
- "Branca" vale por "Cordilheira Branca" e "Iucatã" por "Península de Iucatã", quando não há dúvida.
- Conferido a 375 px nas Américas: 23 cordilheiras (toque nos Apalaches registrado) e 8 penínsulas.

### Rodada 658 — lagos com Clicar e Digitar (2026-12-31)
- No quiz dos lagos, dois botões no alto: **Clicar** (aparece o nome, toca no mapa) e **Digitar** (escreve cada um). As quatro opções continuam como antes. Usa o mesmo jogo de mapa dos países.
- "Erie" vale por "Lago Erie" quando só um lago se chama assim; nome repetido entra uma vez só.
- Conferido a 375 px nas Américas (31 lagos). Ainda não grava recorde nem histórico, e cordilheiras e penínsulas não entraram.

### Rodada 655 — botão dos cartões no modo Estudar (2026-12-31)
- O botão no rodapé do modo Estudar dizia "Modo estudo", como se o jogador não estivesse nele. Agora diz "Aprenda com fichas e mapas" (texto que já existia em todos os idiomas).

### Rodada 652 — Modo domínio explica o cadeado (2026-12-31)
- Todos os países apareciam trancados sem dizer como abrir até o primeiro toque. A frase que já existia (80% no quiz dos estados) agora fica acima da lista, enquanto houver país trancado.

### Rodada 651 — tela de estados do país (2026-12-31)
- Os seis botões compridos viraram dois blocos (Quiz dos estados e Capitais dos estados), cada um com Clicar, Digitar e Estudar lado a lado e o percentual embaixo. O nome completo continua em cada botão para o leitor de tela (`.so-leitor`).
- Conferido a 375 px com o Brasil: três botões de 56 px por linha.

### Versão 0.141.0 — rodada 650 (2026-12-31)
- Reúne as rodadas 644 a 649 e os pedidos do dia. Exe na pasta do Desktop. Sem APK (faltam as senhas de assinatura) e sem publicar (espera o sim).

### Rodada 649 — título com coração e interrogação (2026-12-31)
- Em "Maiores cidades do mundo" o título quebrava em três linhas a 375 px. Com os dois botões, o desenho do cabeçalho sai e a letra diminui um pouco: duas linhas.
- Olhadas Ilhas do mundo e Favoritos: nada a corrigir.

### Rodada 648 — linha Idioma nas configurações (2026-12-31)
- Era a única linha sem caixa em Configurações > Jogo; ficou igual às outras. Na primeira tela o seletor continua como era.
- Olhada a busca: nada a corrigir.

### Rodada 647 — teclado, leitor de tela e título repetido (2026-12-31)
- Ao trocar de tela o foco caía no começo da página. Agora vai para o título (`h1`), sem contorno.
- Na aba Estados e no Modo domínio de um continente, o nome do continente aparecia de novo acima da lista; saiu (`semTitulos`). No Mundo os títulos continuam.
- Conferido no navegador: foco no título em Modo treino e Europa. Não conferido com leitor de tela de verdade.

### Rodada 646 — texto dos pontos no fim do jogo (2026-12-31)
- "Pontos: 15 (Com fronteiras: 50%)" aparecia ao lado da nota de 100% e parecia contradizer. Agora é "(Com fronteiras × 0,5)", sem tradução nova.
- Conferido a 360 x 700: quiz de mapa do Benelux até o fim e um quiz de capitais; nada a corrigir no resto.

### Rodada 645 — grupos da aba Outros (2026-12-31)
- Os grupos recolhidos (Capitais, Bandeiras, Geografia física e os de estados) viraram botões de 52 px com borda e uma seta que gira, no lugar do triângulo de texto.
- **Medido:** contraste e cortes em 320 x 640, claro e escuro, nas telas de treino, continente, ilhas, maiores, ajustes, busca e favoritos: nada abaixo de 4,5:1 e nada cortado.

### Depois da 0.140.0 — capitais e bandeiras com a lista padrão (2026-12-31, sem lançar)
- **Capitais e bandeiras do continente:** a grade de cartões com contorno ou bandeira saiu; a tela agora mostra placar, Jogar e a mesma lista de nomes (`ListaItens`) dos outros quizzes. Os cartões verdes (já acertados) deixaram de aparecer; o placar continua.
- **Mundo inteiro > Outros:** saíram os botões soltos Bandeiras e Capitais, que repetiam os grupos recolhidos logo acima. As telas por região continuam acessíveis pela pesquisa.
- **Mundo inteiro, títulos:** os grupos viraram Capitais · Países e Bandeiras · Países. Bandeiras · Estados e Capitais · Estados viraram grupos recolhidos que abrem a lista de países; a lista só é montada ao abrir e some durante a busca.
- **Toque nos botões:** saiu o retângulo azul que o navegador desenha ao tocar (`-webkit-tap-highlight-color`), e o hover só vale com mouse. O contorno do foco pelo teclado continua. Não conferido em celular.
- **Ciclos retomados (rodada 644):** o botão ? deixou de ser um ovo (44 x 44, centrado na faixa) e o campo de busca ganhou espaço antes do primeiro botão.
- **Quizzes de Extras:** não ganharam lista. Eles abrem direto na primeira pergunta, sem tela de Jogar, e rota, ordem e membros não têm uma lista de nomes para mostrar.

### Versão 0.140.0 — Modo treino direto nos continentes (2026-12-30)
- **Modo treino:** a tela de quatro botões saiu. O botão abre a lista de continentes (com Mundo inteiro, Maiores cidades e Ilhas do mundo, como antes).
- **Continente:** abas Países · Estados · Domínio · Outros no topo, no estilo do seletor que já existia. Capitais, Bandeiras e Geografia física ficam em Outros, recolhidos. A aba fica guardada ao voltar de um quiz.
- **Mundo inteiro:** mesma tela dos continentes; os continentes aparecem na aba Países. Em Outros ficam capitais e bandeiras por região e de estados, e os quizzes extras (com o modo complexo).
- **?:** no canto superior direito das telas de escolha (treino, favoritos, continente, ilhas, maiores, bandeiras e capitais).
- **Textos:** nova palavra "Outros" em todos os idiomas.
- **Testes:** suíte completa passa; os testes de fluxo de telas foram atualizados para o novo caminho.

### Versão 0.139.1 — correções do Caribe países e territórios e do filtro (2026-12-30)
- **Parte 4 em branco (Caribe: países e territórios):** as 10 ilhas extras tinham a geometria guardada sem o nível de polígono, e saíam colapsadas num ponto na Costa Rica. Corrigido em scripts/dados/build-ilhas-caribe-paises.mjs; XT.json regenerado. Este bug estava na 0.139.0.
- **Ilhas pequenas do XT:** as menores que ~30 km viram pontos tocáveis, como no Seterra original (só no XT; o Caribe original não muda).
- **Contagem regressiva sem fronteiras:** sem recorde próprio, o limite é o recorde com fronteiras; o botão aparece assim que o quiz é liberado.
- **Filtro dos 10 melhores:** dourado e azul-escuro do app, bolinhas empilhadas e painel que desliza ao abrir.
- **Rótulo "Com fronteiras":** saiu o dois-pontos sobrando.
- **Verificação:** build passa; testes passam com `--maxWorkers=2`. Conferido no navegador: quiz da parte 4 com ilhas e toque num ponto. Não conferido no celular.
