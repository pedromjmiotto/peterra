# Ilhas do mundo

Pedido do usuário em 2026-12-27: quizzes de clicar ilha por ilha, de todas as ilhas com nome, separados por arquipélago e em partes, aos poucos, "mesmo que deixe o aplicativo um pouco mais pesado". Baixar nomes e contornos do OpenStreetMap: autorizado.

## Regras
- Cada ilha com o seu nome. Grupo com um nome só ("Fox Islands") também entra: tocar em qualquer ilha dele conta, e o acerto marca todas (decisão de 2026-12-27).
- No mesmo quiz, nenhum nome se repete. No Canadá há 51 "Big Island": as repetidas vão para partes diferentes.
- Ilha sem nome aparece no mapa como vizinha (verde escuro) e não vira pergunta. Nunca inventar nome.
- Ilha com nome e sem contorno na fonte fica de fora até haver contorno.
- Nome em português só quando a fonte traz (`name:pt` ou Wikidata). Sem ele, o nome local em letras latinas.
- "Ilhas" quer dizer `place=island`. As ilhotas (`place=islet`, 156.657 com nome) ficam para decidir depois.
- Partes de até 25 ilhas. Cada parte é um arquivo próprio, lido só ao abrir o quiz: a abertura do app e os 60 FPS não podem piorar.
- Funciona sem internet, como o resto.

## Números (OpenStreetMap, 2026-12-27)
- Mundo: 100.933 ilhas, 63.676 com nome.
- Canadá: 10.347 com nome; 8.143 com contorno (6.100 nomes diferentes); 2.204 só com um ponto; 342 nomes de grupo; 21 com nome em português.
- Canadá por tamanho (lado maior): 28 com 100 km ou mais, 192 com 20, 490 com 10, 1.097 com 5, 2.703 com 2, 4.266 com 1.
- Só 2.050 estão marcadas como de mar; as outras são de lago ou rio, ou sem essa marca.

## Ordem
1. Canadá, ilhas maiores: Ártico, Costa do Pacífico, Atlântico e golfo de São Lourenço, baía de Hudson. É o teste do jeito de jogar, do tamanho do toque e do peso.
2. Canadá, ilhas menores e de lagos, por província.
3. Outros países, um por vez: Indonésia, Filipinas, Grécia (592 com nome), Japão, Noruega e os demais.

## Depois
- Quiz por número, com as ilhas que os países numeram. Falta achar a fonte aberta de cada país.

## Falta resolver
- Ilhas de lago e de rio (cerca de 650 no Canadá, de 3 km ou mais): o mapa não desenha a água, e a ilha apareceria no meio da terra. Precisa dos lagos no mapa.
- Ilhas de menos de 3 km: decidir se entram, pelo peso e pelo tamanho do toque.
- Depois de publicado, refazer as partes muda o que cada `ilhas:<província>:<parte>` quer dizer. Guardar as partes antigas ou acrescentar só no fim.

## Andamento
- [x] Lista do Canadá baixada e medida.
- [x] Rodada 592: 305 ilhas do Canadá em 23 quizzes, por província, clicando ou digitando. Peso: 0,7 MB no pacote, lido só ao abrir um quiz de ilhas.
- [x] Rodada 593: ilhas de mar de 3 km ou mais e 43 grupos, com o contorno do OpenStreetMap: 1.265 em 76 quizzes; 1,5 MB no pacote.
- [x] Rodada 593 publicada na 0.128.0: as partes do Canadá não podem mais mudar de número. Não rodar de novo `build-ilhas-do-mundo.mjs CA` sem comparar `ilhasPartes.json`.
- [x] Rodada 594: Grécia (129 ilhas, 7 partes), Filipinas (300, 17), Japão (184, 14), Noruega (391, 21) e Indonésia (783, 47). Total: 3.052 ilhas em 182 quizzes. Ilha dividida entre países (Bornéu, Nova Guiné, Timor) entra inteira.
- [x] Rodada 595: Portugal, Espanha, Itália, Croácia, Dinamarca, Estônia, Reino Unido, Suécia e Finlândia. Total: 3723 ilhas em 221 quizzes, 15 países. Os vizinhos usam a costa detalhada do quiz de estados (`src/components/vizinhosPerto.ts`).
- [x] Rodada 596: Brasil, Irlanda, Coreia do Sul, Turquia, Chile, Austrália, Bahamas e Cuba. Total: 4995 ilhas em 293 quizzes, 23 países. Na Coreia, o nome em letras latinas vem da escrita local (`scripts/dados/coreano.mjs`). Ilha a mais de 1.200 km das outras sai da primeira parte (Heard e Macquarie ficaram sem quiz).
- [ ] Ilhas de rio: Bananal (336 km, a maior do Brasil) só entra quando o mapa desenhar a água em volta. Isla Riesco (Chile) está colada ao continente no contorno usado.
- [x] Rodada 597: Islândia, Alemanha, Países Baixos, Tailândia, Malásia, Vietnã e Papua-Nova Guiné. Total: 5363 ilhas em 319 quizzes, 30 países. Saíram 33 ilhas sem água em volta no mapa (de rio), como Hill Island, no rio São Lourenço (`scripts/dados/ilhas-sem-agua.mjs`); os números das partes não mudaram. O menu vai de país para província, com bandeiras, e só depois as partes.
- [x] Rodada 598: 21 países divididos por estado. Total: 5359 ilhas em 366 quizzes. **Publicadas na 0.129.0: as partes dos 32 países não podem mais mudar de número.**
- [x] Rodada 599: França (127) e China (141). Total: 5627 ilhas em 389 quizzes, 32 países. Territórios (`TERRITORIOS`) têm lugar e bandeira próprios: Polinésia Francesa, Nova Caledônia, Terras Austrais, Guiana Francesa, Guadalupe com Martinica, Hong Kong. Fora: Taiwan, Kinmen, Matsu, Pratas, Ilhas Esparsas e as de rio na fronteira com a Rússia. São Pedro e Miquelão, sozinhas, ficam só no mapa.
- [ ] China: 159 ilhas têm só o nome em chinês na fonte. Entram se houver uma tabela aberta de pinyin para passar às letras latinas.
- [x] Rodada 601: México, Panamá, Honduras, Venezuela, Argentina, Índia, Mianmar, Maldivas, Moçambique, Madagascar, Ilhas Salomão e Vanuatu. Total: 6201 ilhas em 440 quizzes, 44 países. Nos de língua espanhola e em Moçambique, o nome de lá vale antes do inglês (`LOCAL_PRIMEIRO`).
- [x] Rodada 602: Irã, Egito, Arábia Saudita, Tanzânia, Guiné-Bissau, Equador, Bangladesh, Nicarágua, Belize, Seicheles, Palau e Tonga. Total: 6426 ilhas em 459 quizzes, 56 países.
- **Não refazer** Austrália, Canadá, Alemanha e Irlanda com o script de hoje: as ilhas das partes publicadas mudariam, e o script para sozinho (`--mudar` libera).
- [x] Rodada 603: Micronésia, Marshall, Cabo Verde, Emirados, Iêmen, Eritreia, Camboja, Colômbia, Comores, Bahrein e Sri Lanka. Total: 6610 ilhas em 477 quizzes, 67 países.
- [x] Rodada 604: Nova Zelândia, Fiji, Trinidad e Tobago e São Vicente e Granadinas. Total: 6735 ilhas em 488 quizzes, 71 países.
- [x] Rodada 605: ilhotas em CV AE YE ER FM MH KH CO KM BH LK MX PA HN VE AR IN MM MV. Total: 6741 ilhas em 489 quizzes.
- [x] Rodada 606: ilhas longe das outras em quadros (`ilhas-quadros.mjs`, chamado pelo build de cada país). Script pronto para os Estados Unidos (`US`), faltam os dados: o Overpass saiu do ar em 2026-12-28.
- [ ] Antígua e Barbuda, Granada, São Cristóvão e Névis e Samoa têm menos de 4 ilhas de 3 km ou mais: juntar os do Caribe num quiz só, das Pequenas Antilhas.
- [ ] Depois: a Groenlândia, que não está na lista da Dinamarca.
- [ ] Próximos países: os arquipélagos do Pacífico e do Caribe.

## Como está feito
- `scripts/dados/baixar-ilhas.mjs CA` baixa nomes (OpenStreetMap, Wikidata) para `data/fontes/ilhas/`; `build-ilhas-do-mundo.mjs CA` gera `src/data/ilhas/CA.json` e o índice `src/data/ilhasPartes.json`. `src/ilhas/IlhasDoMundo.tsx` é a tela.
- Contorno: pedaços do Natural Earth 10m, casados pela caixa da ilha (60% ou mais em comum). Sem par, contorno do OpenStreetMap (`contornos-CA.json`, um ponto a cada 30 m ou mais). Do grupo saem as ilhas com nome próprio e os rochedos de menos de 300 m.
- País com mais de 30 ilhas vai por estado (rodada 598), com a bandeira do estado; estado com menos de 4 ilhas se junta ao mais perto, e aí a bandeira é a do país (`lugaresPorEstado`; `JUNTAS` para os escolhidos à mão). Com 30 ou menos, o toque na bandeira abre direto as partes.
- Partes: a primeira de cada lugar tem as 25 maiores; as outras juntam ilhas próximas (até 450 km), para o mapa abrir perto. Separar só por tamanho deixava as pequenas invisíveis no celular.
- `ilha: true` no item: a ilhota ganha traço grosso mesmo dentro da caixa do continente.

- [x] Rodada 608: contorno do OpenStreetMap no lugar do grosso (`ilhas-finas.mjs`). Total: 6738 ilhas em 489 quizzes.

- [x] Rodada 609: ilhotas em MZ SB VU IR EG SA TZ GW EC BD NI BZ SC PW TO. Total: 6746 ilhas em 489 quizzes.

- [x] Rodada 610: Estados Unidos, com os territórios. Total: 7279 ilhas em 531 quizzes. **Publicadas na 0.130.0: as partes dos 72 países não podem mais mudar de número.**

- [x] Rodada 611: Rússia. Total: 7819 ilhas em 567 quizzes.

- [x] Rodada 612: Groenlândia, Faroé, Kiribati, Turcas e Caicos, Cook, Coreia do Norte, Virgens Britânicas e Tuvalu. Total: 8385 ilhas em 607 quizzes. Próximos: Omã, Haiti, Mauritânia e os outros da lista de `baixar-ilhas.mjs`.

- [x] Rodada 613: Omã, Haiti, South Caicos e seis atóis de Kiribati. Total: 8407 ilhas em 610 quizzes. Baixar de novo: Mauritânia, Kuwait, Tunísia e os seguintes da lista.

- Nomes: "X Island" aparece como "Ilha X" em português e em mais cinco idiomas, fora dos países em que o inglês é usado (`src/ilhas/nome.ts`, rodada 616). País novo de língua inglesa entra na lista `EM_INGLES`.

- Nomes errados na Wikidata: entram em `scripts/dados/ilhas-nomes.mjs` (rodada 618), que também tira o lugar depois da vírgula.

- [x] Rodada 626: Tunísia, Costa Rica, Peru, Serra Leoa e Guiné. Total: 8439 ilhas em 615 quizzes, 88 países e territórios. Mauritânia e Kuwait já foram baixados, mas têm menos de 4 ilhas que servem: ficam sem quiz. Falta baixar Nigéria e Senegal (veio só a lista), Quênia, Ucrânia e Camarões: o Overpass parou de responder no meio.
- [x] Rodada 632: Antártida, 113 ilhas em 12 quizzes, só com a Wikidata e o Natural Earth (`pontos-da-wikidata.mjs`), porque o Overpass não respondeu. Total: 8552 ilhas em 627 quizzes, 89 países e territórios. Åland foi testada do mesmo jeito e não serve: cada pedaço de terra do mapa tem várias ilhas cadastradas.
- [x] Rodada 638: Caribe (49 ilhas em 3 quizzes, de vários países; código `XC`, `build-ilhas-do-caribe.mjs`), Nigéria (6), Singapura (8) e República Dominicana (4). Total: 8619 perguntas em 633 quizzes, 92 países e territórios mais o Caribe; 28 ilhas do Caribe também estão no quiz do país delas. Sem quiz, por terem menos de 4 ilhas de 3 km com contorno: Senegal, Quênia, Camarões, Antígua (está no Caribe), Kuwait e Mauritânia, já baixados. Maurício ficou fora: ilhas a 1.000 km umas das outras, pontos de 2 px.
- [x] Rodada 635: vizinhos com o detalhe de cada quiz (`src/data/vizinhosPerto/ilhasXX.json`). **País novo ou parte nova: rodar `node scripts/dados/build-vizinhos-perto.mjs` no fim (1 minuto).** China, Índia e Rússia ficam sem, pelos territórios disputados.

## Onde parou (2026-12-28, versão 0.133.0)
- Publicado: 633 quizzes, 92 países e territórios mais o Caribe. **As partes publicadas não mudam de número nem de lista.** Para comparar com o que está no ar: `git show origin/main:src/data/ilhasPartes.json`.
- Falta baixar: Malta, Catar, Jamaica, África do Sul, Timor-Leste, Sudão, Angola e Guiné Equatorial. O Overpass parou de responder.
- Baixados e sem quiz, por terem menos de 4 ilhas que servem: Quênia, Senegal, Camarões, Kuwait, Mauritânia, Antígua (está no Caribe) e Samoa. Maurício também ficou sem quiz: ilhas a 1.000 km uma da outra. Fora Antígua e Samoa, os arquivos deles em `data/fontes/ilhas/` ficam fora do git, assim como os restos de Catar, Jamaica e Sudão.
- Malvinas e Geórgia do Sul entraram em 2026-12-28 (62 ilhas em 3 quizzes; total 8681 perguntas em 636 quizzes, 94 países e territórios mais o Caribe). Continuam fora: Taiwan, Curilas do sul, Ilha Brasileira, as do Danúbio, Crimeia e Ilhas Esparsas.
- Para depois: ilhas de rio e lago, as de menos de 3 km, as só com nome em chinês (159, precisam de uma tabela aberta de pinyin) e o quiz por número oficial.

## Passo a passo de um país novo (XX = código)
1. `node scripts/dados/baixar-ilhas.mjs XX --pontos` (Overpass e Wikidata, com pausas; respeite o tempo pedido no erro 429). Sem o Overpass, ilhas grandes saem de `pontos-da-wikidata.mjs XX`.
2. `node scripts/dados/build-ilhas-do-mundo.mjs XX`, um país por vez. Ele recusa mudar parte já publicada; `--mudar` só para país ainda não publicado.
3. Território entra em `TERRITORIOS_COM_ILHAS` (`src/data/paises.ts`); país de língua inglesa, em `EM_INGLES` (`src/ilhas/nome.ts`).
4. `node --max-old-space-size=4000 scripts/dados/build-vizinhos-perto.mjs XX` (1 segundo; sem código refaz todos, 1 minuto).
5. País que ficou com 0 partes deixa chave vazia em `ilhasPartes.json` e `ilhasMaiores.json` e um `XX.json` vazio: tire os três.
6. Fotos claro, escuro e realista; `ferramentas/ilhas-tapadas.mjs` em celular, tablet e computador; `ferramentas/quadros.mjs` para a fluidez.
7. Fonte e data em `DATA_SOURCES.md`; os totais nos documentos; só os arquivos `*-XX.json` do país pronto vão para o git.

- `ilhas-quadros.mjs XX` muda só o desenho (quadros no mar e gigantes), nunca as listas. `MIUDAS` diz onde ilhas na mesma costa ganham quadro: só Caribe e Nigéria. Testado em todos na rodada 639 e recusado, porque tira muitas ilhas do lugar verdadeiro.
- Caribe: código `XC`, `build-ilhas-do-caribe.mjs`. A lista de vizinhos escondidos se repete em `IlhasDoMundo.tsx`, `build-ilhas-do-caribe.mjs` e `build-vizinhos-perto.mjs`.
