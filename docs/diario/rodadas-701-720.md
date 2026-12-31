# Rodadas 701 a 720

## Rodada 704 — leitor de tela nos jogos (2026-12-31)

- Clicar e Digitar não tinham título: agora têm um `h1` com o nome do quiz, invisível na tela.
- No Digitar o acerto limpava o campo sem aviso: a contagem agora é anunciada (`aria-live`).
- Conferido no celular simulado (Benelux): título presente, contagem de 0/3 para 1/3, layout igual. Menus medidos: nenhum botão pequeno ou sem nome.
- Não testado com leitor de tela de verdade.

## Rodada 705 — certo ou errado falado nas alternativas (2026-12-31)

- Depois de responder, o foco ia para "Próxima" e o leitor de tela não dizia se acertou. Agora "Próxima" tem a descrição "Certo!" ou "Errado. Resposta: …" (capitais, bandeiras, rios e demais alternativas).
- Conferido no navegador em País → capital e Rios da Europa. Não testado com leitor de tela de verdade.

## Rodada 706 — aviso falado na Rota e no quiz de ordenar (2026-12-31)

- "Esse não é o próximo" agora é falado na hora; o resultado da ordem e o "Você chegou" são lidos junto com o botão que recebe o foco.
- Conferido no navegador em Ordem por população e Rota. Não testado com leitor de tela de verdade.

## Rodada 710 — versão 0.145.0 (2026-12-31)

- Junta as rodadas 704 a 706 (avisos para leitor de tela). As 707 a 709 mediram contraste, tela estreita, enquadramento e erros no console, sem achar o que corrigir.

## Rodada 719 — certo ou errado falado no Estudar (2026-12-31)

- A tela Estudar, na pergunta de digitar, agora descreve o botão "Próxima" com o resultado, como nos outros quizzes. Conferido só pelos testes e pelo build.

## Rodada 720 — versão 0.146.0 (2026-12-31)

- Junta a correção da rodada 719; as demais de 711 a 718 não mudaram nada.
