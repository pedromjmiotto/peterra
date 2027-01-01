# Rodadas 821 a 840

## Rodada 821 — país escolhido pelo teclado (2026-12-31)

- **Melhorado:** no computador, o país escolhido com Tab ou setas tinha só um contorno fino e escuro. Agora fica também amarelo; os que já mostram acerto ou erro não mudam.
- **Conferido** com a regra forçada (o robô não simula mouse) no mapa padrão da Europa. No mapa realista não foi visto.

## Rodada 822 — foco no mapa realista e no escuro (2026-12-31)

- **Conferido** com a própria regra do app: o amarelo do país escolhido aparece bem no mapa realista e no tema escuro. O relevo demora alguns segundos para surgir no realista e depois aparece normal. Sem mudança no código.

## Rodada 823 — rio escolhido pelo teclado (2026-12-31)

- **Defeito corrigido:** no quiz de rios, o rio escolhido com Tab ou setas não mudava nada na tela. Agora fica amarelo e mais grosso. Conferido no robô, no mapa do mundo.

## Rodada 824 — ponto de cidade pelo teclado (2026-12-31)

- **Conferido** no quiz das maiores cidades: o ponto escolhido pelo teclado fica amarelo e se distingue dos outros. Sem mudança no código.

## Rodada 825 — contorno do mapa pelo teclado (2026-12-31)

- **Defeito corrigido:** na tela de jogo, o mapa escolhido com o teclado (para arrastar com as setas) não mostrava contorno nenhum. Agora mostra; ao tocar ou clicar continua sem anel. Medido no robô no modo Digitar da Europa.

## Rodada 826 — menu de pausa pelo teclado (2026-12-31)

- **Conferido** no robô: o menu abre com o foco em "Voltar ao quiz", o Tab fica nele, Esc fecha e devolve o foco ao botão. Sem mudança no código.

## Rodada 827 — erro avisado ao leitor de tela (2026-12-31)

- **Defeito corrigido:** no modo Clicar, o leitor de tela ouvia o nome a procurar, mas nada quando havia erro. Agora a contagem de erros e a de progresso são anunciadas quando mudam. Conferido no robô; sem leitor de tela de verdade.

## Rodada 828 — avisos dos outros quizzes (2026-12-31)

- **Conferido** no código: perguntas, estudo, extras e Digitar já anunciam o resultado (foco em "Próxima" com a descrição, ou aviso próprio). Sem mudança.

## Rodada 829 — Digitar com o teclado do celular aberto (2026-12-31)

- **Conferido** com a tela encurtada para 440 e 360 pontos (360 de largura), na Europa: mapa inteiro, contagem, campo e botões visíveis. Sem mudança. Teclado de celular de verdade não testado.

## Rodada 830 — versão 0.146.4 (2026-12-31)

- **Versão 0.146.4:** reúne as correções das rodadas 821 a 827 (foco pelo teclado no mapa; erros anunciados no modo Clicar). Exe copiado para a pasta do Desktop, sem abrir para testar. Sem APK (falta a senha de assinatura).

## Rodada 831 — botões de zoom com o teclado aberto (2026-12-31)

- **Conferido:** a falta dos botões + e − na tela baixa do Digitar é intencional (cobriam países); a pinça continua. Sem mudança.

## Rodada 832 — fluidez depois das mudanças (2026-12-31)

- **Medido** no robô (CPU 4x): Europa sem quadro perdido (maior 21 ms). Rios: 2 perdidos (53 ms) na primeira medida e nenhum em três repetições (19 a 21 ms). Sem mudança no código.

## Rodada 833 — fluidez no mundo, Ásia e cidades (2026-12-31)

- **Medido** no robô (CPU 4x): mundo (22 ms) e Ásia (23 ms) sem quadro perdido. Cidades: em parte das medidas, 1 ou 2 quadros perdidos (até 79 ms), vindos da limpeza de memória do navegador (MajorGC), como na rodada 805. Sem mudança no código.

## Rodada 834 — enquadramento dos continentes no celular (2026-12-31)

- **Conferido** por foto (360 × 740), modo Clicar: África, Ásia, Oceania e Américas abrem inteiros, sem país coberto. Europa já vista na 829. Sem mudança.

## Rodada 835 — alternativas com o mesmo texto (2026-12-31)

- **Testado:** 4 sorteios de cada quiz extra em todos os idiomas, sem duas alternativas com o mesmo texto. Os quizzes que precisam das formas do mapa ficaram de fora. Sem mudança.

## Rodada 836 — memória no mapa das cidades (2026-12-31)

- **Medido:** mexer no mapa das cidades aloca só 7 MB no total; nesta medida, nenhum quadro perdido. O engasgo raro (MajorGC) vem da limpeza de uma memória grande, não de gasto durante o gesto. Sem mudança no código. A 0.146.4 foi publicada neste dia, a pedido.

## Rodada 837 — idioma dos nomes na lista de idiomas (2026-12-31)

- **Melhorado:** cada nome da lista de idiomas agora diz em que língua está, para o leitor de tela usar a voz certa (79 opções conferidas no robô). O idioma e a direção da página já estavam certos.

## Rodada 838 — Importar progresso pelo teclado (2026-12-31)

- **Defeito corrigido:** em Ajustes, Dados, o item "Importar progresso" não mostrava destaque nenhum quando escolhido pelo teclado. Agora a linha fica contornada. Os demais campos já tinham nome para o leitor de tela.

## Rodada 839 — escala cortada no Estudar (2026-12-31)

- **Defeito corrigido:** no modo Estudar, a barra de cima (mais alta por causa do botão) cortava a escala do mapa. Visto depois no computador e no celular simulado. As demais telas passadas pelo teclado mostraram o foco.

## Rodada 840 — versão 0.146.5 (2026-12-31)

- **Versão 0.146.5:** correções das rodadas 837 a 839. Exe copiado para a pasta do Desktop, sem abrir para testar. Sem APK. Não publicada.
