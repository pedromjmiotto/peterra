import { describe, expect, it } from 'vitest'
import { montarTextos } from './montar'

const ARQUIVOS = import.meta.glob<string>('./textos/*.txt', { query: '?raw', import: 'default', eager: true })
const ler = (l: string) => ARQUIVOS[`./textos/${l}.txt`].replace(/\r/g, '')
const blocos = (l: string) => ler(l).split(/^@.*\n/m).slice(1).map((b) => b.trimEnd().split('\n'))
const encaixes = (f: string) => [...new Set(f.match(/\{\d/g))].sort().join()
const ingles = blocos('en')

describe('idiomas em linhas', () => {
  it('o inglês em linhas serve de modelo e dá os mesmos textos', () => {
    const t = montarTextos('en', ler('en'))
    expect(t.vistas.idioma).toBe('Country of the language')
    expect([t.partidas(1), t.partidas(3), t.quizEstados({ um: '', varios: 'states', f: false })]).toEqual(['1 game', '3 games', 'States quiz'])
  })
  for (const l of Object.keys(ARQUIVOS).map((a) => a.slice(9, -4)).filter((x) => x !== 'en')) {
    it(l, () => {
      const meus = blocos(l)
      expect(meus.map((b) => b.length), 'linhas por bloco').toEqual(ingles.map((b) => b.length))
      const formas = new Intl.PluralRules(l).resolvedOptions().pluralCategories.length
      meus.forEach((b, i) => b.forEach((f, j) => {
        const aqui = `${l} @${i + 1}:${j + 1} ${ingles[i][j]}`
        expect(encaixes(f), aqui).toBe(encaixes(ingles[i][j]))
        for (const [p] of f.matchAll(/\{\d\|[^}]*\}/g)) expect(p.split('|').length - 1, aqui).toBe(formas)
        if (ingles[i][j].length > 25 && !/GeoNames|\{4\}/.test(f)) expect(f, aqui).not.toBe(ingles[i][j])
      }))
      const t = montarTextos(l, ler(l))
      expect(t.divisoes.split(', ')).toHaveLength(15)
      const [[verde, azul], [vermelho, laranja]] = t.cores
      expect(t.dominioInstrucaoPais.replace(verde, azul)).toContain(azul)
      expect(t.dominioInstrucaoPais).toContain(verde)
      expect(t.ajuda.itens[3].texto).toContain(vermelho)
      expect(t.ajuda.itens[3].texto.replace(vermelho, laranja)).toContain(laranja)
      for (const n of [0, 1, 2, 3, 5, 11, 21, 100]) expect(t.partidas(n)).toContain(String(n))
    })
  }
})
