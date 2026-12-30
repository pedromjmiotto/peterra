// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { describe, expect, it, vi } from 'vitest'
import { Ajuda } from './Ajuda'
import { GUIA } from './guia'
import { TEXTOS } from '../textos'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })

describe('Ajuda', () => {
  it('mostra todas as seções numeradas e chama voltar ao clicar na seta', () => {
    const voltar = vi.fn()
    const div = document.createElement('div')
    document.body.appendChild(div)
    const root = createRoot(div)
    act(() => root.render(<Ajuda onVoltar={voltar} />))
    for (const secao of GUIA) expect(div.textContent).toContain(secao.titulo)
    expect(div.querySelectorAll('.ajuda-secao')).toHaveLength(GUIA.length)
    act(() => (div.querySelector(`[aria-label="${TEXTOS.voltar}"]`) as HTMLButtonElement).click())
    expect(voltar).toHaveBeenCalledOnce()
    act(() => root.unmount())
  })
})
