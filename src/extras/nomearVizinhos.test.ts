import { describe, expect, it } from 'vitest'
import FICHAS from '../data/fichasPaises.json'
import { PAISES } from '../data/paises'
import { montar } from './Extras'

describe('Nomear no mapa', () => {
  it('as erradas de um país com três ou mais vizinhos são vizinhos dele', () => {
    const formas = new Map(PAISES.map((p) => [p.alpha2, {} as never]))
    const vizinhos = (a: string) => (FICHAS as unknown as Record<string, { vizinhos?: string[] }>)[a]?.vizinhos ?? []
    let conferidas = 0
    for (let rodada = 0; rodada < 20; rodada++)
      for (const p of montar('nomear', formas)) {
        expect(new Set(p.opcoes.map((o) => o.id)).size).toBe(4)
        if (vizinhos(p.certo).length < 3) continue
        conferidas++
        for (const o of p.opcoes) if (o.id !== p.certo) expect(vizinhos(p.certo)).toContain(o.id)
      }
    expect(conferidas).toBeGreaterThan(20)
  })
})
