# Rodadas 781 a 800

## Rodada 793 — rios sem travar (2026-12-31)

- **O que mudou:** o mapa dos rios passa a ser desenhado pela placa de vídeo, como o de países (antes ficava no svg). Saiu uma linha em `GeoMap.tsx`.
- **Medido** (`ferramentas/quadros.mjs`, processador 4x mais lento, Rios das Américas): maior quadro de 65 para 19 ms; quadros perdidos de 5 para 0; maior tarefa da placa de 59 para 1 ms. Rios da Europa: 0 perdidos, maior 25 ms.
- **Conferido em celular simulado:** grossura igual, erro, rio revelado piscando e acerto. As pontas dos rios ficam menos redondas e o Niágara, muito pequeno, vira um quadradinho no lugar de uma bolinha.
- Não testado em celular de verdade.

## Rodada 794 — fluidez dos outros mapas de geografia física (2026-12-31)

- **Medido** (processador 4x mais lento, sem mudança no código): rios e lagos do mundo, lagos e desertos das Américas sem quadro perdido (maior de 19 a 23 ms). Cordilheiras das Américas tiveram 1 quadro de 33 ms numa medida e nenhum em duas repetições; as do mundo, 1 de 27 ms.
- Penínsulas, montanhas, golfos e ilhas não foram medidos. Sem celular de verdade.

## Rodada 795 — toque nos rios (2026-12-31)

- **Defeito da rodada 793, corrigido:** com o mapa na placa de vídeo, o toque nos rios piorou (rio não tem área na malha dela). Nos quizzes de rios o toque voltou a ser medido no traço do svg.
- **Medido** (celular simulado, toque em cada rio das Américas; pegou = contou acerto ou erro), a 0, 8 e 16 px do traço: antes da 793: 24/31, 19/32, 11/32; com a 793: 7/31, 13/32, 4/32; agora: 27/31, 19/32 e de 8 a 17/32 (duas medidas, varia).
- Fluidez mantida: nenhum quadro perdido (maior 22 ms).

## Rodada 796 — rios curtos sumiam no mapa realista (2026-12-31)

- **Defeito antigo, corrigido:** rios curtos (o Ottawa e outros) eram tratados como ilha minúscula e ficavam invisíveis no mapa realista. Uma linha em `GeoMap.tsx`.
- **Conferido em celular simulado:** Rios das Américas no realista (Ottawa visível), no tema escuro, no alto contraste com cores para daltônicos e no modo Digitar. Nada mais errado nessas telas.
- Não testado em celular de verdade.

## Rodada 797 — lagos pequenos visíveis (2026-12-31)

- **Defeito corrigido:** no quiz de lagos, os pequenos eram um ponto escuro quase invisível (só o contorno), no mapa comum e no realista. Nos quizzes de lugares (lagos, desertos, penínsulas, cordilheiras etc.), a forma pequena ganha traço na própria cor; no realista, amarelo claro como os lagos grandes.
- **Conferido em celular simulado:** Lagos das Américas nos dois mapas; nenhum quadro perdido (maior 19 ms). Acerto e erro num lago pequeno não foram fotografados.
- Não testado em celular de verdade.

## Rodada 798 — lagos gigantes por engano (2026-12-31)

- **Defeito corrigido:** a lupa ampliava lagos minúsculos (Salton, Okeechobee) até ficarem maiores que o Michigan e cobrirem a Flórida. Nos quizzes de lugares (menos ilhas) a lupa saiu; o traço da rodada 797 já deixa o pequeno visível.
- **Conferido em celular simulado:** Lagos e Penínsulas das Américas; acerto e erro num lago pequeno.
- Não testado em celular de verdade.

## Rodada 799 — lagos médios e recortados (2026-12-31)

- **Defeito corrigido:** na Europa, lagos médios e de contorno recortado pareciam manchas escuras. Agora todo lago do quiz vai na própria cor, de qualquer tamanho; nos outros quizzes de lugares, só as formas até 4 vezes o miúdo.
- **Conferido em celular simulado:** lagos, penínsulas e cordilheiras da Europa e lagos da África. Os lagos vizinhos da Finlândia ficam quase juntos no mapa aberto; aproximando, separam (não fotografado).
- Não testado em celular de verdade.

## Rodada 800 — versão 0.146.1 (2026-12-31)

- Fecha as correções das rodadas 793 a 799. `.exe` gerado e copiado para a pasta do Desktop; sem APK (falta a senha de assinatura). O `.exe` não foi aberto para teste. Nada publicado.
