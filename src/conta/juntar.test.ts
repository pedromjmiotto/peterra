import { describe, expect, it } from 'vitest'
import { juntar } from './juntar'

describe('juntar progresso', () => {
  it('não perde nada do aparelho e traz o que só a nuvem tem', () => {
    const local = { 'seterra:favoritos': '["a"]', 'seterra:recorde:x': '10', 'seterra:estatisticas': '{"jogos":2}', 'seterra:ultimoPais:estados': 'BR' }
    const nuvem = { 'seterra:favoritos': '["a","b"]', 'seterra:recorde:x': '99', 'seterra:estatisticas': '{"jogos":5,"acertos":1}', 'seterra:diario': '{"d":1}', 'seterra:ultimoPais:estados': 'US' }
    const j = juntar(local, nuvem)
    expect(JSON.parse(j['seterra:favoritos'])).toEqual(['a', 'b'])
    expect(j['seterra:recorde:x']).toBe('10')
    expect(JSON.parse(j['seterra:estatisticas'])).toEqual({ jogos: 5, acertos: 1 })
    expect(j['seterra:diario']).toBe('{"d":1}')
    expect(j['seterra:ultimoPais:estados']).toBe('BR')
  })
})
