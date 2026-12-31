# Rodadas 781 a 800

## Rodada 793 — rios sem travar (2026-12-31)

- **O que mudou:** o mapa dos rios passa a ser desenhado pela placa de vídeo, como o de países (antes ficava no svg). Saiu uma linha em `GeoMap.tsx`.
- **Medido** (`ferramentas/quadros.mjs`, processador 4x mais lento, Rios das Américas): maior quadro de 65 para 19 ms; quadros perdidos de 5 para 0; maior tarefa da placa de 59 para 1 ms. Rios da Europa: 0 perdidos, maior 25 ms.
- **Conferido em celular simulado:** grossura igual, erro, rio revelado piscando e acerto. As pontas dos rios ficam menos redondas e o Niágara, muito pequeno, vira um quadradinho no lugar de uma bolinha.
- Não testado em celular de verdade.

## Rodada 794 — fluidez dos outros mapas de geografia física (2026-12-31)

- **Medido** (processador 4x mais lento, sem mudança no código): rios e lagos do mundo, lagos e desertos das Américas sem quadro perdido (maior de 19 a 23 ms). Cordilheiras das Américas tiveram 1 quadro de 33 ms numa medida e nenhum em duas repetições; as do mundo, 1 de 27 ms.
- Penínsulas, montanhas, golfos e ilhas não foram medidos. Sem celular de verdade.
