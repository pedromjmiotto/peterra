# Rodadas 601 a 620

### Rodada 601 — Mais doze países nas ilhas do mundo

- **O que mudou:** entraram México, Panamá, Honduras, Venezuela, Argentina, Índia, Mianmar, Maldivas, Moçambique, Madagascar, Ilhas Salomão e Vanuatu. São 6201 ilhas em 440 quizzes, de 44 países. As partes já publicadas não mudaram.
- **Corrigido antes de salvar:** nomes traduzidos ao pé da letra pela fonte ("Archangel Island" voltou a ser Isla Ángel de la Guarda); Península Viedma, que não é ilha; quatro ilhas de rio que só davam nome a um estado no menu.
- **Verificação:** todas as etapas do `npm run check`; fotos em 390 px de onze mapas em português; 0 quadros perdidos mexendo rápido em Andamão e Nicobar. Não testado num celular de verdade; nomes não revisados; quadros não medidos nos outros países novos.
- **Commit:** "Ilhas do mundo: mais doze países".

### Rodada 602 — Mais doze países e ilhas sem sombra

- **O que mudou:** entraram Irã, Egito, Arábia Saudita, Tanzânia, Guiné-Bissau, Equador, Bangladesh, Nicarágua, Belize, Seicheles, Palau e Tonga. São 6426 ilhas em 459 quizzes, de 56 países. As ilhas dos quizzes já publicados não mudaram.
- **Sombra atrás da ilha:** em 20 países que já estavam no jogo, e em alguns novos, a mesma ilha aparecia desenhada duas vezes, com a segunda em verde escuro por baixo. A repetida saiu (`mesmaIlha` em `build-ilhas-do-mundo.mjs`).
- **Trava:** o script não grava mais um país se as ilhas de uma parte já feita mudarem.
- **Ficaram de fora:** Abu Musa e as duas Tunb (Irã e Emirados) e as do Triângulo de Halaib (Egito e Sudão), por disputa; um distrito de Tonga; uma ilha de rio do Equador. As duas ilhas sauditas do Golfo ficam só no mapa.
- **Verificação:** todas as etapas do `npm run check`; fotos em 390 px dos doze e dos quatro que faltavam da 601. Medidos mexendo rápido: Bangladesh e Tonga com 0 quadros perdidos, México 0 e 1 em duas medidas, Myanmar 1. Não testado num celular de verdade; nomes não revisados.
- **Commit:** "Ilhas do mundo: mais doze países e ilhas sem sombra".
