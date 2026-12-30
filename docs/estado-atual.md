# Estado atual (2026-12-28)

**Pronto (pedido de 2026-12-26):** mais 60 idiomas; ver `docs/planos/IDIOMAS_60.md`.

- **Versão:** 0.136.0 no site desde 2026-12-29 (recordes com filtro de modo; sem fronteiras liberado por quiz). O exe e o APK ainda estão na 0.134.0; o app atualiza pelo botão. O APK novo foi gerado com chave nova (`seterra-novo.jks`, fora do projeto), por isso é preciso desinstalar o antigo. **Endereço novo desde 2026-12-25:** https://pedromjmiotto.github.io/peterra/.
- **Branch de trabalho:** `melhorias-noite`. O `main` é o que está no site.
- **Ciclos: pausados pelo usuário em 2026-12-28.** Última rodada: 643 (pedidos feitos a pedido, fora de ciclo). Só recomeçam quando ele pedir. A próxima seria a 644; conteúdo novo na 644, 650...; APK, exe e site na 650. Nenhuma tarefa ficou pela metade.
- **Direção:** cinco rodadas de melhora e uma de conteúdo novo (512, 518, 524...). Sempre: enquadramento dos mapas, fluidez no celular e visual humano.
- **Pronto:** todos os modos de jogo, 79 idiomas, site instalável, Android e Windows.
- **Falta do lançamento 0.134.0:** o APK. Precisa das variáveis de assinatura (`scripts/release/gerar-apk.sh`), e a busca automática de como carregá-las foi bloqueada; pede o ok do usuário.
- **Próximo:** as ilhas do mundo ([plano](planos/ILHAS_DO_MUNDO.md)).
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
