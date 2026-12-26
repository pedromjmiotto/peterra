# Rodadas 541 a 560

### Rodada 541 — Listas de países com bandeira no lugar dos mapas, e mais três idiomas

- **Pedido do usuário:** a lista com bandeiras de Bandeiras > Estados também em Capitais, em Mapas > Estados e no Modo domínio, com dois países por linha; no domínio, o país abre a lista dos estados com a bandeira de cada um.
- **O que mudou:** Capitais ganhou a aba Estados (167 países). Estados (193) e Modo domínio (196) trocaram a lista de continentes e o mapa de cada um por uma lista só. No domínio, os travados ficam no fim do continente, com cadeado. Dois por linha no celular, até quatro no computador; um por linha com texto grande ou tela de 320 px.
- **Saiu:** o mapa colorido de escolha e a porcentagem de cada continente. A de cada país continua, quando passa de 0%.
- **Fluidez** (4 vezes mais lento): pior quadro ao abrir a lista, 33 ms (a primeira tentativa tinha 100; o mapa antigo, até 78). Rolar: 17 ms.
- **Montagem do app:** o OneDrive passou a marcar a pasta como "arquivos sob demanda", e o Vite não achava nenhum pacote; `preserveSymlinks` em `vite.config.ts` resolve.
- **Textos:** finlandês, esloveno e estoniano. São 21 de 60, fora da lista até os nomes de países ficarem prontos.
- **Arquivos:** `src/components/ListaPaises.tsx`, `src/dominio/{PaisesDominio,DominioAmerica,paises}`, `src/data/bandeirasEstados.ts`, `src/App.tsx`, `src/extras/Extras.tsx`, `src/index.css`, `vite.config.ts`, `ferramentas/`, docs.
- **Verificação:** todas as etapas do `npm run check`, com testes novos; fotos em 320, 360, 412 e 1366 px, no claro, no escuro, com texto grande e em alemão. Não testado num celular de verdade. Os três textos novos não foram lidos por falante nativo.
- **Commit:** "Listas de países com bandeira em Capitais, Estados e Modo domínio".

### Rodada 542 — Textos em malaio e lituano

- **Escritos:** malaio e lituano. São 23 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em malaio e lituano".

### Rodada 543 — Textos em letão e macedônio

- **Escritos:** letão e macedônio. São 25 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Plural do macedônio:** o navegador do celular não tem essa regra, então usa a do inglês. Em 21, 31, 41... a palavra sai no plural, quando o certo seria o singular.
- **Arquivos:** `src/i18n/textos/`, `src/i18n/montar.ts`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em letão e macedônio".

### Rodada 544 — Textos em albanês e bielorrusso

- **Escritos:** albanês e bielorrusso. São 27 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em albanês e bielorrusso".

### Rodada 545 — Textos em árabe e hindi

- **Escritos:** árabe e hindi. São 29 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos. O árabe também espera a tela virada da direita para a esquerda.
- **Setas do árabe:** já escritas como "←", no sentido da leitura.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em árabe e hindi".

### Rodada 546 — Textos em persa e hebraico

- **Escritos:** persa e hebraico. São 31 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos e a tela virar da direita para a esquerda.
- **Setas:** já escritas como "←", no sentido da leitura, como no árabe.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em persa e hebraico".

### Rodada 547 — Textos em urdu e bengali

- **Escritos:** urdu e bengali. São 33 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos. O urdu também espera a tela virada da direita para a esquerda.
- **Números:** nos dois, os textos usam 0 a 9, como o resto do jogo.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em urdu e bengali".

### Rodada 548 — Textos em islandês e basco

- **Escritos:** islandês e basco. São 35 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Plural do islandês:** usa a regra do inglês, como o macedônio (21, 31... saem no plural).
- **Arquivos:** `src/i18n/textos/`, `src/i18n/montar.ts`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em islandês e basco".

### Rodada 549 — Textos em cazaque e quirguiz

- **Escritos:** cazaque e quirguiz. São 37 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em cazaque e quirguiz".

### Rodada 550 — Textos em luxemburguês; versão 0.125.0

- **Escrito:** luxemburguês. São 38 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Versão 0.125.0:** APK e exe da rodada 550, com as listas de países com bandeira da rodada 541. Não publicada no site.
- **Arquivos:** `src/i18n/textos/`, `package.json`, `android/app/build.gradle`, `README.md`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em luxemburguês; versão 0.125.0".

### Rodada 551 — Textos em tailandês e mongol

- **Escritos:** tailandês e mongol. São 40 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em tailandês e mongol".

### Rodada 552 — Textos em marata e nepalês

- **Escritos:** marata e nepalês. São 42 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em marata e nepalês".

### Rodada 553 — Textos em guzerate e punjabi

- **Escritos:** guzerate e punjabi. São 44 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em guzerate e punjabi".

### Rodada 554 — Textos em javanês e turcomeno

- **Escritos:** javanês e turcomeno. São 46 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo; o turcomeno é o que mais precisa de revisão.
- **Commit:** "Textos em javanês e turcomeno".

### Rodada 555 — Textos em galês e irlandês

- **Escritos:** galês e irlandês. São 48 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos. Onde o número mudaria a palavra, o texto virou "Palavra: número".
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em galês e irlandês".

### Rodada 556 — Textos em maltês e somali

- **Escritos:** maltês e somali. São 50 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo; o somali é, com o turcomeno, o que mais precisa de revisão.
- **Commit:** "Textos em maltês e somali".

### Rodada 557 — Textos em xhosa e zulu

- **Escritos:** xhosa e zulu. São 52 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos. Onde deu, o número vai depois de "Palavra:", para não mudar o começo da palavra.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo; precisam de revisão, como o somali e o turcomeno.
- **Commit:** "Textos em xhosa e zulu".

### Rodada 558 — Textos em canarês e télugo

- **Escritos:** canarês e télugo. São 54 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em canarês e télugo".

### Rodada 559 — Textos em tâmil e malaiala

- **Escritos:** tâmil e malaiala. São 56 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo; são línguas de palavras longas, e os botões estreitos precisam de atenção na conferência das telas.
- **Commit:** "Textos em tâmil e malaiala".

### Rodada 560 — Textos em assamês e oriá; versão 0.125.1

- **Escritos:** assamês e oriá. São 58 de 60, ainda fora da lista até os nomes de países e capitais ficarem prontos. Faltam amárico e birmanês.
- **Versão 0.125.1:** APK e exe da rodada 560. Para quem joga, nada muda em relação à 0.125.0: os idiomas novos ainda não aparecem. Não publicada no site.
- **Arquivos:** `src/i18n/textos/`, `package.json`, `android/app/build.gradle`, `README.md`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em assamês e oriá; versão 0.125.1".
