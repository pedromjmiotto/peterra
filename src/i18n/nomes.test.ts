import { expect, it } from 'vitest'
import MOEDAS from '../data/nomesMoedas.json'
import REGIOES from '../data/nomesRegioes.json'
import { PAISES } from '../data/paises'

type Nomes = { paises: Record<string, string>; datas?: { dias: string[]; meses: string[] }; nomes: Record<string, string> }
const ARQUIVOS = import.meta.glob<Nomes>('./nomes/*.json', { import: 'default', eager: true })
const TEXTOS = import.meta.glob('./textos/*.txt', { query: '?raw' })

it('cada idioma em linhas tem o seu arquivo de nomes', () => {
  expect(Object.keys(ARQUIVOS).map((a) => a.slice(8, -5))).toEqual(Object.keys(TEXTOS).map((a) => a.slice(9, -4)).filter((l) => l !== 'en'))
})

for (const [arquivo, { paises, datas, nomes }] of Object.entries(ARQUIVOS)) {
  it(`${arquivo}: países sem falta nem repetição, regiões, dias e meses`, () => {
    const doJogo = PAISES.map((p) => paises[p.alpha2])
    expect(doJogo.every(Boolean)).toBe(true)
    expect(new Set(doJogo).size).toBe(PAISES.length)
    for (const r of Object.values(REGIOES)) expect(nomes[r.en], r.en).toBeTruthy()
    // O maltês quase não tem moedas no CLDR.
    if (!arquivo.includes('/mt.')) expect(nomes[MOEDAS.JPY.en]).toBeTruthy()
    if (!datas) return
    expect([new Set(datas.dias).size, new Set(datas.meses).size]).toEqual([7, 12])
    for (const t of datas.dias) expect(t).not.toMatch(/\d/)
  })
}
