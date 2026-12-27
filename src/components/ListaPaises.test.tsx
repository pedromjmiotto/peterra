// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, it, vi } from 'vitest'
import { ListaPaises } from './ListaPaises'
import { encolher, maiorPalavra } from './useDuasColunas'

it('no topo vêm os países com progresso, do maior para o menor e, no empate, pelo alfabeto', async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  const feitos: Record<string, number> = { US: 1200, BR: 1200, FR: 795, DE: 795, AR: 100 }
  const livres = ['US', 'BR']
  const div = document.createElement('div')
  const raiz = createRoot(div)
  const [avanco, paises] = [(a: string) => feitos[a] ?? 0, ['AR', 'BO', 'BR', 'DE', 'ES', 'FR', 'US']]
  act(() => raiz.render(<ListaPaises paises={paises} avanco={avanco} travado={(a) => !livres.includes(a)} onEscolher={() => {}} />))
  await vi.waitFor(async () => {
    await act(async () => {})
    expect(div.textContent).toContain('Espanha')
  })
  expect([...div.firstElementChild!.children].map((x) => x.textContent)).toEqual(['Brasil', 'EUA', 'Alemanha', 'França', 'Argentina', 'Américas', 'Bolívia', 'Europa', 'Espanha'])
  act(() => raiz.unmount())
})

it('a maior palavra decide o quanto a letra encolhe', () => {
  const medir = (p: string) => p.length * 10
  expect(maiorPalavra('Papua-Nova Guiné', medir)).toBe(60)
  // Japonês quebra em qualquer letra.
  expect(maiorPalavra('アメリカ合衆国', medir)).toBe(0)
  expect([encolher(100, 80), encolher(60, 80)]).toEqual([0.8, 1])
})
