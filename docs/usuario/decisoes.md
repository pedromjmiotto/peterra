# Decisões do usuário

Não reabrir sem ele pedir. As exceções sobre dados estão no `CLAUDE.md`.

## Trabalho
- 2026-12-25: seguir os ciclos, mas só depois de terminar tudo o que ele pediu; erros visuais primeiro.
- 2026-12-25: guardar tudo em arquivos separados por assunto; compactar a conversa em vez de abrir outra.
- 2026-12-25: a primeira peça de divulgação ainda não é para fazer.
- Só polir, sem quiz, lista ou pergunta nova (2026-12-23), a não ser o que ele pedir.
- Quer rodadas e respostas mais rápidas, sem perder qualidade (2026-12-25).
- Fazer o máximo de melhorias com qualidade em cada rodada (2026-12-24).
- APK e exe a cada 10 rodadas (160, 170… 380), só na pasta do Desktop. Não mandar mais na conversa (2026-12-27): ele atualiza pelo botão do app.
- 2026-12-27: no **Modo domínio**, os países liberados e os que já têm alguma porcentagem ficam no topo, do maior para o menor; empate pelo alfabeto. Os sem nada continuam embaixo, por continente, sem barra.
- 2026-12-27: em Estados e Modo domínio, **dois países por linha** sempre que a escrita do idioma couber; nome comprido vira sigla (EUA, EAU).
- 1 minuto entre os ciclos; com 99% do limite de 5 horas, voltar 5 minutos depois de ele zerar (2026-12-24).
- 2026-12-26: **toda versão lançada é publicada no site junto**, sem pedir outro sim: APK e exe novos sem o site não mostram a versão nova no celular. Vale para a versão pronta e conferida, inclusive a de cada 10 rodadas. Publicar qualquer outra coisa ainda pede um sim.
- 2026-12-26: "lançar a versão" quer dizer publicar no site, para ele atualizar **pelo próprio aplicativo**, no botão "Nova versão disponível". Ele só tem o celular por perto: APK ou exe só no computador não conta como lançamento. Conferir sempre que o botão aparece.
- 2026-12-26: caixa de sugestões vai para um pequeno serviço na Cloudflare. Ele cria a conta; o resto é com a Claude.
- Não corrigir o commit `5a40f81` com force push por enquanto.
- Não sugerir trocar o nome da pasta do projeto.
- 2026-12-25: autorizou trocar o endereço do site para tirar "seterra", atualizar a página de downloads e tirar os exes antigos de `release/`.

## Mapas
- Nenhum mapa mostra mar além dos polos, ao abrir, afastando ou arrastando (2026-12-24). Reclamou que "sempre volta".
- Todos os países do quiz abrem inteiros na tela. (Até a 0.133.0, os continentes abrem de polo a polo e esse é o zoom mínimo; a abertura muda pela decisão de 2026-12-28, no fim deste arquivo.)
- Vizinhos sempre visíveis, em verde escuro, em todo quiz de mapa.
- Mapa-múndi centrado no Pacífico.
- 2026-12-25: mapa-múndi de cantos retos autorizado.
- 2026-12-25: **todas as linhas de fronteira têm a mesma grossura**, em todo mapa. Ele já pediu várias vezes.
- 2026-12-25: no modo realista, todo país e toda ilha têm relevo; nada de verde liso. Repetido em 2026-12-26: vale também para os mapas de pergunta dos "Mais quizzes".
- Quizzes de mapa abrem do polo Norte à Antártida, e esse é o zoom mínimo (2026-12-15). **Nos continentes, a abertura foi trocada em 2026-12-28**; o mundo inteiro continua assim.
- Mapa que já mostra tudo não anda para os lados: só aproxima. Vale para o domínio e para os quizzes (2026-12-16).
- Quiz dos 50 estados fica pequeno por causa do Alasca; Rússia passando da borda na Europa: aceitos.
- App instalado no celular só em pé.
- 2026-12-26: **Mundo inteiro abre com a África e a Europa no centro**, no lugar do Pacífico.

## Jogo
- Branco: acertou de primeira. Amarelo: de segunda. Vermelho: revelado.
- Fronteiras visíveis valem 50% dos pontos. Dicas foram retiradas.
- Modo Digitar exige o nome completo e exato.
- "Estados", "Modo domínio" e "Mais quizzes" pedem o "Modo complexo". Com ele desligado, aparecem em cinza com cadeado, e o toque explica e deixa ligar (2026-12-25).
- 2026-12-25: "Mapas" e "Mundo" não podem ser duas telas repetidas: a lista de continentes é uma só, e "América do Norte e Central" e "América do Sul e Caribe" ficam dentro de Américas.
- 2026-12-25: bandeiras de estados de mais países (só 4 era pouco).
- Título do Desafio diário centralizado.
- 2026-12-25: no Desafio diário, foguinho com os dias seguidos no lugar da legenda "Dia feito".
- 2026-12-25: ícone de continente é o contorno do próprio continente, no estilo do app; nada de emoji do sistema.
- 2026-12-25: bandeiras de estados mostram a lista por continente e país; nunca um quiz aleatório.
- 2026-12-25: nome do país na língua dele vem desligado; quem quiser liga em Ajustes ("Nome do país também na língua dele").
- 2026-12-25: o ranking do quiz mostra a porcentagem de acerto, que vale mais que o tempo; o tempo só desempata.
- 2026-12-25: **o aplicativo só é lançado (divulgado) quando todas as partes do jogo ficarem a 60 FPS o tempo todo no celular**, inclusive mexendo rápido. Não pode cair disso. 16 a 18 FPS na América do Norte e Central, bem aproximada, não é aceitável.
- 2026-12-26: **quiz com menu de pausa** no lugar do botão de voltar: caixa nas cores e fontes do projeto, com "Voltar ao quiz", "Configurações" e "Sair do quiz" em vermelho. Abre pelo botão do alto e sozinha quando a pessoa sai do app e volta. Nada de aviso do navegador.
- 2026-12-26: **configurações em abas** no alto, como em jogo grande, para não rolar a tela.
- 2026-12-26: **estatísticas** mostram "feitos de total", e o total é sempre o verdadeiro, contado das listas do jogo; com precisão, tempo jogado e lista completa de conquistas.
- 2026-12-26: **começo do quiz** mostra 2 ou 3 nomes e três pontinhos; o toque abre a lista inteira, em letra clara e menor.
- 2026-12-26: **fazer o que o Seterra tem e aqui faltava:** lista de favoritos; placar on-line; e quiz das maiores cidades do mundo, escolhendo no alto 25, 50, 75 ou 100, como nos outros quizzes de cidades.
- 2026-12-26: **tom de cor diferente para cada país**, ligado de fábrica, com chave para desligar em Configurações, aba Mapas.
- 2026-12-26: **melhorar as 100 coisas mais antigas** do projeto, da mais antiga até a 100ª (`docs/pendencias/mais-antigas.md`).
- 2026-12-26: **quando pedir para lançar junto com outros pedidos**, primeiro terminar o que está em andamento, depois fazer tudo o que foi pedido, e só então lançar uma versão única e completa. Nada de várias versões seguidas.
- 2026-12-26: **menu de pausa em todos os quizzes**, também em Perguntas, Desafio diário e Mais quizzes.
- 2026-12-26: a 0.120.0 **espera mais melhorias da lista** das 100 mais antigas antes de ir para o site.
- 2026-12-26: conta da Cloudflare criada pelo usuário. Autorizou baixar o Wrangler (está em `~/ferramentas/wrangler`, fora do projeto).
- 2026-12-26: **progresso guardado por login com o Google**, oferecido na primeira abertura. Sem conta com e-mail e senha. Importar e exportar continuam. Ele cria contas em outros lugares se for preciso.
- 2026-12-26: **a primeira abertura explica o app**, com um tutorial curto.
- 2026-12-26: **conteúdo novo volta, com medida**: a cada 5 rodadas de correção e melhora, uma rodada só de conteúdo novo (a primeira é a 512, depois 518, 524...). Substitui o "só polir" de 2026-12-23.
- 2026-12-26: **visual mais bonito, mais responsivo e ainda mais humanizado** (ele já acha humanizado), com pequenas animações ao tocar nos botões, para dar vontade de usar.
- 2026-12-26: **níveis de habilidade** pelos quizzes feitos e dominados (bronze, prata... platina), cada um com divisões.
- 2026-12-26: **favorito é um coração**, branco com contorno preto, que fica vermelho quando a pessoa guarda o quiz. A estrela é só para quiz dominado.
- 2026-12-26: **sem o botão "Começar"** na tela inicial: o que ele abria já está em Modo treino, Mapas.
- 2026-12-26: **no computador a tela não pode ficar vazia**: ao lado dos menus vai o que já existe em outras telas e também coisas novas. No celular está bom como está.
- 2026-12-26: **no Modo estudo, o nível só sobe acertando no dia da revisão**; acertar várias vezes no mesmo dia não conta.

## Textos
- 2026-12-26: **mais 60 idiomas**, com a lista em ordem alfabética e todos conferidos. Só publicar quando tudo isso acabar; o sim já foi dado para essa versão. Lista e andamento em `docs/planos/IDIOMAS_60.md`.
- 2026-12-26: escolher país é sempre por lista com bandeira, em duas colunas, sem mapa: Bandeiras, Capitais (aba Estados), Mapas > Estados e Modo domínio. No domínio, o país abre a lista dos estados com a bandeira de cada um. A cor no mapa pode sumir.
- Tudo traduzido nos idiomas do app, menos nomes de cidades.
- 2026-12-27: as notas de disputa entre países só aparecem se a pessoa ligar "Disputas entre países" (Ajustes > Mapas), desligado de fábrica. Vale para quizzes, perguntas e fichas.

## Guardado para depois
- Caixa de sugestões (2026-12-25): fazer, juntando a semana inteira num arquivo que chegue ao Claude pelo GitHub ou outro lugar. Não usar o Drive nem o e-mail dele; ele não quer participar: o Claude lê, anota e conta. Em 2026-12-26 ele autorizou o envio trancado pelo ntfy.sh (desenho em `planos/CAIXA_DE_SUGESTOES.md`). O serviço recusa envios de páginas da web; o destino novo espera a escolha dele.

- 2026-12-27: **quizzes de ilhas do mundo**: todas as ilhas com nome, aos poucos, clicando ilha por ilha, cada uma com o seu próprio nome, separadas por arquipélago e em partes. Aceita o app um pouco mais pesado. Baixar nomes e contornos do OpenStreetMap está autorizado. Começa pelo Canadá. Plano em `docs/planos/ILHAS_DO_MUNDO.md`.
- 2026-12-27: nas ilhas do mundo, **grupo com um nome só vale** ("Fox Islands"): tocar em qualquer ilha do grupo conta, e o acerto marca todas. Substitui o "nunca um nome para duas ilhas" do mesmo dia. **Ilhas que os países numeram:** depois, um quiz por número.

- 2026-12-28: **fontes só em Sobre/Créditos**, nunca embaixo dos quizzes.
- 2026-12-28: **jogado e dominado bem visíveis em todo quiz**: verde, jogado ao menos uma vez; dourado com estrela, dominado.
- 2026-12-28: **ilhas do mundo**: primeiro os países com bandeira, depois estados ou territórios com bandeira, e só então a lista de quizzes.
- 2026-12-28: o ícone de globo com linhas é só da aba Mapas; "Mundo inteiro" tem o seu (globo de mesa).

## Respostas de 2026-12-28 (aprovadas, ainda não construídas)
A ordem e os cuidados de cada uma estão em `docs/pendencias/fazer.md`.
- **Malvinas e Geórgia do Sul:** pode criar os quizzes de ilhas. Vale só para elas; as outras ilhas disputadas continuam fora.
- **Botão "Jogar":** pode tirar. Clicar, Digitar e Cronômetro abrem o jogo direto.
- **Estudar em cada quiz:** pode construir.
- **Ilhas sem nome:** ficam só no mapa, em verde escuro, sem pergunta e sem número inventado.
- **Continentes:** devem abrir mais perto dos países do quiz.
- **Ciclos pausados** por ele em 2026-12-28, depois da rodada 640. Só recomeçam quando ele pedir.

## Pedidos de 2026-12-28, depois da rodada 641
- **Primeiro toque (boas-vindas):** com o país da pessoa, escrito como se fala ("Toque na Polônia"). Feito na rodada 642.
- **Depois de 3 erros:** nada de levar o mapa até o lugar; seta piscando em vermelho e branco, na borda, que acompanha o arraste. Feito na rodada 642.
- **"Próximos de mim":** pediu a análise de dificuldade antes; não construir sem um sim.
- **Referência de outro jogo (2026-12-28):** fazer tudo do continente numa tela, busca, porcentagem em cada quiz e os grupos (UE, Benelux, Escandinávia, Caribe). Feito na rodada 643.

## Pedidos de 2026-12-29
- **Recordes:** a lista dos 10 melhores mostra os três modos e as duas dificuldades, com filtro de modo (Todos marcado por padrão) embaixo do título.
- **Sem fronteiras:** sai das configurações. Libera em cada quiz na primeira vez que ele é concluído a 100% no modo com fronteiras; depois aparece um seletor só com ícones no topo da tela de modos.
- **Convite do sem fronteiras (2027-01-01):** quando a pessoa fecha um quiz a 100% pela primeira vez e libera o modo, aparece uma tela sugerindo jogá-lo.
- **Cores:** 100% dourado com brilho; verde fica discreto, para o dourado ser o nível de cima.

## Pedidos de 2026-12-30
- **Modo treino:** some a tela de quatro botões (Mapas, Bandeiras, Capitais, Mais quizzes). Modo treino abre direto a lista de continentes.
- **Dentro de cada continente:** abas no topo Países · Estados · Domínio · Outros. Capitais, Bandeiras e Geografia física ficam em Outros, recolhidos (fechados de início).
- **Mundo inteiro:** também tem as abas, com os continentes na aba Países. Em Outros ficam as capitais e bandeiras por região e de estados e os quizzes extras, que antes estavam no Modo treino.

## 2026-12-31
- Ciclos de melhoria voltam e só param quando ele mandar ou os tokens acabarem. Primeiro melhorar muito design, acessibilidade e quizzes; só depois criar coisa nova, melhorando cada uma antes da próxima (substitui o revezamento de cinco para uma).
- O botão ? tem de ser uma bola.
- Durante os ciclos não se publica nem se pergunta se publica. Quando ele mandar parar, o relatório lista tudo o que mudou, melhorou e foi adicionado, e então publica (vale como o sim para essa publicação).
- 2026-12-31: capitais e bandeiras de estados aparecem dentro de cada continente (só os países dele). Nas Américas, "pode fazer" as bandeiras que faltavam; para isso entraram licenças que pedem crédito (CC BY e CC BY-SA), com os autores na tela Sobre.
- 2027-01-01: África dividida pelas 5 regiões da ONU (saem "do centro ao norte" e "ao sul"); Oceania dividida; ao lado da porcentagem dos quizzes aparece "· N países/estados..."; no filtro, quadradinho com tique no lugar da bolinha. "Depois de terminar todas essas melhorias, pode publicar."
- 2027-01-01: "Mais quizzes" aparece direto na tela do Modo treino. "Pode ficar e publica." Pediu também para apagar os exe antigos.
- 2027-01-01: "Nomear no mapa" usa países vizinhos como alternativas erradas, para ficar mais difícil.
- 2027-01-01: o próximo APK é um app de verdade, com os arquivos dentro dele (não um que só abre o site). Autorizou ler as senhas da assinatura para gerar.
- 2027-01-01: os recordes têm linhas finas separando linhas e colunas, em azul um pouco mais claro que o fundo (no claro, cor que combine).
- 2027-01-01: progresso salvo com conta por e-mail e senha no **Supabase** (API direta, só Project URL e chave publishable). Substitui o login só com Google/Cloudflare de 2026-12-26. Não apagar o que está no aparelho. Nunca pedir a senha dele.
- 2027-01-01: nos Ajustes, o interruptor é a única parte que liga/desliga; tocar no nome abre a explicação da opção. O idioma mostra "(Language)" ao lado quando não é inglês.
- 2027-01-01: nos Ajustes, só uma explicação aberta por vez (a antiga fecha antes), crescendo de cima para baixo, sem repetir o nome do ajuste dentro da caixa.
- 2027-01-01: aprovados o desenho da aba Dados e as sete configurações sugeridas.
- 2027-01-02: sair de um quiz sempre pergunta (sem configuração); explicações dos Ajustes com fotos; busca nos idiomas.
- 2027-01-02: sem a opção Dificuldade/Sem pistas; quiz de cada continente com territórios, à parte do normal.
