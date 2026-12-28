import { describe, expect, it } from 'vitest'
import { rumo } from './setaRumo'

const livre = { x: 0, y: 100, w: 400, h: 600 }

describe('seta para o país fora da tela', () => {
  it('país visível não tem seta', () => {
    expect(rumo([[100, 200], [150, 250]], [125, 225], livre)).toBeNull()
  })
  it('acima e à direita: canto superior direito, apontando na diagonal', () => {
    const s = rumo([[600, -200], [700, -100]], [650, -150], livre)!
    expect([s.x, s.y]).toEqual([368, 132])
    expect(s.graus).toBeCloseTo(-45, 0)
  })
  it('só à esquerda: borda esquerda, na altura do país', () => {
    expect(rumo([[-300, 380], [-200, 420]], [-250, 400], livre)).toEqual({ x: 32, y: 400, graus: 180 })
  })
})
