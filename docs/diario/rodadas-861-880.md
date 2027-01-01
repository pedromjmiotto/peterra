# Rodadas 861 a 880

## Rodada 861 — nada vem de fora (2026-12-31)

- **Conferido** em 18 telas: 959 pedidos, nenhum para fora do próprio jogo. Sem mudança no código.

## Rodada 862 — 0.146.7 publicada e foco do teclado (2026-12-31)

- **Publicada a 0.146.7** a pedido do usuário; conferido que o site no ar mostra essa versão.
- **Conferido** o destaque do teclado (Tab) em 18 telas, simulando computador: nenhum item sem destaque. Sem mudança no código.

## Rodada 863 — estados na aba Outros de cada continente (2026-12-31)

- **Motivo:** o usuário não achou as capitais e bandeiras dos estados, que só existiam em Mundo.
- **Mudou:** cada continente tem "Bandeiras · Estados" e "Capitais · Estados", fechadas, só com os países dele. Os outros dois grupos passam a dizer "· Países".
- **Conferido** nos cinco continentes (as listas abrem com países). Não publicada; próxima versão é MINOR.

## Rodada 864 — voltar das listas novas (2026-12-31)

- **Conferido:** abrir um país pelas listas de estados em Europa, África e Américas e voltar leva ao mesmo continente, na aba Outros. Sem mudança no código.

## Rodada 865 — bandeiras de estados das Américas (2026-12-31)

- **Pedido:** as Américas só tinham 6 países. Motivo: só entravam imagens de domínio público e país com 80% delas.
- **Mudou:** agora 19 países das Américas, com os créditos dos autores na tela Sobre.
- **Conferido:** imagens olhadas uma a uma, quiz da Argentina e tela Sobre abertos no robô. Não publicada.

## Rodada 866 — quizzes de bandeiras das Américas (2026-12-31)

- **Conferido:** os 19 países abrem o quiz, com imagem e 4 opções sem repetição. Sem mudança no código.

## Rodada 867 — sem internet com as bandeiras novas (2026-12-31)

- **Conferido:** todos os arquivos do jogo, menos as fontes `.woff` antigas (há `.woff2`), entram no pacote guardado no aparelho, inclusive as bandeiras novas. Sem mudança no código.

## Rodada 868 — créditos das bandeiras na tela Sobre (2026-12-31)

- **Conferido** em 320 de largura, letra grande, fonte para dislexia e tema escuro: nada sai da tela e o link é legível.
- **Corrigido:** o título da lista começa com maiúscula.

## Rodada 869 — estado sem bandeira (2026-12-31)

- **Conferido no código:** no Modo domínio, o estado sem bandeira fica com o espaço em branco, como antes. A lista comum de estados não mostra bandeiras. Não visto na tela (o domínio fica travado num perfil novo). Sem mudança.

## Rodada 870 — versão 0.147.0 (2026-12-31)

- **Versão 0.147.0:** rodadas 863 a 868. Exe copiado para a pasta do Desktop, sem abrir para testar. Sem APK. Não publicada.

## Rodada 871 — regiões, contagem e filtro (2027-01-01)

- **África** nas 5 regiões da ONU e **Oceania** em 4 (Austrália e Nova Zelândia, Melanésia, Micronésia, Polinésia). O progresso guardado das duas regiões antigas da África deixa de aparecer.
- **Quantidade de itens** ao lado da porcentagem nos botões de quiz.
- **Filtro de resultados** com quadradinho e tique.
- **Versão 0.148.0** publicada a pedido do usuário.

## Rodada 872 — botões dos estados em tela pequena

- Em 320px com letra grande, "Digitar" e "Estudar" saíam cortados na tela do país (largura 330px). A linha agora quebra: medido 320px, nenhum botão cortado em México e Estados Unidos.

## Rodada 873 — varredura em tela pequena (só conferência)

- 320px, letra grande e fonte para dislexia, em português e alemão: telas até três toques da inicial (103 medidas em menus de quiz), nenhum texto ou botão cortado. Nada a corrigir.

## Rodada 874 — busca acha os "Mais quizzes"

- Em Mundo › Outros, digitar na busca mostra pelo nome os quizzes de dentro de "Mais quizzes" (ex.: "moeda" traz 3). Antes a busca ficava vazia.
- Contraste dos textos medido em 12 telas, nos temas claro, escuro e alto contraste: nada abaixo do mínimo.

## Rodada 875 — fluidez dos mapas novos (só medição)

- Arraste com processador 4x mais lento nos mapas da África e da Oceania: mediana 16,7 ms, 95% dos quadros em até 18,3 ms. Quadros soltos de até 59 ms aparecem ao acaso, também no mapa antigo da África inteira, e não se repetem entre duas passadas. Nada mudado no código.

## Rodada 876 — restos das regiões antigas

- Nenhum texto de tela cita as regiões antigas da África; o modo Estudar das regiões novas abre com os países certos (África Central: 9).
- Dois filtros do quiz antigo "sub:Oceania", que não existe mais, removidos (a conversão das estatísticas guardadas fica).

## Rodada 877 — busca acha capitais e bandeiras dos estados

- Em Buscar, "capitais brasil" e "bandeiras mexico" davam 0 quizzes. Agora há um resultado por país para capitais e bandeiras dos estados, e as palavras do nome valem em qualquer ordem.

## Rodada 878 — regiões novas jogadas até o fim (só conferência)

- Polinésia, Micronésia, África Meridional e Melanésia terminadas no modo Digitar: tela final com 100%, contagem certa e nenhum erro no console. Nada a corrigir.

## Rodada 879 — faixa clara abaixo da Antártida (só conferência)

- Nos mapas da Oceania e de Austrália e Nova Zelândia a faixa embaixo é o fundo claro depois do polo Sul, não é mar. Nada mudado no código.

## Rodada 880 — versão 0.149.0 (não publicada)

- Programa de Windows gerado e copiado para a pasta do Desktop (não foi aberto). O APK depende da senha de assinatura.

## Rodada 881 — ordem na busca

- "capitais estados unidos" trazia os Emirados Árabes Unidos em primeiro; agora o lugar escrito por inteiro vem antes. Oito resultados novos abertos pela busca, voltando para ela, sem erros.
