# Para o usuário decidir

1. Caixa de sugestões: destino escolhido em 2026-12-26 (Cloudflare). Falta ele criar a conta.
2. No Digitar, aproximar o mapa só enquanto o teclado estiver aberto? Hoje abre até o polo, e Oriente Médio e Caribe ficam pequenos.
3. O "Mapa realista" estava ligado quando o jogo travou no celular?
4. Traduzir por conta própria regiões que a fonte só traz em inglês ("Mid-West", "Eastern Visayas")?
6. Aceitar nome pela metade no Digitar ("Bósnia", "Trinidad")?
7. "Ano de criação do país" continua, se repete "Ano de independência"?
8. "Nova York" e "Louisiana" no lugar de "Nova Iorque" e "Luisiana"?
9. Apagar as bandeiras sem uso dos 6 territórios dos EUA?
10. Nauru e Palestina com capital?
11. Vietnã com as 63 províncias antigas ou as atuais? As atuais pedem fonte nova.
12. Venezuela, suspensa do Mercosul, conta como membro? Hoje conta.
13. A pasta `.claude/agents/` entra no git?
14. Renomear `src/data/fontes/`? Manter as fontes de idiomas ainda não disponíveis (8,7 MB)?
15. Corrigir o "80o" do commit `5a40f81`? Exige force push no `main`. Por enquanto, não.
18. Na visão "quem controla", a Somalilândia e o norte do Chipre devem aparecer separados? Hoje ficam na Somália e no Chipre em todas as visões (antes eram mar).

- **Antes de divulgar o jogo (2026-12-25):** o endereço do site e o nome interno do Android (`com.seterra.app`) ainda usam o nome antigo do projeto. O usuário autorizou trocar o endereço em 2026-12-25 (renomear o repositório para `peterra`). O progresso fica: o navegador guarda por domínio, que não muda (corrige o que estava escrito aqui). O endereço antigo deixa de receber versões, e o celular precisa de APK novo. O nome interno do Android continua para decidir.
- Quiz das maiores cidades (2026-12-26): posso baixar a lista da ONU "100 maiores cidades em 2025" (`WUP2025-F19-DEGURBA-100_Largest_Cities_in_2025_by_time.xlsx`, population.un.org, 219 KB)? A licença ainda precisa ser lida antes de usar. O GeoNames, que já temos, mistura bairros com cidades e põe Tóquio em 25º; o Natural Earth tem população de uns 15 anos atrás.

- **Zoom ao abrir um continente (rodada 587):** a regra de 2026-12-15 abre todo quiz do polo Norte à Antártida. No celular em pé, a América do Sul fica com menos da metade da largura da tela. Opção: abrir já perto dos países do quiz, e afastar continuaria indo até os polos. Esperando o usuário.

- **Ilhas sem nome (perguntado em 2026-12-27, esperando a escolha):** no mundo, 37.257 `place=island` sem nome; no Canadá, 4.572 com contorno, 309 de 1 km ou mais e 64 de 3 km ou mais. Sugestão: ficam no mapa em verde escuro, sem pergunta, e um quiz "Que ilha é essa?" por localização fica como ideia. Alternativas: numerar por conta própria (número que só existe no jogo, sempre escrito como tal) ou deixar como está. Nunca inventar nome.

- **Ilhas do Danúbio disputadas (rodada 595):** Šarengrad e Vukovar, entre Croácia e Sérvia, ficaram fora do quiz de ilhas. Entrar só com decisão do usuário.

- **Ilha Brasileira (rodada 596):** disputada entre Brasil e Uruguai; ficou fora do quiz de ilhas, como as duas do Danúbio.

- **Botão "Jogar" (rodada 597):** o usuário perguntou se vale tirar e deixar Digitar, Clicar e Cronômetro abrindo o jogo direto. Recomendado: sim. Falta a resposta dele.
- **Estudar em cada quiz (rodada 597):** [análise](../planos/ESTUDO_EM_CADA_QUIZ.md) pronta; falta o sim dele para construir.

- **Ilhas disputadas (rodada 599):** Taiwan e as ilhas dele não entraram na lista da China; as Ilhas Esparsas não entraram na da França. Mayotte, reclamada por Comores, conta como França, como no resto do mapa. Mudar só com decisão do usuário.
- **Curilas do sul (rodada 611):** Iturup, Kunashir, Shikotan e Habomai, da Rússia e reclamadas pelo Japão, ficaram fora do quiz de ilhas, como as outras disputadas. Mudar só com decisão do usuário. Tuzla e a Crimeia, da Ucrânia e ocupadas pela Rússia, também não entram na lista da Rússia (rodada 612).
- **Malvinas e Geórgia do Sul (rodada 632):** dariam cerca de 15 e 11 ilhas com o que já está guardado, mas são do Reino Unido e reclamadas pela Argentina. Ficaram fora, como as outras disputadas. Entrar só com decisão do usuário.
