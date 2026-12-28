# Ciclos de melhoria

Só começam quando o usuário pede; "para" ou "pausa" quer dizer parar na hora e cancelar o próximo.

**Revezamento (2026-12-26):** cinco rodadas de correção e melhora, uma de conteúdo novo (512, 518, 524... 644, 650). As ilhas do mundo e o que o usuário aprovou vêm antes.

1. Confirme o branch `melhorias-noite` e que não há mudança solta. Leia o fim do diário para não repetir.
2. Escolha: primeiro o que o usuário reclamou, depois defeito, depois o que confunde ou trava, depois aparência.
3. Comprove com foto ou medida. Se o problema não existir, escolha outro.
4. Corrija, meça de novo e confira os mapas vizinhos.
5. Rode o check e olhe a tela.
6. Escreva a entrada no diário e atualize o arquivo do assunto, no mesmo commit.
7. Agende o próximo para 1 minuto depois e termine com a linha do ciclo.

- Commit: `git -c user.name="PeTerra" -c user.email="peterra@users.noreply.github.com"`, com a linha `Co-Authored-By` do modelo. Adicione arquivo por arquivo; `.claude/` fica fora.
- Se não passar e não der para corrigir, desfaça só essa mudança e registre a tentativa.
- Mudança pequena o chefe faz direto. `implementador` só para trabalho longo e repetitivo; `ajudante` para ler muitos arquivos.
- Limite de 5 horas: leia o uso em cada ciclo (um ciclo gasta 2 a 7%). Perto de 99%, agende para 5 minutos depois de zerar.
- Ação bloqueada: não contorne; escolha outra melhoria.
- Quando só sobrar melhoria irrelevante, diga isso.

## Mensagem do fim de cada rodada
Português simples, nesta ordem: o que mudou, o que foi conferido, o que falta, "Lembretes pendentes", as perguntas que esperam resposta (cada uma com as escolhas), a linha `Co-Authored-By` e, por último, "Ciclo N terminado; o N+1, que …, começa entre 1 e 2 minutos."

## Conferência em 45 segundos (Git Bash, na raiz)
```bash
export NODE_OPTIONS=--max-old-space-size=4096; L=capturas/robo; rm -f $L/falhou
p(){ n=$1; shift; "$@" > $L/$n.log 2>&1 && echo "$n ok" || { echo "$n FALHOU"; touch $L/falhou; tail -15 $L/$n.log; }; }
(p lint npm run lint; p mundo npm run validate:world; p cidades npm run validate:cities) & p build npm run build & p test npm run test -- --maxWorkers=4 & wait
```
Salve só se `capturas/robo/falhou` não existir.
