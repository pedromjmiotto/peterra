# Rodadas 621 a 640

### Rodada 621 — Nomes errados que vinham da fonte

- **O que mudou:** saíram 34 nomes errados de capitais e estados, e outros quatro foram corrigidos, quase todos em usbeque, suaíli, hauçá e filipino. Maebashi, no Japão, tinha em usbeque o nome de uma página de usuário da Wikipédia; Yellowknife, no Canadá, aparecia em espanhol como "Cuchillo amarillo" (voltou a ser Yellowknife); o Rio Grande do Sul, em filipino, como "BR-RS". Sem o nome do idioma, o jogo usa o inglês.
- **Lugares, picos e pontos turísticos:** a serra da Ibiapaba tinha em holandês o nome de uma represa do Cazaquistão; o monte Hérmon, em usbeque, o de uma aldeia da Armênia. As abreviações da fonte ("S. do Cachimbo") foram escritas por inteiro ou tiradas. A cordilheira vizinha do Indocuche deixou de repetir o nome dele em português e virou Montes Paropamisus.
- **Maiúsculas:** 28 nomes começavam com minúscula em espanhol ("río Ebro"), e um em português ("catedral de Chartres").
- **Arquivos:** `scripts/dados/limpar-nomes-estados.mjs` (novo; roda por último), `build-lugares.mjs`, `build-nomes-picos.mjs`, `build-nomes-vias.mjs`, `build-rios.mjs`, `build-extras.mjs`, `build-capitais-regioes.mjs` e os dados que eles geram.
- **Verificação:** todas as etapas do `npm run check`; cada nome mudado foi comparado com o anterior. O `build-extras.mjs` baixa tudo de novo e mudaria o quiz: o `pontos.json` foi voltado e só teve a inicial corrigida. Sem fotos novas das telas. Nomes não revisados por falantes.
- **Ainda em dúvida, sem mudar:** Louga em inglês ("Nguer Malal"), Sacaca em holandês ("Al Jawf") e Bac Giang em tcheco ("Phu Lang Thuong").
- **Commit:** "Nomes errados da fonte corrigidos em capitais, estados e lugares".
