import { afterAll, expect, test } from 'vitest'
import { definirIdioma } from '../textos'
import { comItens } from './dominio'

afterAll(() => definirIdioma('pt'))

test('a palavra só vai depois do número nas línguas em que ela concorda', () => {
  definirIdioma('pt')
  expect(comItens(0, 18, 'Países')).toBe('0% · 18 países')
  expect(comItens(0, 1, 'Países')).toBe('0% · Países: 1')
  definirIdioma('pl')
  expect(comItens(0, 55, 'Państwa')).toContain('· Państwa: 55')
})
