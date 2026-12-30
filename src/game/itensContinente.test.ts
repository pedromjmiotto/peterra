// @vitest-environment jsdom
import { describe, expect, it, beforeEach } from 'vitest'
import { lerItensAcertados, marcarItemAcertado, progressoModo } from './itensContinente'

describe('acertos de capitais e bandeiras por continente', () => {
  beforeEach(() => localStorage.clear())

  it('guarda cada país uma vez por modo', () => {
    marcarItemAcertado('Europa', 'pais-capital', 'FR')
    marcarItemAcertado('Europa', 'pais-capital', 'FR')
    expect([...lerItensAcertados('Europa', 'pais-capital')]).toEqual(['FR'])
    expect(lerItensAcertados('Europa', 'bandeira-pais').size).toBe(0)
  })

  it('porcentagem do modo conta só os países do modo', () => {
    marcarItemAcertado('Europa', 'bandeira-pais', 'FR')
    expect(progressoModo('Europa', 'bandeira-pais', ['FR', 'DE', 'IT', 'ES'])).toBe(0.25)
  })
})
