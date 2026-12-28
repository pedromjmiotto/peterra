import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, expect, test, vi } from 'vitest'
import { DisputaNoMapa, NotasDisputa } from './NotasDisputa'

afterEach(() => vi.unstubAllGlobals())
const desenhar = (dataset: Record<string, string>) => {
  vi.stubGlobal('document', { documentElement: { dataset } })
  return renderToStaticMarkup(<><NotasDisputa paises={['VE']} /><DisputaNoMapa alpha2="VE" nome="Venezuela" /></>)
}

test('avisos de disputa só aparecem com o ajuste ligado', () => {
  expect(desenhar({})).toBe('')
  expect(desenhar({ disputas: 'sim' })).toContain('Essequibo')
})
