# Ilhas do mundo

Pedido do usuário em 2026-12-27: quizzes de clicar ilha por ilha, de todas as ilhas com nome, separados por arquipélago e em partes, aos poucos, "mesmo que deixe o aplicativo um pouco mais pesado". Baixar nomes e contornos do OpenStreetMap: autorizado.

## Regras
- Cada ilha com o seu nome. Grupo com um nome só ("Fox Islands") também entra: tocar em qualquer ilha dele conta, e o acerto marca todas (decisão de 2026-12-27).
- No mesmo quiz, nenhum nome se repete. No Canadá há 51 "Big Island": as repetidas vão para partes diferentes.
- Ilha sem nome aparece no mapa como vizinha (verde escuro) e não vira pergunta. Nunca inventar nome.
- Ilha com nome e sem contorno na fonte fica de fora até haver contorno.
- Nome em português só quando a fonte traz (`name:pt` ou Wikidata). Sem ele, o nome local em letras latinas.
- "Ilhas" quer dizer `place=island`. As ilhotas (`place=islet`, 156.657 com nome) ficam para decidir depois.
- Partes de até 25 ilhas. Cada parte é um arquivo próprio, lido só ao abrir o quiz: a abertura do app e os 60 FPS não podem piorar.
- Funciona sem internet, como o resto.

## Números (OpenStreetMap, 2026-12-27)
- Mundo: 100.933 ilhas, 63.676 com nome.
- Canadá: 10.347 com nome; 8.143 com contorno (6.100 nomes diferentes); 2.204 só com um ponto; 342 nomes de grupo; 21 com nome em português.
- Canadá por tamanho (lado maior): 28 com 100 km ou mais, 192 com 20, 490 com 10, 1.097 com 5, 2.703 com 2, 4.266 com 1.
- Só 2.050 estão marcadas como de mar; as outras são de lago ou rio, ou sem essa marca.

## Ordem
1. Canadá, ilhas maiores: Ártico, Costa do Pacífico, Atlântico e golfo de São Lourenço, baía de Hudson. É o teste do jeito de jogar, do tamanho do toque e do peso.
2. Canadá, ilhas menores e de lagos, por província.
3. Outros países, um por vez: Indonésia, Filipinas, Grécia (592 com nome), Japão, Noruega e os demais.

## Depois
- Quiz por número, com as ilhas que os países numeram. Falta achar a fonte aberta de cada país.

## Falta resolver
- Baixar os contornos do OpenStreetMap (autorizado) para as ilhas que o Natural Earth não tem. Com eles entram também os grupos: hoje só 2 dos 434 grupos do Canadá têm contorno.

## Andamento
- [x] Lista do Canadá baixada e medida.
- [x] Rodada 592: 305 ilhas do Canadá em 23 quizzes, por província, clicando ou digitando. Peso: 0,7 MB no pacote, lido só ao abrir um quiz de ilhas.
- [ ] Grupos com um nome só e ilhas menores do Canadá, com o contorno do OpenStreetMap.

## Como está feito
- `scripts/dados/baixar-ilhas.mjs CA` baixa nomes (OpenStreetMap, Wikidata) para `data/fontes/ilhas/`; `build-ilhas-do-mundo.mjs CA` gera `src/data/ilhas/CA.json` e o índice `src/data/ilhasPartes.json`. `src/ilhas/IlhasDoMundo.tsx` é a tela.
- Contorno: pedaços do Natural Earth 10m, casados pela caixa da ilha (60% ou mais em comum).
- Partes: a primeira de cada lugar tem as 25 maiores; as outras juntam ilhas próximas (até 700 km), para o mapa abrir perto. Separar só por tamanho deixava as pequenas invisíveis no celular.
- `ilha: true` no item: a ilhota ganha traço grosso mesmo dentro da caixa do continente.
