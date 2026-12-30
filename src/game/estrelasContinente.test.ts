// @vitest-environment jsdom
import { describe, expect, it, beforeEach } from 'vitest'
import { estrelasDoContinente } from './estrelasContinente'
import { marcarItemAcertado } from './itensContinente'

const europa = [
  { alpha2: 'FR', nome: 'França', capitais: ['Paris'], continente: 'Europa', subregiao: 'x' },
  { alpha2: 'DE', nome: 'Alemanha', capitais: ['Berlim'], continente: 'Europa', subregiao: 'x' },
]

describe('três estrelas por continente', () => {
  beforeEach(() => localStorage.clear())

  it('começa sem nenhuma estrela', () => {
    expect(estrelasDoContinente('Europa', ['cont-europa'], europa)).toEqual([false, false, false])
  })

  it('a terceira estrela exige os quatro modos de capitais e bandeiras a 100%', () => {
    for (const modo of ['pais-capital', 'capital-pais', 'bandeira-pais', 'pais-bandeira']) {
      marcarItemAcertado('Europa', modo, 'FR')
      marcarItemAcertado('Europa', modo, 'DE')
    }
    expect(estrelasDoContinente('Europa', ['cont-europa'], europa)[2]).toBe(true)
  })
})
