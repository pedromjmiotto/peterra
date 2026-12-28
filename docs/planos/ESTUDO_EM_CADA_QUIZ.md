# Estudar dentro de cada quiz

Ideia do usuário em 2026-12-28: tirar "Modo estudo" da tela principal e pôr um botão "Estudar" em cada quiz. Abre o mesmo mapa, sem pergunta: a pessoa toca e vê o nome do que tocou. O resto do estudo aparece mais abaixo. Ele pediu a análise e, em 2026-12-28, **autorizou a construção**, que ainda não começou.

## Como é hoje
- O estudo só conhece países: 5 continentes, 22 regiões, com mapa, cartões, ficha, dicas, curiosidades e desafio. Quem vai jogar os estados do Brasil ou as ilhas do Canadá não tem onde aprender antes.
- São quatro toques até o primeiro mapa (Modo estudo, continente, região, país), longe do quiz que a pessoa quer vencer.
- A Revisão do dia mistura países, capitais e cidades, e não é de um quiz só.

## Proposta
1. **Botão "Estudar"** na tela de cada quiz de mapa, junto de Clicar e Digitar.
2. **O mesmo mapa do quiz**, com o mesmo enquadramento, sem pergunta, erros nem relógio. Tocar pinta o lugar e mostra o nome no cartão de baixo; em país, o cartão abre também bandeira, capital e a ficha que já existe.
3. **"Mostrar todos os nomes"**: chave no mapa, desligada ao abrir.
4. **Mais abaixo**, só quando o quiz tem isso: cartões, dicas, curiosidades e desafio rápido da região. Quiz sem esse conteúdo (estados, ilhas, cidades) mostra a lista dos nomes; tocar num nome leva o mapa até ele.
5. **Revisão do dia** precisa de um lugar próprio quando o botão sair do início: junto do Desafio diário, aparecendo só com algo a revisar.
6. **Tirar "Modo estudo" do início só depois** de o botão existir em todos os quizzes de mapa, para nada ficar sem caminho.

## Ordem
Construído na rodada 641. Onde ficou diferente da proposta: cartões, dicas, curiosidades e desafio abrem por um botão "Modo estudo" (lista das regiões do continente), e não mais abaixo do mapa.
- [x] Mapa de estudo nos quizzes de países, continentes e regiões.
- [x] Estados, cidades e ilhas.
- [x] Partes de baixo (cartões, dicas, curiosidades, desafio).
- [x] Revisão do dia no lugar novo e saída do botão do início.

## Cuidados
- Reaproveitar o mapa do quiz de clicar, sem um segundo mapa: enquadramento, lupa e 60 FPS já estão resolvidos nele.
- Estudar não conta como partida: não acende o verde nem o dourado.
- Textos novos nos 79 idiomas.
