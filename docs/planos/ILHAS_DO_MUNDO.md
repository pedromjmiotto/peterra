# Ilhas do mundo

Pedido do usuário em 2026-12-27: quizzes de clicar ilha por ilha, de todas as ilhas com nome, separados por arquipélago e em partes, aos poucos, "mesmo que deixe o aplicativo um pouco mais pesado". Baixar nomes e contornos do OpenStreetMap: autorizado.

## Regras
- Cada ilha tem o seu próprio nome. Nome de grupo ("Fox Islands", "Îles Bruyères") fica de fora: não vale um nome para duas ilhas.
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

## Falta resolver
- Toque em ilha pequena: zoom ou círculo em volta.
- Contorno grande demais: simplificar sem juntar ilhas.
- Quanto cada parte pesa, antes de seguir para o segundo país.

## Andamento
- [x] Lista do Canadá baixada e medida.
- [ ] Primeira parte jogável: Canadá, Ártico.
