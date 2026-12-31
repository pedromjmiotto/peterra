import { describe, expect, it } from 'vitest'
import { paraDigitar } from './Extras'

describe('lagos no Digitar', () => {
  it('tira o repetido e aceita o nome sem "Lago" só quando não há dúvida', () => {
    const l = (id: string, nome: string) => ({ x: { id }, nome })
    const { lugares, curtos } = paraDigitar([l('a', 'Lago Erie'), l('b', 'Lago Erie'), l('c', 'Lago Salgado'), l('d', 'Salgado'), l('e', 'Winnipeg')])
    expect(lugares.map((i) => i.x.id)).toEqual(['a', 'c', 'd', 'e'])
    expect(curtos).toEqual({ erie: 'a' })
    expect(paraDigitar([l('p', 'Península de Iucatã'), l('q', 'Cordilheira Branca')]).curtos).toEqual({ iucata: 'p', branca: 'q' })
  })
})
