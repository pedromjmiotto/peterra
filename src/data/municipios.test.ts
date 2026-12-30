import { describe, expect, it } from 'vitest'
import { carregarMunicipios, ufDoEstado } from './municipios'

describe('municípios do Brasil', () => {
  it('cada estado do quiz de cidades liga-se à sua UF', () => {
    expect(ufDoEstado('BRA-576')).toBe('AC')
    expect(ufDoEstado('BRA-599')).toBe('DF')
    expect(ufDoEstado('XXX-1')).toBeUndefined()
  })

  it('o DF tem as 33 regiões administrativas, no lugar do município de Brasília', async () => {
    const itens = await carregarMunicipios('DF')
    expect(itens).toHaveLength(33)
    expect(itens.some((i) => i.id === 'mun:5300108')).toBe(false)
    expect(itens.every((i) => i.geometry.type === 'MultiPolygon')).toBe(true)
  })
})

describe('bairros no lugar do município com várias cidades', () => {
  it('no RJ, o Rio sai como bairros e o contorno do município some', async () => {
    const itens = await carregarMunicipios('RJ')
    expect(itens.some((i) => i.id === 'mun:3304557')).toBe(false)
    expect(itens.filter((i) => i.id.length === 'mun:'.length + 10).length).toBeGreaterThan(100)
  })
})
