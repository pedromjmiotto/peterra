import { expect, it } from 'vitest'
import { bandeiraDoEstado, COM_BANDEIRAS, trazerBandeiras } from './bandeirasEstados'
import { ESTADOS_EN } from './geo'
import { nomeEstadoAmerica } from './nomesEstadosAmerica'
import { PAISES, paisesDo } from '../dominio/paises'

const ARQUIVOS = import.meta.glob<{ estados: { id: string }[] }>('./estadosAmerica/{BR,IT,CA,DE}.json', { eager: true, import: 'default' })

it('EUA, Brasil, Itália, Canadá e Alemanha têm a bandeira de cada estado', async () => {
  await trazerBandeiras('DE')
  for (const [arquivo, { estados }] of Object.entries(ARQUIVOS)) for (const { id } of estados) expect(bandeiraDoEstado(arquivo.slice(-7, -5), id, nomeEstadoAmerica(id, 'en'), nomeEstadoAmerica(id, 'pt')), id).toBeTruthy()
  const doEua = Object.values(ESTADOS_EN).map((en) => bandeiraDoEstado('US', '', en, en))
  expect(doEua.every(Boolean)).toBe(true)
  expect(new Set(doEua).size).toBe(doEua.length)
})

it('todo país com bandeiras de estados está na lista, e país de uma região só fica só nas cidades', () => {
  for (const a of COM_BANDEIRAS) expect(paisesDo('estados'), a).toContain(a)
  expect(paisesDo('estados')).not.toContain('KI')
  expect(paisesDo('cidades')).toHaveLength(Object.keys(PAISES).length)
})
