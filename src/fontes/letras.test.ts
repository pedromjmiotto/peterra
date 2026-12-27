// @vitest-environment jsdom
import { expect, it } from 'vitest'
import { letrasDoIdioma, prepararLetras } from './letras'

it('prepara cada letra uma vez só, numa caixa que ninguém vê nem ouve', async () => {
  for (let i = 0; i < 2; i++) for (const preparar of prepararLetras) await preparar()
  const caixa = document.body.lastElementChild as HTMLElement
  expect(document.body.children).toHaveLength(1)
  expect(caixa.children).toHaveLength(prepararLetras.length)
  expect(caixa.getAttribute('aria-hidden')).toBe('true')
  expect(caixa.style.visibility).toBe('hidden')
})

it('prepara também as letras próprias do idioma, uma vez só', async () => {
  const etapas = letrasDoIdioma()
  for (const preparar of etapas) await preparar()
  expect(document.body.lastElementChild!.lastElementChild!.textContent).toMatch(/[ãç]/)
  expect(letrasDoIdioma()).toHaveLength(0)
})
