import { expect, it } from 'vitest'

// "Архангельcк" com um c latino: na tela parece certo, e quem digita certo erra (rodada 637). Os geradores corrigem com scripts/dados/umaEscrita.mjs.
const TEXTOS = import.meta.glob<string>(['./*.ts', './textos/*.txt', './nomes/*.json', '../data/ilhas/*.json', '!./*.test.ts'], { eager: true, query: '?raw', import: 'default' })
const MISTURA = /[\p{L}\p{M}]*(?:\p{Script=Latin}[\p{Script=Cyrillic}\p{Script=Greek}\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Telugu}\p{Script=Tamil}\p{Script=Thai}]|[\p{Script=Cyrillic}\p{Script=Greek}\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Telugu}\p{Script=Tamil}\p{Script=Thai}]\p{Script=Latin})[\p{L}\p{M}]*/gu

it('nenhuma palavra mistura duas escritas', () => {
  expect(Object.keys(TEXTOS).length).toBeGreaterThan(200)
  const achadas = Object.entries(TEXTOS).flatMap(([arquivo, t]) => (t.replace(/\\+[nrt]|Enter/g, ' ').match(MISTURA) ?? []).map((p) => `${arquivo}: ${p}`))
  expect(achadas).toEqual([])
})
