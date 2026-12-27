# Rodadas 581 a 600

### Rodada 581 — O mapa não espera mais a placa de vídeo

- **O que mudou:** ao abrir um mapa, a página ficava parada uns 14 ms à espera de a placa de vídeo se preparar (mundo, 4x mais lento). Agora pergunta se ela terminou e, se não, segue livre e volta a perguntar. Em 5 medidas, a espera apareceu em 4 das de antes e em nenhuma das de depois. O toque em "Jogar" em si não mudou.
- **Textos sem uso:** 10 frases que nenhuma tela mostra saíram dos 79 idiomas, com a troca de verde por azul do modo daltonismo, que só valia para uma delas. A troca de vermelho por laranja na ajuda continua. Os textos restantes são idênticos aos de antes nos 79.
- **Como:** `KHR_parallel_shader_compile` em `mapaGl.ts`; sem a extensão, vale o jeito antigo.
- **Arquivos:** `src/components/mapaGl.ts`, `src/daltonico.ts`, `src/i18n/`, testes, docs.
- **Verificação:** todas as etapas do `npm run check`; respostas e fotos do mundo e da Europa iguais às de antes. Não testado num celular de verdade.
- **Commit:** "O mapa não espera mais a placa de vídeo".
