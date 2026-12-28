import { expect, it } from 'vitest'
import CA from '../data/ilhas/CA.json'
import PARTES from '../data/ilhasPartes.json'
import { idIlhas } from '../game/catalogo'
import { montar, parteDe } from './IlhasDoMundo'

it('cada parte tem no máximo 25 ilhas, todas com contorno e sem nome repetido em nenhum idioma', () => {
  const vistas = new Set<string>()
  CA.partes.forEach((parte, i) => {
    expect(parte.length).toBe(PARTES.CA[i].total)
    expect(parte.length).toBeLessThanOrEqual(25)
    const passos = montar(CA, i, 'CA', [])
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
    expect(contexto.map((f) => f.id)).toContain('CA')
    expect(contexto.some((f) => features.some((g) => g.id === f.id))).toBe(false)
    const nomes = parte.map((k) => JSON.parse(CA.ilhas[k]) as [string, Record<string, string>])
    for (const l of new Set(nomes.flatMap(([, n]) => Object.keys(n)))) {
      const noIdioma = nomes.map(([base, n]) => (n[l] ?? base).toLowerCase())
      expect(new Set(noIdioma).size, `${idIlhas(PARTES.CA[i])} ${l}`).toBe(noIdioma.length)
    }
    expect(parteDe(idIlhas(PARTES.CA[i]))?.i).toBe(i)
  })
  expect(vistas.size).toBe(CA.ilhas.length)
})
