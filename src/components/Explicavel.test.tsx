// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, it, vi } from 'vitest'
import { DURACAO, Explicavel } from './Explicavel'

it('abre uma por vez: a antiga fecha antes de a nova abrir', async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.useFakeTimers()
  const tela = document.createElement('div')
  await act(async () => createRoot(tela).render(<><Explicavel id="som" rotulo="a">x</Explicavel><Explicavel id="vibracao" rotulo="b">y</Explicavel></>))
  const [a, b] = tela.querySelectorAll('button')
  const abertas = () => [...tela.querySelectorAll('button')].map((x) => x.getAttribute('aria-expanded'))
  await act(async () => a.click())
  expect(abertas()).toEqual(['true', 'false'])
  await act(async () => b.click())
  expect(abertas()).toEqual(['false', 'false'])
  await act(async () => { vi.advanceTimersByTime(DURACAO) })
  expect(abertas()).toEqual(['false', 'true'])
  await act(async () => b.click())
  expect(abertas()).toEqual(['false', 'false'])
  vi.useRealTimers()
})
