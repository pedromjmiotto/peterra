import { expect, it } from 'vitest'
import PARTES from '../data/ilhasPartes.json'
import { idIlhas } from '../game/catalogo'
import { montar, parteDe, type Arquivo } from './IlhasDoMundo'

const ARQUIVOS = import.meta.glob<Arquivo>('../data/ilhas/*.json', { import: 'default', eager: true })

it.each(Object.entries(PARTES))('%s: cada parte tem no máximo 25 ilhas, todas com contorno e sem nome repetido em nenhum idioma', (pais, indice) => {
  const dado = ARQUIVOS[`../data/ilhas/${pais}.json`]
  const vistas = new Set<string>()
  dado.partes.forEach((parte, i) => {
    expect(parte.length).toBe(indice[i].total)
    expect(parte.length).toBeLessThanOrEqual(25)
    const passos = montar(dado, i, pais, [], undefined)
    let passo = passos.next()
    while (!passo.done) passo = passos.next()
    const { features, contexto, aliases } = passo.value
    // Nenhum nome digitado vale para duas ilhas: todas têm como ser respondidas.
    expect(new Set(Object.values(aliases)).size).toBe(features.length)
    for (const f of features) {
      expect(f.geometry.type).toMatch(/Polygon/)
      expect(vistas.has(f.id)).toBe(false)
      vistas.add(f.id)
    }
    // O continente e as ilhas de outra parte ficam em volta, sem repetir as do quiz.
    expect(contexto.map((f) => f.id)).toContain(pais)
    expect(contexto.some((f) => features.some((g) => g.id === f.id))).toBe(false)
    const nomes = parte.map((k) => JSON.parse(dado.ilhas[k]) as [string, Record<string, string>])
    for (const l of new Set(nomes.flatMap(([, n]) => Object.keys(n)))) {
      const noIdioma = nomes.map(([base, n]) => (n[l] ?? base).toLowerCase())
      expect(new Set(noIdioma).size, `${idIlhas(indice[i])} ${l}`).toBe(noIdioma.length)
    }
    expect(parteDe(idIlhas(indice[i]))?.i).toBe(i)
  })
  expect(vistas.size).toBe(dado.partes.flat().length)
})
