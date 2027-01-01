# Estado atual (2026-12-31)

**Pronto (pedido de 2026-12-26):** mais 60 idiomas; ver `docs/planos/IDIOMAS_60.md`.

- **Versão:** 0.146.7 (rodadas 851, 853 e 857: dias do calendário e ajustes que não cabiam em alguns idiomas, título do Estudar para o leitor de tela; publicada em 2026-12-31 a pedido do usuário). Depois dela, sem publicar: rodada 863, capitais e bandeiras de estados também na aba Outros de cada continente; rodada 865, bandeiras de estados de 16 países das Américas, com créditos em Sobre (próxima versão: MINOR). Antes, na 0.146.6 (rodadas 844 e 848: botões de zoom com 44 pontos e, no Estudar do celular, no alto do mapa; ainda não publicada, o site está na 0.146.4). Antes, na 0.146.5 (rodadas 837 a 839: língua de cada nome na lista de idiomas, Importar progresso pelo teclado, escala do Estudar; ainda não publicada, o site está na 0.146.4). Antes, na 0.146.4 (rodadas 821 a 827: foco visível pelo teclado no mapa, países e rios; erros anunciados no modo Clicar; publicada em 2026-12-31, levando tudo desde a 0.140.0). Antes, na 0.146.3 (rodadas 811 a 819: letra para dislexia e alto contraste corrigidos; ainda não publicada). Antes, na 0.146.2 (rodadas 801 a 809: botões e abas que não cabiam com letra grande, respiro nas bandeiras, ajuda legível). Antes, na 0.146.1 (rodadas 793 a 799: rios sem travar e com toque no traço; rios curtos e lagos pequenos visíveis; lagos sem ampliação exagerada; ainda não publicada; o exe está na pasta do Desktop, sem APK). Antes, 0.146.0 (rodadas 711 a 720: resultado falado no Estudar; ainda não publicada). Antes, 0.145.0 (rodadas 701 a 710: avisos para leitor de tela; ainda não publicada). Antes, 0.144.0 (rodadas 671 a 680, também não publicada). Antes, 0.143.0 (rodadas 661 a 670, também não publicada). Antes, 0.142.0 (rodadas 651 a 660, também não publicada). Antes, 0.141.0 (rodadas 644 a 650, também não publicada). Antes, 0.140.0 (Modo treino abre direto nos continentes; dentro de cada continente, abas Países · Estados · Domínio · Outros, com capitais, bandeiras e geografia física recolhidos em Outros; Mundo inteiro com as mesmas abas; ? no canto superior direito das telas de escolha). Ainda sem visual conferido no aparelho. Versão anterior 0.139.1 (correções da 0.139.0: parte 4 do Caribe países e territórios estava em branco; contagem regressiva sem fronteiras; filtro em dourado e azul com painel que desliza). Versão anterior 0.139.0 no site desde 2026-12-30 (quiz "Caribe: países e territórios", com 10 ilhas extras de tamanho caribenho e territórios com o dono entre parênteses; filtro dos 10 melhores com ícone roxo, Clicar com contagem regressiva e Digitar). Ainda sem visual conferido no aparelho. Versão anterior 0.138.0 (estrelas por continente, guia "Como jogar" ilustrado, capitais e bandeiras com acertos salvos por país, modo complexo sempre ligado, seta para voltar no fim do quiz; faixa branca embaixo da Antártida corrigida; fundo escuro do mapa some no tema escuro; municípios do Brasil nos quizzes de cidades; botões "Jogar: ..." e Estudar com visual próprio; lista de idiomas no estilo do app). O exe e o APK estão na 0.138.0; o app atualiza pelo botão do app.
- **Depois da 0.144.0 (rodada 704):** título e contagem falada nos jogos, para leitor de tela (704); certo ou errado falado nas alternativas (705); o mesmo na Rota e no ordenar (706); na 0.145.0.
- **Desde a 0.143.0:** Clicar e Digitar dos lugares contam nas estatísticas, sempre com contorno, e valem para lagos, cordilheiras, montanhas, penínsulas, desertos, golfos, ilhas e rios (673); mares ficam de fora.
- **Rios (rodada 793):** desenhados pela placa de vídeo; sem quadro perdido na medida com o processador 4x mais lento. Falta celular de verdade.
- **Branch de trabalho:** `melhorias-noite`. O `main` é o que está no site.
- **Ciclos: retomados em 2026-12-31** (rodada 644 em diante), até o usuário mandar parar. Primeiro melhorar muito o que existe (design, acessibilidade, quizzes); só depois conteúdo novo, e melhorar cada novidade antes da próxima.
- **Direção:** cinco rodadas de melhora e uma de conteúdo novo (512, 518, 524...). Sempre: enquadramento dos mapas, fluidez no celular e visual humano.
- **Pronto:** todos os modos de jogo, 79 idiomas, site instalável, Android e Windows.
- **Falta do lançamento 0.134.0:** o APK. Precisa das variáveis de assinatura (`scripts/release/gerar-apk.sh`), e a busca automática de como carregá-las foi bloqueada; pede o ok do usuário.
- **Próximo:** esperar o usuário testar no celular os modos novos da geografia física.
- **Depende do usuário:** [pendencias/decidir.md](pendencias/decidir.md). A conta na Cloudflare já existe (2026-12-26); falta ligar este computador a ela, com o usuário apertando "Allow" na página que `wrangler login` abre. Serve à caixa de sugestões ([plano](planos/CAIXA_DE_SUGESTOES.md)).
- **Sem resposta:** o jogo travou no celular do usuário (2 a 3 segundos) e isso nunca foi reproduzido. Falta saber se "Mapa realista" estava ligado.
- **Nunca testado:** celular ou tablet de verdade. Todas as medidas são de celular simulado.

Atualize este arquivo quando a versão, os ciclos ou a direção mudarem.

- **Login com o Google (pedido em 2026-12-26):** plano em `docs/planos/LOGIN_GOOGLE.md`; falta ligar a Cloudflare e o usuário criar o Client ID.

- **Servidor (rodada 501):** programa do placar, das sugestões e do progresso em `servidor/`, testado e não publicado. Espera o usuário ligar este computador à Cloudflare.

- **Lista das 100 mais antigas:** terminada na rodada 505 (`docs/pendencias/mais-antigas.md`).

- **Níveis de habilidade** (rodada 507): Bronze a Mestre, três divisões cada, em `src/game/nivel.ts`; saem das estatísticas, nada novo é guardado.
- **Visual:** a análise e o que falta estão em `docs/design/humanizar.md`.

- **Painel do computador** (rodada 510): `src/components/PainelLado.tsx`, em tela de 1100 px ou mais, ao lado dos menus. A lista de telas é `COM_PAINEL`, em `src/App.tsx`; o CSS o esconde durante os jogos.
