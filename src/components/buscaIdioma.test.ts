import { expect, it } from 'vitest'
import { buscarIdiomas } from './buscaIdioma'

it('acha sem acento, com letra errada e pelo nome em outra língua', () => {
  expect(buscarIdiomas('portugues', 'pt')[0]).toBe('pt')
  expect(buscarIdiomas('portugeis', 'pt')).toContain('pt')
  expect(buscarIdiomas('japones', 'pt')[0]).toBe('ja')
  expect(buscarIdiomas('germn', 'pt')).toContain('de')
  expect(buscarIdiomas('espanol', 'pt')[0]).toBe('es')
  expect(buscarIdiomas('qqqqqq', 'pt')).toEqual([])
})
