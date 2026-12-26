# Rodadas 561 a 580

### Rodada 561 — Textos em amárico e birmanês: os 60 estão escritos

- **Escritos:** amárico e birmanês. São 60 de 60. Eles continuam fora da lista do app até os nomes de países, capitais e lugares ficarem prontos, que é a próxima etapa do plano.
- **Arquivos:** `src/i18n/textos/`, docs.
- **Verificação:** todas as etapas do `npm run check`. Textos não vistos nas telas nem lidos por falante nativo.
- **Commit:** "Textos em amárico e birmanês: os 60 idiomas escritos".

### Rodada 562 — Nomes de países, moedas, línguas e meses nos 60 idiomas

- **Nomes:** os 60 idiomas têm agora os nomes de países, regiões, moedas, línguas, dias e meses, num arquivo por idioma, trazido só quando ele é escolhido. Tudo da fonte Unicode CLDR.
- **Números e calendário:** cada idioma novo tem a pontuação certa nos números, com os algarismos comuns, e o calendário comum (o persa e o tailandês usariam outro). O xhosa usa a pontuação do inglês, porque o celular não tem a dele.
- **Digitar:** em hindi, tâmil, tailandês, birmanês e parecidos, as vogais escritas como marca agora contam; antes seriam apagadas. O português e os outros idiomas atuais não mudam.
- **Faltam:** capitais, estados e lugares; umas 15 a 20 línguas em cada idioma (66 em xhosa); as moedas em maltês.
- **Arquivos:** `scripts/dados/build-nomes-novos.mjs`, `scripts/dados/nomes-aceitos.mjs`, `src/i18n/{idiomas,nomes.test}.ts`, `src/i18n/nomes/`, `src/data/{nomesPaises,nomesRegioes,aliases,geo}.ts`, `src/game/normalizar.ts`, `src/diario/semana.ts`, docs.
- **Verificação:** com os 60 ligados só para testar, 825 de 830 testes passaram, e as 5 falhas estão explicadas no plano. Desligados de novo, todas as etapas do `npm run check`. Telas não vistas nos idiomas novos.
- **Commit:** "Nomes de países, moedas, línguas e meses nos 60 idiomas".
