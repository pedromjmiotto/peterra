// @vitest-environment jsdom
import { expect, it } from 'vitest'
import { registrarPartida } from '../game/estatisticas'
import { classeDaParte, marcas } from './Marca'

const classe = (el: ReturnType<ReturnType<typeof marcas>>) => (el as { props: { className: string } } | null)?.props.className
const jogar = (id: string, acertos: number, completo: boolean) => registrarPartida(id, 'clicar', { tempoMs: 1000, acertos, total: 10, completo })

it('verde no jogado, dourado no dominado, e a conta do grupo aparece desde o zero', () => {
  localStorage.clear()
  jogar('sub:Europa Ocidental', 6, false)
  jogar('sub:Europa Oriental', 10, true)
  const marcaDe = marcas()
  expect(classe(marcaDe(['sub:Europa Ocidental']))).toContain('marca-feito')
  expect(classe(marcaDe(['sub:Europa Oriental']))).toContain('marca-dominado')
  expect(marcaDe(['sub:África do Norte'])).toBeNull()
  expect(classe(marcaDe(['sub:África do Norte', 'sub:África Austral']))).toBe('marca-quiz')
  expect([0, 0.4, 1].map(classeDaParte)).toEqual(['', 'parte-jogada', 'parte-dominada'])
})
