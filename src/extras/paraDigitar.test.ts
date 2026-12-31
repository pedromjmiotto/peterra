import { describe, expect, it } from 'vitest'
import { iniciarDigitar, tentar } from '../game/typeMode'
import LUGARES_CONTINENTE from '../data/lugaresContinente.json'
import { textoDeItem } from '../textos'
import { lugaresDo, paraDigitar, emFita } from './Extras'

describe('lagos no Digitar', () => {
  it('tira o repetido e aceita o nome sem "Lago" só quando não há dúvida', () => {
    const l = (id: string, nome: string) => ({ x: { id }, nome })
    const { lugares, curtos } = paraDigitar([l('a', 'Lago Erie'), l('b', 'Lago Erie'), l('c', 'Lago Salgado'), l('d', 'Salgado'), l('e', 'Winnipeg')])
    expect(lugares.map((i) => i.x.id)).toEqual(['a', 'c', 'd', 'e'])
    expect(curtos).toEqual({ erie: 'a' })
    expect(paraDigitar([l('p', 'Península de Iucatã'), l('q', 'Cordilheira Branca')]).curtos).toEqual({ iucata: 'p', branca: 'q' })
  })
})

describe('lugares no Digitar', () => {
  // Um nome ambíguo faz o jogo lançar erro ao abrir.
  it.each(['lagos', 'cordilheiras', 'penisulas', 'montanhas', 'desertos', 'golfos', 'ilhasCaribe', 'ilhasPacifico', 'ilhasIndonesia', 'ilhasGregas'])('%s abre e aceita cada nome, no mundo e em cada continente', (tipo) => {
    const daqui = Object.entries(LUGARES_CONTINENTE).filter(([, t]) => tipo in t).map(([c]) => c)
    for (const continente of [undefined, ...daqui]) {
      const { lugares, curtos } = paraDigitar(lugaresDo(tipo, continente).map((x) => ({ x, nome: textoDeItem(x) })))
      const estado = iniciarDigitar(lugares.map((l) => ({ id: l.x.id, nome: l.nome })), curtos)
      for (const l of lugares) expect(tentar(estado, l.nome).id).toBe(l.x.id)
    }
  })
})

it('emFita vira cada linha num anel fechado com os mesmos pontos', () => {
  expect(emFita({ type: 'LineString', coordinates: [[0, 0], [1, 1], [2, 0]] })).toEqual({ type: 'MultiPolygon', coordinates: [[[[0, 0], [1, 1], [2, 0], [1, 1], [0, 0]]]] })
})
