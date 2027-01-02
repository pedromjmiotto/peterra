# Rodadas 881 a 900

## Rodada 881 — ordem na busca

- "capitais estados unidos" trazia os Emirados Árabes Unidos em primeiro; agora o lugar escrito por inteiro vem antes. Oito resultados novos abertos pela busca, voltando para ela, sem erros.

## Rodada 882 — Ajuda atualizada

- O guia em português agora diz que Outros tem bandeiras e capitais de estados, onde fica "Mais quizzes", e o que é o número ao lado da porcentagem.

## Rodada 883 — filtro no tema claro (só conferência)

- Quadradinho e tique bem visíveis no tema claro. Nada a corrigir.

## Rodada 884 — digitar na busca (só medição)

- Processador 4x mais lento, até 340 resultados: no máximo uma tarefa longa (78 ms) em "capitais estados"; nas outras buscas, nenhuma acima de 50 ms. Nada mudado no código.

## Rodada 885 — pendências

- A lista dizia que os quizzes de mapa de lagos, cordilheiras e afins não gravavam recorde; o código já grava (estatísticas, e histórico por continente). Nota corrigida. Nada mudado no app.

## Rodada 886 — passeio do robô (só medição)

- 60 toques ao acaso, processador 6x mais lento: dois acima de 150 ms (154 no Desafio diário, 207 na Ajuda). Repetidos 3 vezes: 160, 92, 86 (Ajuda) e 88, 52, 87 (Desafio). Não se repetem; nada mudado.

## Rodada 887 — contagem no Modo domínio

- Em 27 países o Modo domínio mostrava o total de estados, mas só parte tem quiz de cidades (Andorra: 7 em vez de 3; Bahamas: 30 em vez de 11). Agora conta só os que têm quiz.

## Rodada 888 — contagem das capitais de estados

- Em 93 países a lista de capitais mostrava o total de estados, e o quiz pergunta menos (Austrália: 12 em vez de 8; Bahamas: 30 em vez de 18). O número agora vem dos dados (`nCapitais` em partesPaises.json) e bate com a tela do país.

## Rodada 889 — contagem da geografia física

- A lista por continente contava os lugares "raros", que o quiz não pergunta: 20 casos errados (cordilheiras das Américas: 56 em vez de 23; lagos: 60 em vez de 31). O número vem agora de `quantosLugares.json`, gerado por teste a partir do mesmo filtro do quiz.

## Rodada 890 — versão 0.149.1 (não publicada)

- Junta as rodadas 881 a 889. Programa de Windows gerado e copiado para a pasta do Desktop (não foi aberto).

## Rodada 891 — contagens restantes (só leitura do código)

- Listas de países, continentes, modo perguntas e grupos de estados contam o mesmo que o quiz. Nada a corrigir.

## Rodada 892 — contagem em outras línguas

- "55 państwa" e parecidos estavam errados. A palavra só vai depois do número nas línguas em que concorda; nas outras sai "Państwa: 55". Testado (`comItens.test.ts`).

## Convite para o modo sem fronteiras (pedido do usuário, 2027-01-01)

- No primeiro 100% com fronteiras num quiz, abre uma caixa oferecendo jogar sem fronteiras na hora. Aparece uma vez por quiz. Frase nas 79 línguas, escrita pelo modelo (não revisada). Conferido no navegador: abre, "Jogar" recomeça sem fronteiras, não repete.
- Ciclos pausados a pedido do usuário nesta data.

### Versão 0.150.0 (2027-01-01)

- Pedido do usuário: botão "Mais quizzes" direto na tela do Modo treino (o de Mundo inteiro › Outros continua).
- Publicada com a tela do modo sem fronteiras e as correções desde a 0.148.0.

### "Nomear no mapa" com vizinhos (2027-01-01)

- Pedido do usuário: as três erradas são os países mais próximos por fronteira; ilhas usam a sub-região. Teste: src/extras/nomearVizinhos.test.ts. Não publicado.

### Linhas nos recordes (2027-01-01)

- Pedido do usuário (com desenho): os 10 melhores viraram tabela com linhas finas, nos dois temas (Usuarios.tsx e Usuarios.css). Não publicado.

### Versão 0.151.0 (2027-01-01)

- APK passa a ser um app de verdade (android/.../MainActivity.java, WebView sobre os arquivos do build). Salvar e importar progresso, voltar e teclado conferidos em emulador sem internet. Publicada.

### Conta por e-mail no Supabase (2027-01-01)

- src/conta/ (tela, sincronia, junção), supabase/progresso.sql (tabela com RLS), permissão de internet no APK. A conta fica escondida até src/conta/chaves.ts ter a URL e a chave publishable. Testado com respostas simuladas; falta o projeto real. Não publicado.

## 0.152.0 (2027-01-01)
Conta por e-mail (Supabase) ligada: publicada no site e no APK.

## Ajustes (2027-01-01)
Nome do ajuste abre explicação nos 79 idiomas (`src/components/explicacoes.txt`), nomes em destaque, uma opção por linha; interruptor separado; "Idioma (Language)". Ainda não publicado.

## Aba Dados e ajustes novos (2027-01-01)
Aba Dados redesenhada; novos: perguntas por rodada, esconder cronômetro, confirmar saída, tela ligada, grossura das fronteiras, volume, voltar ao padrão. "Baixar estatísticas" saiu (a exportação já leva). Textos em `src/components/textosAjustes.txt`. Não publicado; não testado em celular.

## 0.153.0 (2027-01-01)
Ajustes (explicações, aba Dados, sete opções novas) publicados no site e no APK.

## Busca de idiomas e fotos nas explicações (2027-01-02)
Busca de idioma que perdoa erro e acento; sair de quiz sempre pergunta (opção removida); fotos reais em `src/assets/explica` (refazer com `ferramentas/explicacoes-fotos.mjs`). Lupa e marcador sem foto (não muda nada parado). Não publicado.

## Sem Dificuldade e quizzes com territórios (2027-01-02)
Opção Dificuldade e "Sem pistas" removidas (histórico antigo continua). Novo quiz "Continente + territórios" nos cinco continentes (`src/data/territorios.ts`, `ultramar.ts`: Guiana Francesa etc. saem do contorno da França só nele). Fora, sem contorno na fonte: Cocos, Natal, Tokelau, Svalbard, Bouvet, Ilhas Distantes dos EUA. Não publicado; toque em território minúsculo não testado em celular.
