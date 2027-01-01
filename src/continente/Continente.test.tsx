// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, describe, expect, it } from 'vitest'
import LUGARES from '../data/lugaresContinente.json'
import { PAISES } from '../data/paises'
import { GRUPOS_CONHECIDOS } from '../data/quizzesMundo'
import { registrarHistorico } from '../game/usuarios'
import { Continente } from './Continente'

afterEach(() => { document.body.innerHTML = ''; localStorage.clear() })
;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
const nada = () => {}

describe('tela do continente', () => {
  it('os grupos só têm países do jogo', () => {
    const ids = new Set(PAISES.map((p) => p.alpha2))
    expect(GRUPOS_CONHECIDOS.map((g) => g.itens.length)).toEqual([27, 3, 3, 13])
    for (const g of GRUPOS_CONHECIDOS) expect(g.itens.filter((i) => !ids.has(i))).toEqual([])
    for (const tipos of Object.values(LUGARES)) for (const l of Object.values(tipos)) expect(l.length).toBeGreaterThanOrEqual(4)
  })
  it('mostra o melhor resultado de cada quiz e a busca filtra', () => {
    registrarHistorico('cont:Europa', 'clicar', 'fronteiras', 1000, 0.5)
    const no = document.body.appendChild(document.createElement('div'))
    act(() => createRoot(no).render(<Continente nome="Europa" icone={null} tituloDe={(id) => id} onQuiz={nada} onPerguntas={nada} onNatureza={nada} onPais={nada} onLiberar={nada} onVoltar={nada} aba="paises" onAba={nada} />))
    const botoes = () => [...no.querySelectorAll('.lista-quizzes button')].map((b) => b.textContent)
    expect(botoes()).toContain('cont:Europa 50% · 45 países')
    const campo = no.querySelector<HTMLInputElement>('input[type=search]')!
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(campo, 'benelux')
      campo.dispatchEvent(new Event('input', { bubbles: true }))
    })
    expect(botoes()).toEqual(['grupo:benelux 0% · 3 países'])
  })
})
