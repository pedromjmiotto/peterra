# Estados e Modo domínio

`src/dominio/DominioAmerica.tsx` (serve todos os continentes, apesar do nome) e `src/game/dominio.ts` (progresso e medalhas).

- **Estados:** quiz das regiões de um país. **Modo domínio:** cidades de cada estado.
- As cidades de um país abrem com 80% no quiz de estados (`LIMITE_DESBLOQUEIO`); acerto de segunda vale metade.
- Dados de cada país: `src/data/estadosAmerica/`, carregados só quando o país abre.
- Escolha do país (rodada 541): `PaisesDominio.tsx`, uma lista só, com bandeira e por continente (`src/components/ListaPaises.tsx`, a mesma de Bandeiras). Entra de 3 em 3 por quadro. Sem mapa.
- Aba Estados de Capitais: o mesmo `DominioAmerica` com `alcance: 'capitais'`, que mostra só os quizzes de capitais.
- Bandeira de cada estado: `src/data/bandeirasEstados.ts`. 32 países têm; nos outros fica só o nome.
- País com uma região só fica fora de Estados (`temQuizEstados`).

Caminhos: Modo treino > Mapas > Estados > Suécia > Digitar. Modo treino > Mapas > Modo domínio > Estados Unidos > Califórnia > Top 20 > Clicar.
