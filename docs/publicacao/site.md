# Publicar o site

**Versão lançada, pronta e conferida:** publicada na mesma rodada, sem outro sim (regra do usuário de 2026-12-26, em `docs/usuario/decisoes.md`). **Qualquer outro envio ao `main`** precisa de um sim na conversa, a cada vez.

1. `npm run check` passando e tudo salvo no `melhorias-noite`.
2. Versão nova: `npm run versao -- X.Y.Z` (atualiza `package.json`, `README` e Android). Correção sobe o último número, novidade o do meio, grande atualização o primeiro.
3. `git push origin melhorias-noite:main`. Nunca com force.
   Antes de enviar: procure senhas e e-mails no que vai (`git diff origin/main..HEAD`) e confira o botão de atualizar com `node ferramentas/botao-atualizar.mjs <pasta da versão antiga> dist`. A 0.133.0 está guardada em `capturas/robo/est17`.
4. O GitHub confere e publica em uns 2 a 5 minutos (`gh run list`).
5. Confira que o site entrega a versão nova: o número está dentro do arquivo `assets/index-*.js`. Para testar sem internet com `robo.mjs`, desligue antes o `Network.setBypassServiceWorker`: com ele, o modo offline parece quebrado.
6. Atualize `docs/estado-atual.md`.

Diga ao usuário: abrir o app com internet, esperar um pouco, fechar e abrir. Não precisa de APK novo.
A página de downloads do GitHub está na 0.112.3 (2026-12-25). Atualizar pede um sim: `gh release create vX.Y.Z <apk> <exe> --target <commit que está no main>`; o `gh` fica em `~/ferramentas/gh/bin`.
APK 0.112.2 ou mais velho abre o endereço antigo, que saiu do ar: não recebe versão nova pelo botão. Precisa instalar uma vez um APK 0.112.3 ou mais novo.

Depois de no ar: todos os endereços do `sw.js` devem responder 200, e `LIMITE=170 timeout 180 node capturas/robo/temp/vivo.mjs` joga no site sem internet. Rode o `vivo` sozinho: junto de outra conferência, o jogo não termina de baixar a tempo (rodada 640).
