# Tela do continente
- `src/continente/Continente.tsx`: todos os quizzes do continente, com busca e o melhor resultado (`melhorFracao`, pelo histórico de quem joga).
- Grupos conhecidos: `GRUPOS_CONHECIDOS` em `src/data/quizzesMundo.ts`.
- Geografia física por continente: `src/data/lugaresContinente.json`; regerar com `node scripts/dados/build-lugares-continente.mjs`. Mares ficam só em "Mais quizzes" (não estão dentro do contorno de nenhum continente).
