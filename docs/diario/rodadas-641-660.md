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
