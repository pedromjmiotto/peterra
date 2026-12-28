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

### Rodada 603 — Mais onze países, a Ilha do Sal e as regiões da Tailândia

- **O que mudou:** entraram Micronésia, Ilhas Marshall, Cabo Verde, Emirados, Iêmen, Eritreia, Camboja, Colômbia, Comores, Bahrein e Sri Lanka. São 6610 ilhas em 477 quizzes, de 67 países. As partes já publicadas não mudaram.
- **Ilhas que faltavam:** o OpenStreetMap guarda algumas só como ponto com nome, sem contorno (Ilha do Sal), e o script as ignorava. Agora o nome do ponto vale para o pedaço do mapa em volta dele (`baixar-ilhas.mjs --pontos`), nos países ainda não publicados.
- **Tailândia:** as seis regiões apareciam em inglês. Os nomes vieram da Wikidata; onde ela não traz (a Oeste em português, por exemplo), fica o inglês. Uganda já estava certa: o aviso da 602 estava errado.
- **Ficaram de fora:** a Ucrânia (quase só ilhas de rio, e a Crimeia em disputa); a ilha principal do Bahrein, sem nome na fonte, aparece só no mapa; duas ilhas de rio da Colômbia.
- **Verificação:** todas as etapas do `npm run check`; fotos em 390 px de oito dos onze mapas (não vistos: Micronésia depois do ajuste, Emirados e Bahrein). Mexendo rápido: Cabo Verde 0 quadros perdidos; Eritreia 1 na primeira medida e 0 nas duas seguintes. Não testado num celular de verdade; nomes não revisados.
- **Commit:** "Ilhas do mundo: mais onze países e as que são só ponto na fonte".

### Rodada 604 — Nova Zelândia e Fiji, do outro lado da linha da data

- **O que mudou:** entraram Nova Zelândia, Fiji, Trinidad e Tobago e São Vicente e Granadinas. São 6735 ilhas em 488 quizzes, de 71 países. As ilhas dos quizzes já publicados não mudaram.
- **Linha da data:** o script das ilhas agora costura o país na longitude 180°, como o dos estados já fazia: as Chatham e o leste de Fiji ficam ao lado do resto.
- **Ilhotas grandes:** o OpenStreetMap chama de ilhota algumas ilhas grandes (Sainte-Marie, em Madagascar, 45 km). As de 3 km ou mais entram nos países ainda não publicados; feito em Madagascar, os outros estão baixando.
- **Trava:** compara o resultado final, depois de tiradas as ilhas sem água em volta, e devolve os arquivos se algo mudar. Antes acusava o Chile e a Finlândia à toa.
- **Só no mapa:** Raoul (Kermadec), Rotuma e o recife Conway, longe demais do resto. Antígua e Barbuda ficou de fora: tem menos de 4 ilhas de 3 km ou mais (corrigido na 605; antes dizia que a fonte não dava os nomes).
- **Verificação:** todas as etapas do `npm run check`; fotos em 390 px dos quatro países, em todas as partes menos a segunda do leste de Fiji, e de Madagascar, Bahrein, Emirados e Yap, que faltavam. Mexendo rápido: Fiji e Nova Zelândia com 0 quadros perdidos. Não testado num celular de verdade; nomes não revisados.
- **Commit:** "Ilhas do mundo: Nova Zelândia, Fiji e mais dois países".

### Rodada 605 — Ilhotas grandes em 19 países e regiões da Inglaterra em português

- **O que mudou:** 19 países ainda não publicados foram refeitos com as ilhas grandes que o OpenStreetMap chama de ilhota. Entraram Likiep e Chienmauni (Marshall), Herathera e Dhigurah (Maldivas) e as duas Píritu (Venezuela); nos outros 16, nada mudou. São 6741 ilhas em 489 quizzes, de 71 países.
- **Regiões:** "North West" e "North East" viraram Noroeste e Nordeste da Inglaterra, e ganharam nome em dezenas de idiomas. "East Wales" e "Highlands and Islands", só nos poucos idiomas que a Wikidata tem. O nome chinês de East Wales estava errado na fonte ("Veneza do Leste") e ficou de fora.
- **Correção da 604:** Antígua e Barbuda não ficou de fora por falta de nome na fonte, e sim por ter menos de 4 ilhas de 3 km ou mais. O mesmo vale para Granada, São Cristóvão e Névis e Samoa.
- **Verificação:** todas as etapas do `npm run check`; as ilhas dos quizzes publicados não mudaram. Fotos em 390 px de Marshall, Maldivas, Argentina, Venezuela e do menu do Reino Unido. Mexendo rápido: Maldivas 0 quadros perdidos; Marshall 1, 1, 0 e 0 em quatro medidas, sem trabalho do navegador nos quadros perdidos. Não testado num celular de verdade; nomes não revisados.
- **Commit:** "Ilhas do mundo: ilhotas grandes e regiões da Inglaterra em português".

### Rodada 606 — Ilhas distantes em quadros: o mapa abre perto

- **O que mudou:** em 22 quizzes de ilhas de 17 países, o mapa abria longe demais por causa de poucas ilhas distantes. A Holanda abria no Atlântico inteiro, por causa do Caribe holandês. Agora as distantes ficam em quadros no mar, como nas regiões da Espanha, e o mapa abre de 2 a 26 vezes mais perto (Holanda 26, Terras Austrais Francesas 14, Rio de Janeiro 3,7, Portugal 3,7).
- **Regra:** só vai para quadro ilha a mais de 200 km das outras e sem a mesma costa, com 40% ou mais das ilhas no mapa principal, nunca com menos de 0,3 do tamanho, e se o mapa abrir umas duas vezes mais perto. As Maldivas ficaram sem quadro: são uma corrente só.
- **Progresso:** nenhuma ilha mudou de quiz nem de número.
- **Estados Unidos:** o script e os nomes dos estados no menu estão prontos. Os dados não: o Overpass, do OpenStreetMap, parou de responder na Tanzânia. Um download espera ele voltar.
- **Verificação:** todas as etapas do `npm run check`, com teste novo (quadro dentro da tela, sem cobrir ilha do quiz nem outro quadro). Fotos em 390 px de 13 dos 22 quizzes, e da Holanda no escuro e no realista. Toque dentro do quadro conferido em Curaçao. Mexendo rápido: Holanda e Espanha com 0 quadros perdidos. Não fotografado no computador nem testado num celular de verdade.
- **Commit:** "Quiz de ilhas: as distantes ficam em quadros e o mapa abre perto".

### Rodada 607 — Com uma ilha gigante no quiz, o mapa abre nas pequenas

- **O que mudou:** em 10 quizzes de ilhas, o mapa abria com a ilha gigante inteira (Nova Guiné, Bornéu, Cuba, Honshu, Java, Sumatra, Bali, Mindanao, Ilha Norte), e metade das outras tinha menos de 10 pixels. Agora abre nas pequenas, de 3 a 18 vezes mais perto, e a gigante aparece em parte. Afastar mostra tudo, como antes.
- **Regra:** `gigantes`, calculado por `ilhas-quadros.mjs`: só com ganho de 3 vezes ou mais e com um pedaço da gigante à vista. Com ganho de 2 vezes, a Islândia e Madagascar perdiam o formato conhecido e ficaram como eram.
- **Fonte:** o Overpass continua fora do ar; o download espera.
- **Verificação:** todas as etapas do `npm run check`, com teste novo. Fotos em 390 px de 7 dos 10 quizzes (Papua Nova Guiné também afastada) e, em 1280 px, da Papua Nova Guiné e dos quadros da Holanda. Mexendo rápido: Papua Nova Guiné e Java com 0 quadros perdidos. Não testado num celular de verdade.
- **Commit:** "Quiz de ilhas: com uma ilha gigante, o mapa abre nas pequenas".

### Rodada 608 — Contorno fino em 1.669 ilhas

- **O que mudou:** muitas ilhas vinham do Natural Earth, desenhadas com poucas retas. Agora 1.669 ilhas de 66 países usam o contorno do OpenStreetMap que já estava guardado no projeto. As ilhas com uma reta de mais de 40% do tamanho delas caíram de 425 para 24. A diferença aparece ao aproximar; com o mapa todo aberto quase não muda. A costa em verde escuro continua como era.
- **Como:** `scripts/dados/ilhas-finas.mjs`, chamado pelo build de cada país. Só troca o desenho, e só se for a mesma ilha, sem subir na costa nem cobrir uma vizinha.
- **Repetidas:** saíram Huahine Nui (metade de Huahine, em quiz já publicado da França), e Likiep e Sibylla (dentro dos atóis de mesmo nome ou lugar, nas Ilhas Marshall). Total: 6.738 ilhas em 489 quizzes. As outras listas de ilhas ficaram iguais.
- **Peso:** os arquivos das ilhas foram de 2,4 para 4,0 MB comprimidos.
- **Verificação:** todas as etapas do `npm run check`, com teste novo do sentido dos contornos. Ele achou lascas de poucos metros viradas do avesso no Brasil, no Chile, em Cuba e na França (as de Cuba e da França já estavam lá); saíram. Fotos antes e depois de Cabo Verde, Grécia, Japão, Noruega e Chile em 390 px. Mexendo rápido, Chile, Canadá e Grécia com 0 quadros perdidos. A Noruega perde 0 a 1 (antes, 2 na medida feita): é a limpeza de memória do navegador, uns 5 segundos depois de abrir. Não testado num celular de verdade.
- **Fonte:** o Overpass continua fora do ar.
- **Commit:** "Ilhas do mundo: contorno fino em 1.669 ilhas".

### Rodada 609 — Ilhas coladas: o toque aproxima em vez de contar erro

- **O que mudou:** nos quizzes de ilhas, tocar onde duas ilhas sem resposta ficam a menos de 12 pixels uma da outra aproxima o mapa, para a pessoa escolher. Antes contava erro, ou valia qualquer uma das duas. Os quizzes de cidades já faziam assim (com 8 pixels). Cerca de 30 dos 489 quizzes abrem com as vizinhas a menos de 10 pixels, como o Maranhão, Buenos Aires e Guangdong.
- **Como:** `ilhaColada` em `mapaGeometria.ts`, que conta a partir da ilha mais perto do dedo e ignora as do mesmo nome.
- **Fonte:** o Overpass voltou, e o download terminou os 9 países que faltavam e os Estados Unidos. 15 países ainda não publicados foram refeitos com as ilhotas: entraram 8 ilhas em 5 países (Ilhas Salomão, Tanzânia, Equador, Nicarágua e Seicheles). Total: 6.746 ilhas em 489 quizzes. Nenhum quiz publicado mudou.
- **Pausa da Noruega:** é a limpeza de memória do próprio navegador, já explicada nas rodadas 461 a 480; aparece e some entre medidas iguais. Saiu das pendências.
- **Estados Unidos:** montam, com 535 ilhas em 39 quizzes, mas ainda não entraram: Porto Rico caiu junto da Flórida, e Samoa Americana junto do Havaí.
- **Verificação:** todas as etapas do `npm run check`, com 4 testes novos. Toques de verdade no robô, em 390 px, em Maranhão, Buenos Aires, Guangdong e Queensland. Fotos de seis quizzes com quadros ainda não vistos e de seis países refeitos. Não testado num celular de verdade.
- **Commit:** "Quiz de ilhas: o toque em ilhas coladas aproxima o mapa".

### Rodada 610 — Ilhas dos Estados Unidos e versão 0.130.0

- **O que mudou:** 533 ilhas dos Estados Unidos em 42 quizzes, por estado e com bandeira. Porto Rico, Ilhas Virgens Americanas, Samoa Americana e as Marianas com Guam têm quiz próprio. Total: 7.279 ilhas em 531 quizzes, de 72 países.
- **Como:** as Aleutas do outro lado da linha de data ficam junto do Alasca. Saíram cinco cadastros que não são ilha ou têm contorno errado (duas reservas, um parque, a de Swains e a península de Barnegat) e duas ilhas do rio Detroit. Ilhas sem moradores longe dos estados (Midway, Wake e outras) e Navassa, que o Haiti reclama, ficam fora.
- **Verificação:** todas as etapas do `npm run check`; lista completa de nomes lida; fotos em 390 px do menu e de 11 quizzes. Mexendo rápido: Alasca com 0 quadros perdidos e Washington com 1. APK e exe da 0.130.0 conferidos (assinatura, versão, e o exe abre). Não testado num celular de verdade.
- **Commit:** "Versão 0.130.0: ilhas dos Estados Unidos e contornos finos".

### Rodada 611 — Ilhas da Rússia, e o risco no meio de três ilhas de Fiji

- **O que mudou:** 540 ilhas da Rússia em 36 quizzes, por região e com bandeira. Total: 7.819 ilhas em 567 quizzes, de 73 países.
- **Nomes:** 1.429 ilhas só têm nome em russo na fonte. `scripts/dados/russo.mjs` passa para letras latinas pela regra BGN/PCGN, na forma comum. Nos 625 pares da fonte com nome em russo e em inglês, 389 saem iguais; nas 70 diferenças lidas, quase todas são nome traduzido, nome estrangeiro ou outra grafia. Na Terra de Francisco José, com nomes ingleses e alemães, a regra não é usada. Nomes não revisados por falantes.
- **Correção em país publicado:** Taveuni, Rabi e Vanua Levu, em Fiji, apareciam cortadas por uma linha reta, na linha de data. O contorno fino da rodada 608 vinha cortado; agora é costurado (`ilhas-finas.mjs`), como em Wrangel. As listas de Fiji não mudaram.
- **Disputadas:** Iturup, Kunashir, Shikotan e Habomai, reclamadas pelo Japão, ficam só no mapa (`docs/pendencias/decidir.md`).
- **Verificação:** todas as etapas do `npm run check`, com teste novo para a linha de data. Fotos em 390 px do menu, de 10 quizzes da Rússia e de um de Fiji. Mexendo rápido: Arkhangelsk com 0 quadros perdidos e Sakha com 1. Não testado num celular de verdade.
- **Commit:** "Ilhas do mundo: Rússia, e Fiji sem o risco da linha de data".

### Rodada 612 — Groenlândia, Faroé e mais seis, e quizzes de ilhas que abrem mais perto

- **O que mudou:** quizzes de ilhas de Groenlândia (472 ilhas em 31 quizzes), Ilhas Faroé (15), Kiribati (24), Turcas e Caicos (12), Ilhas Cook (13), Coreia do Norte (15), Ilhas Virgens Britânicas (9) e Tuvalu (7). Total: 8.385 ilhas em 607 quizzes, de 81 países e territórios. Os cinco territórios aparecem no menu de ilhas com nome e bandeira, sem entrar em nenhum outro quiz (`TERRITORIOS_COM_ILHAS`).
- **Mapas que abriam longe demais:** quando metade das ilhas ficava com menos de 4 pixels, as distantes agora vão para um quadro mesmo na costa do mesmo continente (`ilhas-quadros.mjs`). Os quizzes com ilhas de menos de 5 pixels caíram de 69 para 52. Mudou o desenho de quizzes já publicados em 13 países, sem mudar a lista de ilhas nem a numeração.
- **Rússia:** duas partes com dois montes de ilhas distantes foram divididas (38 quizzes, 539 ilhas). Tuzla, no estreito de Kerch, e a Crimeia saíram: são da Ucrânia.
- **Correções na montagem:** num país só de ilhas pequenas, a maior era tratada como continente e sumia (Rarotonga). Streymoy, a maior das Faroé, está cadastrada como cais no OpenStreetMap e foi pedida pelo código.
- **Falta:** South Caicos (Turcas e Caicos), Butaritari e Nonouti (Kiribati) não vieram com nome na lista da fonte; ver antes de publicar.
- **Verificação:** todas as etapas do `npm run check`, com teste novo do menu. Listas e numeração dos 72 países publicados iguais às da versão 0.130.0. Fotos em 390 px. Mexendo rápido: Groenlândia 0 quadros perdidos, Colômbia 1. Não testado num celular de verdade; nomes não revisados por falantes.
- **Commit:** "Ilhas do mundo: Groenlândia, Faroé e mais seis; mapas abrem mais perto".

### Rodada 613 — South Caicos, os atóis de Kiribati, Omã e Haiti

- **O que mudou:** quizzes de ilhas de Omã (9) e Haiti (6). Total: 8.407 ilhas em 610 quizzes, de 83 países e territórios.
- **Ilhas que faltavam:** South Caicos estava dentro do cadastro de East Caicos; agora são duas. Butaritari, Nonouti, Abaiang, Marakei, Abemama e Maiana entraram em Kiribati (30 ilhas em 2 quizzes), com nome e coordenada da Wikidata e contorno do Natural Earth.
- **Defeito achado nas fotos:** com as ilhas novas, tocar em Kiribati não abria nada, porque elas ficavam sem lugar no menu. Corrigido antes de publicar, com teste para todos os países.
- **Verificação:** todas as etapas do `npm run check`. Fotos em 390 px. Mexendo rápido: Kiribati e Haiti com 0 quadros perdidos. Não testado num celular de verdade; nomes não revisados por falantes.
- **Falta:** em Tuvalu as ilhas aparecem muito pequenas. O download da Mauritânia, do Kuwait e da Tunísia falhou (serviço do OpenStreetMap sem resposta).
- **Commit:** "Ilhas do mundo: Omã, Haiti, South Caicos e atóis de Kiribati".

### Rodada 614 — Mais quizzes de ilhas abrem perto

- **O que mudou:** quizzes de 12 países em que as ilhas abriam minúsculas agora abrem de 2 a 8 vezes mais perto, com as distantes num quadro: Florida Keys, Baixa Califórnia, Okinawa, Taiti, litoral do Nordeste, norte da Sibéria, Tuvalu e outros. Os quizzes com ilhas de menos de 5 pixels caíram de 52 para 40.
- **Como:** em `ilhas-quadros.mjs`, com as ilhas miúdas, a distância que separa um grupo acompanha o tamanho do mapa (15% dele, no máximo 200 km). Um quadro só vale se as ilhas dentro dele não encolherem: no Golfo Pérsico viravam pontinhos, e o mapa do Irã ficou como estava.
- **Não mudou:** a lista de ilhas, os contornos e a numeração de todos os quizzes (comparados um a um).
- **Verificação:** todas as etapas do `npm run check`. Fotos em 390 px de 10 mapas. Mexendo rápido: Flórida com 0 quadros perdidos e Sakha com 1. Não testado num celular de verdade.
- **Falta:** 40 quizzes ainda abrem com ilhas miúdas, quase todos arquipélagos contínuos (Maldivas, Madagascar, Guangdong), em que não há ilha distante para separar.
- **Commit:** "Ilhas do mundo: mais quizzes abrem perto, com as distantes num quadro".

### Rodada 615 — O toque em "Clicar" vale na hora nos quizzes de ilhas

- **O que mudou:** nos quizzes de ilhas, "Clicar" e "Digitar" ficavam desligados até o mapa carregar: até 1 segundo num celular fraco, e o toque dado antes se perdia. Agora o toque vale, o botão fica mais claro e o jogo abre sozinho quando o mapa chega. A troca de tela também não recomeça mais o preparo do mapa.
- **Vizinhos com o contorno certo:** nas Ilhas Virgens Britânicas, a ilha vizinha era um losango. Turcas e Caicos, Virgens Britânicas, Faroé e Cook ganharam o contorno detalhado do que fica em volta (`build-vizinhos-perto.mjs`, 70 KB ao todo). A Groenlândia passa do limite de tamanho e fica como estava.
- **Medido (6 vezes mais lento, sem esperar nada entre os toques):** do toque em "Clicar" até o mapa, 2,0 s no Canadá, 1,6 s no Alasca e 1,0 s em Sakha, com o arquivo inteiro do país no meio. `ferramentas/pressa.mjs` procurava um mapa que não existe mais e foi corrigido. Os arquivos de ilhas somam 5,2 MB comprimidos, de 51 MB do app.
- **Verificação:** todas as etapas do `npm run check`. Fotos em 390 px de 6 mapas. Não testado num celular de verdade.
- **Commit:** "Quizzes de ilhas: o toque em Clicar vale na hora; vizinhos detalhados nos territórios".

### Rodada 616 — "Krasin Island" vira "Ilha Krasin"

- **O que mudou:** 648 ilhas de países em que o inglês não é a língua do lugar apareciam em português como "Krasin Island". Agora aparecem "Ilha Krasin". O mesmo em espanhol, francês, italiano, galego e catalão, em que a palavra vem antes do nome e não muda.
- **O que não muda:** o nome em si nunca é traduzido (`src/ilhas/nome.ts`). Ficam em inglês as ilhas de países em que o inglês é usado (Canadá, Estados Unidos, Filipinas e outros) e as que têm uma palavra inglesa no nome ("Coal Mine Island"), que ficariam pela metade. Nome em português da Wikidata continua valendo antes. Ao digitar, valem o nome novo, o antigo e só "Krasin".
- **Verificação:** todas as etapas do `npm run check`, com dois testes novos: a regra, e nenhum nome repetido no mesmo quiz nos seis idiomas. Fotos em 390 px do menu e dos dois modos. Nomes não revisados por falantes.
- **Commit:** "Ilhas do mundo: 'Island' vira 'Ilha' onde o inglês é só tradução".

### Rodada 617 — Nome de ilha sempre começa com maiúscula

- **O que mudou:** 1.777 nomes de ilhas vinham da fonte com inicial minúscula ("île de la Tortue", "isola di Capri"), quase todos em francês, italiano, catalão, russo e espanhol; em português não havia nenhum. Agora começam com maiúscula no menu e na pergunta (`comMaiuscula`, em `src/ilhas/nome.ts`). O georgiano fica de fora: não usa maiúscula no começo.
- **Olhado e sem defeito:** realista na Groenlândia, Kiribati, Faroé, Haiti, Turcas e Caicos e Omã; escuro em Omã; computador (1.280 px) na Groenlândia e em Kiribati. No Haiti a terra grande é clara porque São Domingos também é pergunta.
- **Fluidez (processador 4 vezes mais lento, modo normal):** com o mapa andando, Haiti 0 quadros perdidos; Kiribati 0 em duas de três medidas. Na primeira, 2 quadros perdidos (um de 60 ms), que não se repetiram; numa das outras, 1 com o mapa parado.
- **Verificação:** todas as etapas do `npm run check`. Não testado num celular de verdade.
- **Commit:** "Ilhas do mundo: o nome sempre começa com maiúscula".

### Rodada 618 — Nomes de ilhas errados na fonte

- **O que mudou:** 330 nomes corrigidos, em 40 países. A ilha sueca Öja aparecia em português como "Olho" e Fjärdlång como "Quarto comprimento" (traduções ao pé da letra na Wikidata, em 23 e 25 idiomas): agora valem os nomes suecos. Em vietnamita, quatro ilhas Nicobar tinham o nome de aldeias de Karnataka. E nomes com o lugar atrás ("Santiago, Cabo Verde", "Scalpay, Outer Hebrides") ficam só com o nome.
- **Como:** `scripts/dados/ilhas-nomes.mjs`, chamado no fim de `build-ilhas-do-mundo.mjs`. O complemento só sai se não deixar duas perguntas do quiz iguais. O nome da fonte, as partes e os contornos não mudam (comparado com a versão anterior, arquivo por arquivo).
- **Conferido também:** nenhum quiz tem dois nomes iguais, em nenhum idioma. Em português, os 726 nomes foram comparados com o original e os 51 mais diferentes, lidos um a um. Nos outros idiomas, só uma parte da lista de suspeitos foi lida; nenhum falante revisou.
- **Download:** o serviço do OpenStreetMap (overpass-api.de) não aceita conexão, nem pelo `curl`: fora do ar ou recusando o nosso acesso. Uma tentativa por rodada, sem insistir nem usar outro caminho. Faltam MR, KW, TN, CR, PE, NG, SL, GN, SN, KE, UA e CM.
- **Verificação:** todas as etapas do `npm run check`, com um teste novo.
- **Commit:** "Ilhas do mundo: nomes errados da fonte corrigidos".

### Rodada 619 — Ilhas com o nome do parque, do distrito ou do arquipélago

- **O que mudou:** 205 nomes errados saíram, em 20 países, quase todos fora do português. Coiba era "Parque Nacional Coiba" em espanhol e em mais nove idiomas; Phuket, "Provincia de Phuket"; em malaio, oito ilhas dos Estados Unidos eram "vulcão"; uma ilha da Tailândia se chamava "frwiki" em francês. Dez ilhas do Chile e uma da Malásia tinham o nome do arquipélago inteiro. Nesses casos vale o nome da fonte.
- **Por quê:** no OpenStreetMap, a ilha aponta para a ficha da Wikidata do parque ou do arquipélago.
- **Como:** regras em `scripts/dados/ilhas-nomes.mjs`. As listas de ilhas e os contornos não mudaram, e nenhum quiz ficou com dois nomes iguais em nenhum idioma.
- **Revisão:** a lista de nomes que fogem dos outros idiomas (alfabeto latino) foi lida inteira. Ficaram alguns em dúvida, que não dá para confirmar sem fonte: Spitsbergen em húngaro e finlandês, e Isla Cook, que em espanhol aparece como "Isla London". Nos outros alfabetos, só a busca por palavras.
- **Verificação:** todas as etapas do `npm run check`, com um teste novo. Fotos em 390 px dos menus do Panamá, Suécia, Chile, Canadá e Fiji.
- **Commit:** "Ilhas do mundo: tira nome de parque, distrito e arquipélago".

### Rodada 620 — Versão 0.131.0

- **O que mudou:** versão nova com as rodadas 611 a 620: 11 países e territórios a mais nos quizzes de ilhas (Rússia, Groenlândia, Coreia do Norte, Omã, Haiti, Kiribati, Tuvalu, Faroé, Cook, Turcas e Caicos e Virgens Britânicas), nomes arrumados e mapas que abrem mais perto. São 8.407 ilhas em 610 quizzes.
- **Progresso salvo:** nos 72 países já publicados, as partes e as ilhas de cada uma são idênticas às da 0.130.0.
- **Verificação:** todas as etapas do `npm run check`; APK (assinatura e versão) e exe (abre) conferidos antes de publicar; site conferido depois no ar.
- **Commit:** "Versão 0.131.0: ilhas da Rússia e da Groenlândia, e nomes arrumados".
