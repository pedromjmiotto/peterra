# Ainda por fazer

Os quatro pedidos de 2026-12-28 foram feitos na rodada 641 e **ainda não foram publicados** (a rodada 642 também não).

**Espera um sim: aba "Próximos de mim"** (analisada em 2026-12-28): quiz dos estados do país, das cidades do estado e das ilhas perto. Os quizzes já existem; falta achar o estado pela localização (GPS com permissão, ponto dentro do contorno do estado), a permissão no `AndroidManifest.xml` (APK novo), a escolha à mão para quem negar e o nome da aba nos 79 idiomas. Dificuldade média, uma rodada.

**Pequeno:** a frase do primeiro toque usa o artigo certo só em português, inglês e espanhol (`src/usuarios/fraseToque.ts`); nos outros idiomas fica a frase antiga, com dois-pontos.

**Pequeno, pode entrar num ciclo**
- Abrir o mundo: 34 ms no toque em "Jogar" na rodada 585 (eram 50 a 60 na 533; 4x mais lento): montar as formas (uns 30 ms) e o navegador calcular o estilo delas (uns 17). O que vinha depois, com a placa de vídeo, já está dividido.
- Preparo dos mapas nos menus: a conta de cada mapa ainda segura a tela por uns 33 ms de uma vez (4x mais lento, rodada 579; a do mundo voltara a 75). O resto são pedaços de uns 30 ms, o tamanho escolhido na rodada 526.
- Buscar: abrir logo depois do app ainda segura a tela por uns 50 ms de processador (4x mais lento; eram 72 até a rodada 582): 23 do React e uns 20 do navegador arrumando a tela.
- Listas de países (Estados, Modo domínio): um quadro de 33 ms ao trocar de aba (4x mais lento, rodada 541; eram até 78 com o mapa).
- Modo estudo: abrir uma região ainda para de 26 a 48 ms (4x mais lento, rodada 506; eram 50 a 75). Na América Central, o que sobra vem nos quadros em que os cartões entram; a causa não foi medida.
- Mais quizzes: os 83 abertos na rodada 523 (4x mais lento) param no máximo 64 ms; os piores são os trópicos, o Equador e a OPEP (51 a 64). Na rodada 586, com um robô só: Equador, Câncer e Mercosul entre 24 e 36; só o primeiro mapa aberto no app chega a 58 a 66.
- Tablet em pé, Digitar: ponta de Hokkaido, uma ilhota das Filipinas e 42% de uma província da Coreia do Norte sob os botões.
- Contorno dos rios: conferir se algum está incompleto.
- **Próximo:** as 100 coisas mais antigas, da 1ª à 100ª: [mais-antigas.md](mais-antigas.md).
- **Próximo:** placar on-line, desenho em `planos/PLACAR_ONLINE.md` (espera a conta da Cloudflare).
- **Próximo:** caixa de sugestões na Cloudflare: escrever o serviço e religar o ramo local `caixa-de-sugestoes`.
- Limpeza de memória: os contornos de todos os países ficam abertos (uns 350 mil objetos), mesmo no quiz de um país só. Abrir só ao usar, como rios e ilhas. Estudado na 489: no Mundo, todos são usados; nos quizzes de um país, a estimativa é de só uns 20% menos objetos, e `mesmaLista`, `mesmaPeca` e os `WeakMap` comparam a própria `geometry`. Só vale com medida que mostre pausa. Na 586, 37% menos objetos nos contornos não mudaram a pausa: quem segura a tela é a parte do navegador (estilos e elementos, 7 dos 9 ms já no menu), e os contornos são percorridos em segundo plano.


**Depende de sim, fonte ou aparelho**
- "Cordilheira Lesser Khingan" e outros lugares sem tradução na fonte.
- Reproduzir a demora de 2 a 3 segundos do celular do usuário.
- Testar em celular e tablet de verdade.

**Parado**
- Khmer, laosiano, armênio, georgiano e cingalês: falta a letra no jogo.
- Capitais de Madagascar, mais perguntas em Estreitos, bandeiras das províncias da China (item 205).

- Nomes na língua local em khmer, laosiano, armênio, georgiano, cingalês e taana usam a fonte do aparelho, porque o jogo não traz fonte para essas escritas. Precisa baixar os pacotes Noto (pede um sim do usuário).

- Quizzes de estados com algo ainda 20% ou mais escondido ao abrir (rodada 521): só em 320 x 568, Guiné Equatorial (40% de uma província sob os botões), Reino Unido e EUA (20% de um estado sob a régua).

- Malaiala e tâmil com texto grande em tela de 320 px: algumas palavras muito longas ainda quebram no meio nas opções das perguntas, nos cartões do estudo e na tela inicial (rodada 583, `ferramentas/quebras.mjs`).

- [ ] **Regiões com nome em inglês:** no Reino Unido faltam em português "Highlands and Islands" e "East Wales" (a Wikidata não traz) e "Eastern", "North Eastern", "South Western" e "West Wales and the Valleys" (sem item encontrado). Noroeste e nordeste da Inglaterra saíram na rodada 605.

- [ ] **Regiões ainda em inglês no português (rodada 622):** Irlanda, oeste da Tailândia, sudoeste da Macedônia do Norte e Gâmbia; a Wikidata não traz o nome.

## Lagos, cordilheiras e penínsulas com Clicar e Digitar (pedido do usuário, 2026-12-31)
- O pedido: como nos outros quizzes. No Clicar aparece o nome e o jogador toca no mapa; no Digitar, escreve o nome de cada um. Vale para o resto da geografia física no mesmo formato.
- Hoje: só escolha entre 4 (`montar` em `src/extras/Extras.tsx`, sobre `LUGARES`). As formas e os nomes traduzidos já existem; não precisa de dado novo.
- Caminho a avaliar primeiro: entregar essas formas (`lugar`, `id`, `rotulo`) ao mesmo jogo de mapa dos países/estados, em vez de escrever um jogo novo.
- Cuidados: formas pequenas no celular (lagos), formas que se sobrepõem (cordilheiras; hoje `perto` evita isso nas opções) e itens `raro`, que ficam de fora.
- Lagos: feito na rodada 658. O recorde e o histórico já são gravados (conferido no código na rodada 885). Falta conferir o toque em lago pequeno num celular de verdade e levar para o resto (cordilheiras, penínsulas, montanhas, desertos, golfos e ilhas: feito até a rodada 665; faltam mares e rios).
- Rios: feito na rodada 673. Falta testar o toque num celular de verdade e ver a fluidez (os rios não usam a placa de vídeo). Os mares ficam de fora: no mapa pareceriam terra.

- **Nomear no mapa mais difícil? (2026-12-31, aguarda decisão):** as três alternativas erradas são sorteadas no continente inteiro (Islândia aparece para a Moldávia). Sortear entre os países mais próximos deixaria o quiz mais difícil.
