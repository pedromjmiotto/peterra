# Rodadas 801 a 820

## Rodada 801 — conferência dos lagos e das ilhas (2026-12-31)

- **Conferido em celular simulado, sem mudança no código:** Digitar os lagos das Américas (acerto em branco, nome apontado, nome errado avisado), lagos do mundo e ilhas do Caribe. Nada errado.

## Rodada 802 — números do "Como jogar" (2026-12-31)

- **Defeito corrigido:** no tema claro, os números das seções do "Como jogar" eram quase invisíveis (letra escura em azul escuro, contraste 1,3). Agora passam nos dois temas; a etiqueta vermelha de exemplo também ficou mais legível.
- **Medido** em celular simulado: contraste das letras e tamanho dos botões das telas de escolha, Ajustes, Buscar, Favoritos, Desafio diário e ajuda. Nada mais reprovado.

## Rodada 803 — guia "Como jogar" atualizado (2026-12-31)

- O guia em português falava de "Treino", "Mapas", abas Capitais/Bandeiras e botões que a tela inicial não tem. Texto e desenho agora batem com as telas de hoje.
- Os outros idiomas usam um texto geral, que não foi mudado.

## Rodada 804 — contraste das telas que faltavam (2026-12-31)

- **Medido nos dois temas, sem mudança no código:** estatísticas, códigos, sobre, ajustes por seção, escolha de quiz, estudar, fim de quiz, favoritos, buscar, estados e domínio. Todas passam. O alerta no placar do quiz de rios era falso (a foto mostra letra escura em fundo branco).

## Rodada 805 — fluidez dos mapas que faltavam (2026-12-31)

- **Medido** (processador 4x mais lento, sem mudança no código): lagos, penínsulas, golfos e ilhas do Caribe, Pacífico e Indonésia, no mundo. Em regime, maior quadro de 18 a 25 ms. Penínsulas (63 ms) e Indonésia (55 ms) tiveram um quadro lento numa primeira medida que não se repetiu; o detalhe aponta limpeza de memória e carga de código, não o desenho do mapa.

## Rodada 806 — botões de modo com letra grande (2026-12-31)

- **Defeito corrigido:** em celular estreito (320 px) com letra grande, "Jogar: Digitar" quebrava a palavra ("Digita / r") e "Estudar" estourava a moldura. Agora o "Estudar" desce para a linha de baixo quando não cabe. O "Estudar" também deixou de ficar desalinhado para baixo.
- **Medido** em 14 telas, a 320 px com letra grande e a 360 px com letra normal: só essa tela estourava.

## Rodada 807 — respiro nas bandeiras das respostas (2026-12-31)

- **Medido** com letra grande em 320 px: perguntas de capitais, bandeiras e outros quizzes, desafio diário, fim de quiz e estudar. Nada estoura.
- **Ajuste:** no "País → bandeira", a bandeira encostava na moldura do botão; ganhou um respiro.

## Rodada 808 — idiomas de palavras compridas (2026-12-31)

- **Defeito corrigido:** em alemão e malaiala, com letra grande em 320 px, a fileira "Países / Estados / Domínio / Outros" não cabia e a tela andava para o lado. Agora a última aba desce de linha, e com letra grande os botões ficam separados e arredondados.
- **Medido** em alemão, húngaro, filipino, malaiala e tâmil: início, treino, mundo, continente, ajustes e ajuda.

## Rodada 809 — todos os idiomas em tela estreita (2026-12-31)

- **Medido** com letra grande em 320 px, em todos os idiomas: início, treino, mundo, escolha do quiz, jogo e ajustes. Nenhuma tela anda para o lado nem tem botão estourando. Sem mudança no código.

## Rodada 810 — versão 0.146.2 (2026-12-31)

- Programa do computador gerado e copiado para a pasta do Desktop (não foi aberto para teste). Sem APK: falta a senha de assinatura. Nada publicado.

## Rodada 811 — telas deitada e de computador (2026-12-31)

- **Medido** em 14 telas, deitada (740×360) e de computador (1366×700): nada estoura nem fica cortado. Sem mudança no código.

## Rodada 812 — nomes e tamanhos dentro dos jogos (2026-12-31)

- **Medido** em 12 telas de jogo a 360 px: todo botão e campo tem nome para o leitor de tela, toda imagem tem texto alternativo e nada tocável é menor que 40 px. Sem mudança no código.

## Rodada 813 — letra para dislexia em tela estreita (2026-12-31)

- **Defeitos corrigidos** (letra para dislexia e letra grande, 320 px): nos ajustes do jogo, "Dificuldade · Com fronteiras" saía da tela; no desafio diário, o mês empurrava a seta para fora e os dias da semana se encostavam. Agora o valor e o ano descem de linha.

## Rodada 814 — letra para dislexia nas telas restantes (2026-12-31)

- **Defeito corrigido:** na tela Sobre, um endereço comprido das fontes alargava a tela em 2 px. Agora ele quebra de linha.
- **Medido** nas demais abas dos ajustes, usuários, códigos, apagar, favoritos, domínio, estados, rios e jogo: nada mais estoura.

## Rodada 815 — alto contraste (2026-12-31)

- **Defeito corrigido:** com "alto contraste", os três pontinhos da lista de países ficavam invisíveis (escuros numa pílula preta). Agora a pílula é só um contorno, nos dois temas.
- Pelo mesmo motivo, as barras de progresso vazias pareciam cheias; viraram contorno (não vistas na tela).

## Rodada 816 — alto contraste durante o jogo (2026-12-31)

- **Medido** com alto contraste e modo daltônico, nos temas claro e escuro: resposta certa e errada, fim de quiz e desafio diário. Tudo legível. Sem mudança no código.

## Rodada 817 — barras no alto contraste (2026-12-31)

- **Conferido** nas estatísticas: as barras vazias da rodada 815 aparecem como contorno, sem parecer cheias. Sem mudança no código.

## Rodada 818 — reduzir animações (2026-12-31)

- **Conferido no código:** a opção do app e a do celular têm cada uma uma regra que desliga todas as animações e transições. A medida na tela não serviu de prova: o teste sem a opção também não pegou animação rodando. Sem mudança.

## Rodada 820 — versão 0.146.3 (2026-12-31)

- Programa do computador gerado e copiado para a pasta do Desktop (não foi aberto para teste). Sem APK: falta a senha de assinatura. Nada publicado.
