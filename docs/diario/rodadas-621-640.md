# Rodadas 621 a 640

### Rodada 621 — Nomes errados que vinham da fonte

- **O que mudou:** saíram 34 nomes errados de capitais e estados, e outros quatro foram corrigidos, quase todos em usbeque, suaíli, hauçá e filipino. Maebashi, no Japão, tinha em usbeque o nome de uma página de usuário da Wikipédia; Yellowknife, no Canadá, aparecia em espanhol como "Cuchillo amarillo" (voltou a ser Yellowknife); o Rio Grande do Sul, em filipino, como "BR-RS". Sem o nome do idioma, o jogo usa o inglês.
- **Lugares, picos e pontos turísticos:** a serra da Ibiapaba tinha em holandês o nome de uma represa do Cazaquistão; o monte Hérmon, em usbeque, o de uma aldeia da Armênia. As abreviações da fonte ("S. do Cachimbo") foram escritas por inteiro ou tiradas. A cordilheira vizinha do Indocuche deixou de repetir o nome dele em português e virou Montes Paropamisus.
- **Maiúsculas:** 28 nomes começavam com minúscula em espanhol ("río Ebro"), e um em português ("catedral de Chartres").
- **Arquivos:** `scripts/dados/limpar-nomes-estados.mjs` (novo; roda por último), `build-lugares.mjs`, `build-nomes-picos.mjs`, `build-nomes-vias.mjs`, `build-rios.mjs`, `build-extras.mjs`, `build-capitais-regioes.mjs` e os dados que eles geram.
- **Verificação:** todas as etapas do `npm run check`; cada nome mudado foi comparado com o anterior. O `build-extras.mjs` baixa tudo de novo e mudaria o quiz: o `pontos.json` foi voltado e só teve a inicial corrigida. Sem fotos novas das telas. Nomes não revisados por falantes.
- **Ainda em dúvida, sem mudar:** Louga em inglês ("Nguer Malal"), Sacaca em holandês ("Al Jawf") e Bac Giang em tcheco ("Phu Lang Thuong").
- **Commit:** "Nomes errados da fonte corrigidos em capitais, estados e lugares".

### Rodada 622 — Estados com o nome certo em português

- **O que mudou:** 53 estados e regiões ganharam o nome certo em português do Brasil. Moscou aparecia como "Moskva" e a região dela como "Moskovskaya"; um distrito de Nauru se chamava "Distritos de Nauru"; uma região da Etiópia, só "Das Nações". Também: Ática, Peloponeso, Ilhas Jônicas, Quebec, Iucatã, Baixa Califórnia, Bagdá, Grande Manila, Terras Altas (Papua Nova Guiné), Kivu do Norte e do Sul.
- **Nos outros idiomas:** a região da capital da Dinamarca se chamava "Denmark" em inglês, e Moscou, "Moskva" em inglês e em espanhol. Quatro nomes antigos deram lugar aos atuais: La Guaira, Elías Piña, Sarpang e Gagaúzia.
- **Como:** os 2.900 estados com código da Wikidata foram comparados com ela, no rótulo e no título do artigo. As formas raras ("Quinxassa", "Utar Pradexe") não entraram. A lista fica em `scripts/dados/limpar-nomes-estados.mjs`.
- **Mapas pesados de ilhas, medidos (processador 4 vezes mais lento):** Nunavut e Magalhães com 0 quadros perdidos; Svalbard com 2 na primeira medida e 0 na segunda; a parte 2 de Svalbard, 1. Seis mapas vistos em 390 px, bem enquadrados. Nada mudou neles.
- **Verificação:** todas as etapas do `npm run check`, com teste novo; nenhum estado do mesmo país ficou com nome repetido em português, inglês e espanhol; fotos dos menus da Grécia, do Canadá e da Papua Nova Guiné. Não testado num celular de verdade.
- **Ainda em inglês, sem nome em português na fonte:** as regiões da Irlanda, o oeste da Tailândia, o sudoeste da Macedônia do Norte e as cinco regiões da Gâmbia.
- **Commit:** "Estados com o nome certo em português".

### Rodada 623 — Estados com o nome certo em inglês e espanhol

- **O que mudou:** 27 estados corrigidos. Em inglês, Darfur Ocidental era "West Soudan"; Sikasso, no Mali, era "Wassoulou"; e Bocas del Toro, no Panamá, tinha o nome da comarca vizinha. O inglês também aparece nos outros idiomas quando falta a tradução, então a correção vale para eles.
- **Também:** Kyiv, Timbuktu, Thessaly, Central Macedonia, Altai Krai e Altai Republic em inglês; em português, Tombuctu, Turquestão (nome atual do Cazaquistão do Sul) e Cidade de Zagreb.
- **Como:** os mesmos 2.900 estados da rodada 622, agora comparados em inglês e espanhol com o rótulo e os apelidos da Wikidata.
- **Mapas de ilhas medidos (processador 4 vezes mais lento):** Ilhas Riau e Nordland com 0 quadros perdidos. Abrindo sem esperar nada, o mapa de Nunavut leva 1,2 s depois do último toque, e o de Magalhães, 0,6 s. Cinco mapas vistos em 320 px de largura, bem enquadrados.
- **Verificação:** todas as etapas do `npm run check`, com teste novo; nenhum nome repetido no mesmo país em 13 idiomas. Sem fotos dos nomes novos. Não testado num celular de verdade.
- **Commit:** "Estados com o nome certo em inglês e espanhol".

### Rodada 624 — Estado e capital com a mesma grafia

- **O que mudou:** o estado e a capital de mesmo nome apareciam escritos de dois jeitos em português. A província turca era Kayseri, e a capital dela, "Caiseri"; Batman virava "Batmane"; Kahramanmaraş, "Cacramanemaraxe". Agora é uma forma só, sempre uma das duas que a fonte traz: 104 capitais e 21 estados mudaram.
- **Capitais de país:** Mbabane, Manágua, Lusaka, Porto-Novo e outras 10 ficaram iguais ao quiz das capitais do mundo ("Mebabane", "Lusaca" saíram).
- **Capitais conferidas:** 2.468 foram comparadas com a Wikidata em português, inglês e espanhol. Só Louga, no Senegal, estava errada em inglês. Saíram também um nome errado em tcheco para Adapazarı, outro para Bac Giang e um em holandês para Sacaca.
- **Quizzes de estados medidos (processador 4 vezes mais lento):** Rússia com 0 quadros perdidos em duas medidas; Turquia com 0 a 2 em quatro, um deles de uns 65 ms. É a limpeza de memória do navegador, já estudada em `docs/codigo/desempenho.md`.
- **Verificação:** todas as etapas do `npm run check`, com teste novo; fotos dos menus da Etiópia, Grécia, Nauru, Croácia, Panamá e Papua Nova Guiné com os nomes das rodadas 622 e 623. As capitais novas não foram fotografadas. Não testado num celular de verdade.
- **Commit:** "Estado e capital com a mesma grafia em português".

### Rodada 625 — A mesma cidade com o mesmo nome em todos os quizzes

- **O que mudou:** em português, Abidjan era "Abidjã" e Xian era "Xiam" no quiz das maiores cidades, e certas no das capitais dos estados. Agora são iguais nos dois.
- **Outros idiomas:** quatro capitais ficaram iguais ao quiz das capitais do mundo: Gitega, Abu Dabi e Andorra la Vella em espanhol, e Freetown (Antígua) em alemão.
- **O que foi comparado:** as 100 maiores cidades com as capitais de países e estados; e, em 11 idiomas, o estado com a capital de mesmo nome. Uma parte das diferenças é gramática da língua ("Varenská oblast" e "Varna"); outras são grafias diferentes, que ficaram como a fonte traz.
- **Tentado e desfeito:** copiar todos os nomes das capitais de país pelo nome em inglês. Misturava cidades (Trípoli da Grécia com a da Líbia) e trocava Porto-Novo por Cotonou.
- **Ficou diferente de propósito:** Kochi é "Cochim" na lista das maiores cidades (Índia) e "Kochi" na capital da província do Japão. São duas cidades.
- **Verificação:** todas as etapas do `npm run check`, com teste novo; fotos em 390 px dos quizzes de capitais da Turquia, Sri Lanka, Uzbequistão e Moldávia, com o país inteiro na tela. Fluidez não medida nesta rodada (só nomes mudaram). Não testado num celular de verdade.
- **Commit:** "Mesma cidade com o mesmo nome em todos os quizzes".

### Rodada 626 — Ilhas de mais cinco países (conteúdo novo)

- **O que mudou:** quizzes de ilhas da Tunísia (5), Costa Rica (8), Peru (5), Serra Leoa (8) e Guiné (6). Total: 8.439 ilhas em 615 quizzes, de 88 países e territórios. As partes já publicadas não mudaram.
- **Ilha do Coco:** não estava na lista de ilhas do OpenStreetMap. Nome e coordenada vieram da Wikidata, e o contorno, do Natural Earth. Fica a uns 500 km das outras, por isso aparece num quadro.
- **Sem quiz:** Mauritânia e Kuwait, com menos de 4 ilhas que servem. Nigéria, Senegal, Quênia, Ucrânia e Camarões não terminaram de baixar.
- **Quizzes medidos (processador 4 vezes mais lento, mapa andando):** Costa Rica e Peru com 0 quadros perdidos; Serra Leoa com 1, de 58 ms, na primeira medida e 0 na segunda. Tunísia e Guiné não foram medidas.
- **Verificação:** todas as etapas do `npm run check`, com teste novo; fotos dos cinco mapas em 390 px, com todas as ilhas à vista. Nomes não revisados por falantes. Não testado num celular de verdade.
- **Commit:** "Ilhas do mundo: Tunísia, Costa Rica, Peru, Serra Leoa e Guiné".

### Rodada 627 — Sete mapas de ilhas abrem mais perto

- **O que mudou:** sete quizzes de ilhas abriam tão longe que as ilhas pareciam pontinhos. Agora abrem de 2,6 a 19 vezes mais perto, com as ilhas distantes em quadros: Madagascar (abre no norte, onde estão 12 das 15), Austrália Meridional, Queensland (parte 2), Austrália Ocidental (parte 3), Guangdong na China, Krasnoiarsk na Rússia (parte 8) e Alasca (parte 17). As listas de ilhas não mudaram.
- **Como:** `scripts/dados/ilhas-quadros.mjs` tenta grupos menores quando os quadros não cabem, e a ilha gigante sai do enquadramento com ganho de 2,5 vezes se as outras forem pontinhos.
- **Tentado e desfeito:** Maldivas e Golfo Pérsico, onde os quadros confundiam ou encolhiam as ilhas.
- **Continuam pequenas:** Quebec (parte 1), Curilas (parte 1 da Rússia), Maldivas e Nayarit com Colima, no México: as ilhas ficam espalhadas demais, e os quadros não cabem.
- **Robô novo:** `ferramentas/ilhas-tapadas.mjs` abre a parte 1 de cada lugar e procura ilha atrás de botão ou fora da tela. Até aqui, só uma de Guadalupe com 44% atrás dos botões de zoom, e as duas gigantes de propósito (Cuba e Haiti). A varredura cobriu a Argentina até a França; falta da Grécia em diante.
- **Medido (processador 4 vezes mais lento, mapa andando):** Madagascar e Queensland parte 2 com 0 quadros perdidos.
- **Verificação:** todas as etapas do `npm run check`, com teste novo; fotos dos sete mapas em 390 x 800. Não testado num celular de verdade.
- **Commit:** "Sete mapas de ilhas abrem mais perto".

### Rodada 628 — Botões de zoom saem de cima das ilhas

- **O que mudou:** nos quizzes de ilhas (Clicar), os botões de zoom vão para a esquerda quando cobrem ilhas na direita e a esquerda está mais livre, como já faziam nos quizzes de estados. Uma ilha de Guadalupe tinha 44% atrás deles, e uma da Carélia (Rússia), 62%.
- **Como:** a escolha do canto saiu de dentro do mini-mapa (`useCantos`, em `src/components/MiniMapa.tsx`), e os quizzes de ilhas, que não têm mini-mapa, usam `CantoDoZoom`.
- **Varredura:** `ferramentas/ilhas-tapadas.mjs` abriu a parte 1 dos lugares dos 88 países em 390 x 800. Falharam cerca de 7 aberturas na Rússia, e parte de Papua Nova Guiné ficou sem abrir por falta de tempo. Fora as gigantes, que saem da tela de propósito, sobrou uma ilhota do Iêmen com 40% atrás dos botões. As partes 2 em diante não foram varridas.
- **Medido (processador 4 vezes mais lento):** Carélia e Nordland com 0 quadros perdidos, mapa andando. Abrir o aplicativo ficou igual: maior segunda parada de 55, 66 e 61 ms antes; 68, 63 e 61 depois. (Corrigido na 629: esse robô, `pressa.mjs`, conta desde o começo da página, e a parada não é a do quiz.)
- **Verificação:** todas as etapas do `npm run check`, com teste novo; fotos de Guadalupe, Carélia, Serra Leoa e Peru. Não testado num celular de verdade.
- **Commit:** "Botões de zoom saem de cima das ilhas".

### Rodada 629 — Lista de lugares das ilhas abre mais rápido

- **O que mudou:** tocar num país na lista de ilhas segurava a tela por 46 ms na Indonésia e 31 a 41 na Rússia; agora, 25 a 28 e 24 a 26 (4 vezes mais lento). Estados Unidos e Noruega ficam em 25.
- **Causa:** cada nome de lugar era lido de um texto toda vez que a lista perguntava, milhares de vezes na Indonésia. Agora é guardado na primeira leitura (`lugarDe`, em `src/ilhas/IlhasDoMundo.tsx`).
- **Abrir um quiz de ilhas:** uma parada de 31 ms em Serra Leoa e 34 em Portugal, medida com `tarefas.mjs`.
- **Tentado e desfeito:** o mesmo na lista de estados do Modo domínio: a medida não mudou.
- **Varredura:** os lugares da Rússia e de Papua Nova Guiné que faltavam na 628, em 390 x 800, e dez países das Américas e da Europa em 320 x 568 (faltaram os da África e da Oceania, por tempo). Nenhuma ilha atrás dos botões. Só a parte 1 de cada lugar.
- **Verificação:** todas as etapas do `npm run check`; fotos das listas da Indonésia e da Rússia. Não testado num celular de verdade.
- **Commit:** "Lista de lugares das ilhas abre mais rápido".

### Rodada 630 — Versão 0.132.0

- **O que mudou:** versão nova com as rodadas 621 a 629: ilhas de mais cinco países, nomes de estados e capitais corrigidos, mapas de ilhas que abrem mais perto, botões de zoom que saem de cima das ilhas e lista de lugares mais rápida.
- **Verificação:** todas as etapas do `npm run check`; as partes dos quizzes de ilhas da 0.131.0 continuam iguais. APK, exe e site são conferidos depois deste commit; o que falhar entra na rodada seguinte. Não testado num celular de verdade.
- **Commit:** "Versão 0.132.0: mais ilhas, nomes corrigidos e mapas mais perto".

### Rodada 631 — Lista de lugares das ilhas entra aos poucos

- **O que mudou:** a lista de lugares entra em pedaços de seis, um por quadro (`AosPoucos`), e é posta em ordem uma vez só. Maior parada ao tocar no país, 4 vezes mais lento: Indonésia, 29 a 32 ms antes e 17 a 18 depois; Rússia, 22 a 30 antes e 20 a 22 depois; Japão, 22 a 24 antes e 17 a 18 depois (duas voltas).
- **Tocar em Clicar:** o perfil em Portugal mostra o tempo espalhado (desenho do mapa, montagem da tela), sem uma parte grande para tirar. Ficou como estava.
- **Varredura:** em 320 x 568, a parte 1 em mais países da África, Ásia e Oceania; em 390 x 800, todas as partes de Bahamas e Chile e parte das de Croácia e Finlândia. Fora as ilhas gigantes, cortadas de propósito, só uma de Miyagi, no Japão, fica 41% atrás dos botões em 320 x 568; do outro lado também há uma ilha, e ficou assim.
- **Robô novo:** `ferramentas/botao-atualizar.mjs` confere o botão de versão nova; da 0.131.0 para a 0.132.0, apareceu e funcionou.
- **Verificação:** todas as etapas do `npm run check`; fotos das listas da Indonésia e do Japão. Não testado num celular de verdade.
- **Commit:** "Lista de lugares das ilhas entra aos poucos".

### Rodada 632 — Ilhas da Antártida (conteúdo)

- **O que mudou:** a Antártida entrou em "Ilhas do mundo", com título, ícone e bandeira próprios: 113 ilhas em 12 quizzes, por região. Total: 8.552 ilhas em 627 quizzes, 89 países e territórios.
- **De onde vem:** nome e coordenada da Wikidata; contorno do Natural Earth. Uma ilha só entra quando a coordenada cai num pedaço de terra em que não há outra cadastrada, ou quando a área confirma qual é (`scripts/dados/pontos-da-wikidata.mjs`). Quijada e Novyy ficaram fora, por não dar para confirmar o tamanho. Outras 66 terras do mapa ficam sem nome, em verde escuro.
- **Corrigido no caminho:**
  - O gerador costurava o contorno da Antártida na linha de data e criava um risco de ponta a ponta; 40 ilhas pareciam presas em terra.
  - Ilha solta que girava ao contrário do maior pedaço saía oca no mapa (`malha.ts`). Teste novo.
- **Fluidez, 4 vezes mais lento:** parte 1, nenhum quadro perdido; parte 9 (Alexandre), 1 quadro de 61 ms.
- **Ilhas escondidas:** nenhuma nos 12 quizzes, em 390 x 800; três têm uma ilha com menos de 4 pixels.
- **Verificação:** todas as etapas do `npm run check`; foto dos 12 quizzes e do menu. A maioria das ilhas só tem nome em inglês na fonte, e os nomes não foram revisados por quem conhece o lugar. Não testado num celular de verdade.
- **Commit:** "Ilhas do mundo: Antártida".

### Rodada 633 — Um toque a menos nas ilhas

- **O que mudou:**
  - Nas ilhas, o lugar com um quiz só (280 dos 348) abre direto na escolha do modo. Antes, passava por uma lista com um botão só. Voltar leva à lista de onde a pessoa veio.
  - O ícone no alto das telas de ilhas é o do continente do país. Antes, era sempre o da Oceania.
- **Parada de 61 ms do quiz de Alexandre (rodada 632):** não se repetiu em duas medidas novas, com 0 quadros perdidos e o maior de 19 ms. Nada foi mudado por causa dela.
- **Antártida conferida em foto:** modo realista (partes 1, 3 e 9), Digitar, tema escuro e tela larga. Nenhum defeito.
- **Robô:** `ilhas-tapadas.mjs` aceita o país que abre direto no modo.
- **Verificação:** todas as etapas do `npm run check`; teste novo do caminho de ida e volta; fotos da Antártida, de Hokkaido e de Portugal. Não testado num celular de verdade.
- **Commit:** "Ilhas: lugar com um quiz só abre direto".

### Rodada 634 — Ilhas pequenas em volta de uma gigante

- **O que mudou:** dois quizzes abrem 2,1 vezes mais perto, nas ilhas pequenas, com a gigante cortada pela borda: Bornéu (Kalimantan Oriental) e Ilha Sul (Marlborough, Wellington, Tasman). A regra, em `ilhas-quadros.mjs`: nove outras ilhas ou mais, metade delas abaixo de 5 pixels, e o mapa pelo menos 2 vezes mais perto sem a gigante.
- **Varredura em 390 x 800, todas as partes:** Canadá, Rússia, Groenlândia, Grécia, Chile, Noruega, Austrália, Brasil, Finlândia, Suécia, Holanda, Dinamarca, Papua Nova Guiné, Ilhas Salomão, China, França, Reino Unido, Itália, Croácia, Cuba, Vanuatu, Venezuela, México, Fiji e Panamá. Em parte: EUA (faltaram os últimos lugares da lista), Indonésia, Filipinas, Japão, Coreia do Sul, Myanmar, Vietnã, Índia e Malásia. Escondidas ao abrir, só as gigantes, cortadas de propósito.
- **Testado e desfeito:** quadros com grupo principal de só um quarto das ilhas (Quebec, Irã, Omã). Aproximava o mapa de 2,8 a 13 vezes, mas tirava quase todas do lugar; Ormuz ia parar longe do estreito.
- **Continuam com muitas ilhas abaixo de 4 pixels:** Maldivas (14 de 17), Quebec parte 1 (16 de 23), Índia/Tamil Nadu (4 de 5), Nova Caledônia, Polinésia Francesa, Irã, Rússia parte 1 (RUS-2616), Ilhas Marshall. São correntes compridas: dividir em mais quizzes resolveria, mas muda a lista já publicada.
- **Fluidez, 4 vezes mais lento:** Bornéu com 0 quadros perdidos, o maior de 23 ms.
- **Verificação:** todas as etapas do `npm run check`; fotos de antes e depois da Ilha Sul e foto de Bornéu; Nova Zelândia também em 320 x 568. Não testado num celular de verdade.
- **Commit:** "Ilhas: Bornéu e Ilha Sul abrem mais perto".

### Rodada 635 — Vizinhos com a forma de verdade nos quizzes de ilhas

- **O que mudou:** nos quizzes de ilhas, a terra dos países vizinhos, em verde escuro, aparecia quadrada (Langkawi na Tailândia, Vanuatu ao lado da Nova Caledônia). O contorno era o do país inteiro, e as ilhas abrem bem mais perto. Agora 84 países e territórios têm vizinhos com o detalhe do tamanho de cada quiz.
- **Como:** `build-vizinhos-perto.mjs` gera também `ilhasXX.json`, da mesma fonte (Natural Earth 10m). Os arquivos antigos saíram idênticos. China, Índia e Rússia seguem como antes: o desenho delas depende da escolha sobre territórios disputados.
- **Peso:** 3,8 MB a mais no app (de 100,7 para 104,6), sem compressão.
- **Varredura das ilhas:** Filipinas, Japão, Vietnã, Tailândia, Bangladesh, Coreia do Sul, Myanmar, Índia, Turquia, Argentina, Iêmen, Moçambique, Eritreia, Equador, Guiné-Bissau e EAU. Escondida, só uma do Iêmen (40%, atrás do zoom), além das gigantes cortadas de propósito.
- **Fluidez, 4 vezes mais lento:** Nunavut igual (maior 19 e 18 ms, 0 perdidos). Finnmark perde um quadro de uns 85 ms, antes e depois, só quando o robô mede outro quiz antes: é a limpeza de memória da página que ele recarregou. Sozinho, 0 perdidos. O de Alexandre (rodada 632) também era o segundo da medida. Trocar de quiz sem recarregar, como faz uma pessoa, não foi medido.
- **Verificação:** todas as etapas do `npm run check`; fotos de 10 quizzes, com fronteira de terra em Washington, Croácia, Alemanha, Haiti e Sabá. Não testado num celular de verdade.
- **Commit:** "Ilhas: vizinhos com contorno detalhado".

### Rodada 636 — Trocar de quiz sem fechar o app

- **Fluidez medida, 4 vezes mais lento, sem recarregar a página entre os quizzes:** 0 quadros perdidos e o maior de 19 ms em Nunavut 1 → 2, Antártida 9 → 1, Europa pela segunda vez, mundo realista pela segunda vez e mundo → ilhas. O quadro de 85 ms das rodadas 632 e 635 só aparecia com o robô recarregando a página.
- **Outras medidas, também com 0 perdidos:** mexer 0,3 s depois de abrir (Nunavut, Finnmark, Pará, mundo); ilhas no realista (Tailândia, Nunavut; maior 21 ms). Responder em três quizzes de ilhas: um toque com dois quadros de 21 ms, os outros 23 sem nada acima de 20. Fim do jogo em Finnmark: nada acima de 20 ms.
- **O que mudou:** nos 14 quizzes com uma ilha gigante, a tela grande mostra tudo quando metade das pequenas já passa de 14 pontos. No computador, Bali abria com 92% dela para fora. No celular nada muda.
- **Robôs:** `quadros.mjs` aceita seletor no caminho, para sair de um quiz e abrir outro; `ilhas-tapadas.mjs`, no modo "primeira", não abre mais os quizzes das outras partes (parava no Brasil).
- **Varredura da primeira parte de cada lugar, em 1280 x 800, 768 x 1024 e 320 x 568:** nenhuma ilha escondida além das gigantes. Cada tamanho pegou só uma parte dos países, e algumas listas pararam no tempo limite.
- **Verificação:** todas as etapas do `npm run check`; fotos de Bali, Niigata, Waikato, Pinar del Río e Sarawak. Não testado num celular de verdade.
- **Commit:** "Ilha gigante abre inteira na tela grande".

### Rodada 637 — Letras trocadas nos nomes

- **O que mudou:** nomes que traziam da fonte letras de outra escrita, quase iguais na tela, foram corrigidos: "Архангельcк" com um c latino, "Αμoργός", "Korçula" com um o cirílico. Nos idiomas novos, 45 nomes mudaram; nas ilhas, 17. No macedônio, "сѐ" em 6 lugares. "ARAKAN" (vietnamita) e "YXLAN" deixaram de vir em maiúsculas.
- **Por quê:** no modo Digitar, quem escrevia certo podia levar erro. Quando não dá para saber a letra certa, fica o nome em inglês.
- **Como:** `scripts/dados/umaEscrita.mjs`, usado por `build-nomes-novos.mjs` e `ilhas-nomes.mjs`. O teste `umaEscrita.test.ts` impede que volte.
- **Telas de ilhas em outros idiomas:** 15 idiomas com letra normal e 10 com letra grande, em 320 de largura, três países cada: nenhum texto para fora.
- **Varredura das ilhas em 320 x 568 e em parte dos países em tablet e computador:** três ilhas ficam de 41% a 49% atrás dos botões de zoom, só em 320 x 568 (Lampung, Miyagi e Califórnia). Ficaram assim.
- **Costa reta em Miyagi:** a fonte (Natural Earth 10m) tem 78 pontos no trecho, todos usados.
- **Overpass voltou:** baixados NG, SN, KE, CM, SG, DO, MU e AG para a rodada 638. JM, QA, SD, ZA, AO, GQ, TL e MT falharam; tentar de novo.
- **Verificação:** todas as etapas do `npm run check`. Os nomes não foram revisados por falantes. Não testado num celular de verdade.
- **Commit:** "Nomes sem letras de outra escrita".

### Rodada 638 — Ilhas do Caribe, da Nigéria, de Singapura e da República Dominicana

- **O que mudou:** seis quizzes novos. O Caribe junta 49 ilhas de vários países em três partes: de Cuba a Porto Rico, das Ilhas Virgens à Dominica, e da Martinica a Trindade, com Aruba, Curaçau e Bonaire. Nigéria tem 6 ilhas, Singapura 8 e República Dominicana 4.
- **Por quê:** países pequenos, com uma ou duas ilhas, não davam quiz sozinhos. Barbados, Santa Lúcia, Dominica, Granada e outros agora entram.
- **Como:** `build-ilhas-do-caribe.mjs`. O nome "Caribe" já existia nos 79 idiomas, e o ícone é o do Caribe no mapa das Américas, no lugar da bandeira.
- **Corrigido no caminho:** o desenho grosso do país aparecia por baixo de Saba, Santo Eustáquio, Guadalupe e Singapura. Pulau Tekong vinha com o nome de um quartel. Bogomerom (Nigéria) fica num lago a 700 km das outras e saiu.
- **Fica assim:** na Nigéria, duas ilhas abrem com menos de 4 px, e a pessoa precisa aproximar.
- **Overpass:** voltou a não responder; faltam MT, QA, JM, ZA, TL, SD, AO e GQ.
- **Verificação:** todas as etapas do `npm run check`; fotos em 390 e 1280; nenhuma ilha atrás dos botões; em celular 4x mais lento, nenhum quadro perdido no Caribe (partes 1 e 2) e na Nigéria. Nomes não revisados por falantes. Não testado num celular de verdade.
- **Commit:** "Ilhas do Caribe, Nigéria, Singapura e República Dominicana".

### Rodada 639 — Caribe e Nigéria abrem mais perto

- **O que mudou:** o sul do Caribe abre 2,9 vezes mais perto, com Aruba, Curaçau e Bonaire num quadro no mar. A Nigéria abre 2,2 vezes mais perto, com Lagos num quadro. A costa vizinha do Caribe (Venezuela, Flórida, Bahamas) ficou detalhada; antes era reta.
- **Como:** `MIUDAS` em `ilhas-quadros.mjs`, por país. `build-vizinhos-perto.mjs XC NG` refaz só os países pedidos, em 1 segundo, em vez de 1 minuto.
- **Testado e recusado:** a mesma regra em todos os países mudaria mais de 100 quizzes já publicados e tiraria muitas ilhas do lugar verdadeiro.
- **Verificação:** todas as etapas do `npm run check`. Nenhuma ilha nova atrás dos botões em 320x568, 768x1024 e 1280x800. Modo realista com relevo em tudo. Em celular 4x mais lento, nenhum quadro perdido em Singapura, República Dominicana, Nigéria e Caribe, inclusive no realista (partes 1 e 2). Uma medida da parte 3 perdeu 2 quadros; repetida quatro vezes, três deram zero e a outra perdeu 1, na limpeza de memória da página recarregada. Não testado num celular de verdade.
- **Commit:** "Caribe e Nigéria abrem mais perto".

### Rodada 640 — Versão 0.133.0

- **O que mudou:** versão nova com as rodadas 631 a 639: ilhas da Antártida, do Caribe, da Nigéria, de Singapura e da República Dominicana, mapas de ilhas mais perto e com a costa vizinha detalhada, lugar com um quiz só que abre direto e nomes com letras trocadas corrigidos.
- **Verificação:** todas as etapas do `npm run check`; as partes dos quizzes de ilhas da 0.132.0 continuam com as mesmas ilhas. APK, exe e site são conferidos depois deste commit; o que falhar entra na rodada seguinte. Não testado num celular de verdade.
- **Commit:** "Versão 0.133.0: Antártida, Caribe e mapas de ilhas mais perto".
- **Depois do commit:** publicada no site em 2026-12-28 (GitHub passou). Botão de atualizar conferido da 0.132.0 para a 0.133.0; 1.743 endereços respondendo 200; jogo aberto sem internet; exe abriu; assinatura do APK igual à do site; os dois na pasta do Desktop.
- **Ciclos pausados** pelo usuário em seguida; as respostas dele estão em `docs/usuario/decisoes.md` e a ordem do trabalho em `docs/pendencias/fazer.md`.
