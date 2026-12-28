# Ainda por fazer

**Aprovado pelo usuário em 2026-12-28: fazer primeiro, uma parte por vez**
1. **Tirar o botão "Jogar".** Clicar, Digitar e Cronômetro abrem o jogo direto. Hoje os quizzes do mundo, dos continentes e das regiões ainda param numa tela com "Jogar"; os de ilhas e de estados já abrem direto. Ver o que essa tela oferece antes de tirá-la, para nenhuma opção ficar sem lugar. Os robôs de `ferramentas/` que terminam em `"Clicar","Jogar"`, os exemplos em `docs/testes/robos.md` e `docs/telas/clicar.md` mudam junto.
2. **Continentes abrem mais perto** dos países do quiz. Afastar continua indo só até os polos, e nenhum mar além deles aparece (`ferramentas/mar-falso.mjs`). Todos os países do quiz inteiros na tela e fora dos botões, em 320x568, 390x800, 768x1024 e 1280x800. O mundo inteiro não muda. Atualizar `docs/mapas/regras.md`.
3. **Ilhas Malvinas e Geórgia do Sul.** O que já está guardado dá cerca de 15 e 11 ilhas. Passo a passo em `docs/planos/ILHAS_DO_MUNDO.md`. Ver como o jogo mostra outros lugares disputados (nota só com "Disputas entre países" ligado).
4. **Estudar dentro de cada quiz.** Plano e ordem em `docs/planos/ESTUDO_EM_CADA_QUIZ.md`. É o maior dos quatro.

Ilhas sem nome: nada a construir; já aparecem em verde escuro, sem pergunta.
Textos novos vão nos 79 idiomas. Ele quer uma versão só no fim, publicada no site ("lançar só depois de tudo").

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
