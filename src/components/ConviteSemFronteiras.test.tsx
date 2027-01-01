// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test, vi } from 'vitest'
import { ConviteSemFronteiras } from './ConviteSemFronteiras'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

test('o convite aparece um instante depois e leva a jogar ou voltar', async () => {
  vi.useFakeTimers()
  const jogar = vi.fn()
  const fechar = vi.fn()
  const raiz = document.createElement('div')
  const app = createRoot(raiz)
  await act(async () => app.render(<ConviteSemFronteiras onJogar={jogar} onFechar={fechar} />))
  expect(raiz.querySelector('dialog')).toBeNull()
  await act(async () => { vi.advanceTimersByTime(1000) })
  for (const b of raiz.querySelectorAll('button')) await act(async () => b.click())
  expect([jogar.mock.calls.length, fechar.mock.calls.length]).toEqual([1, 1])
  await act(async () => app.unmount())
  vi.useRealTimers()
})
