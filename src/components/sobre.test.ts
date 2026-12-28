import { expect, it } from 'vitest'
import { ANO_CIDADES } from '../data/cidadesEua'
import { ANO_CIDADES_EUA } from './Sobre'

it('o ano dos créditos é o das cidades dos EUA', () => {
  expect(ANO_CIDADES_EUA).toBe(ANO_CIDADES)
})
