// @vitest-environment jsdom
import { expect, it } from 'vitest'
import { prepararLetras } from './letras'

it('prepara cada letra uma vez só, numa caixa que ninguém vê nem ouve', async () => {
  for (let i = 0; i < 2; i++) for (const preparar of prepararLetras) await preparar()
  const caixa = document.body.lastElementChild as HTMLElement
  expect(document.body.children).toHaveLength(1)
  expect(caixa.children).toHaveLength(prepararLetras.length)
  expect(caixa.getAttribute('aria-hidden')).toBe('true')
  expect(caixa.style.visibility).toBe('hidden')
})
