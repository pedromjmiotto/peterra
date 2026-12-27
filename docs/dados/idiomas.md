# Idiomas

- 79: os 19 de antes (pt é a referência; um arquivo `.ts` cada) e 60 em `src/i18n/textos/*.txt`, uma linha por frase. Lista em `src/i18n/idiomas.ts`; ordem alfabética pelo nome na própria língua.
- Interface: um arquivo por idioma em `src/i18n/`. Texto novo entra em `pt.ts`, nos outros 18, em `textos/en.txt`, nos 60 `.txt` e em `montar.ts`.
- Na tela, use `TEXTOS`; para dado traduzido, `textoDe`. Nada de texto fixo no componente.
- Nome de país: `nomeDoPais` (`src/data/nomesPaises`). Cidade não se traduz.
- Testes em `src/i18n/` pegam texto esquecido, cópia do inglês e plural errado.
- Depois de mudar um texto, confira se cabe: `ferramentas/placar.mjs` e `resultado.mjs`.
- Cada idioma é um arquivo trazido quando escolhido. Como os 60 foram feitos e quais têm mais nomes em inglês: `docs/planos/IDIOMAS_60.md`.
- A caixa de escolha tem `field-sizing: content`: sem isso, ela mede os 79 nomes e traz as letras de todas as escritas.
