import type { Item } from './geo'
import INDICE from './municipiosBR/indice.json'

// Contornos dos municípios do Brasil, um arquivo por estado, carregado só quando o estado é aberto.
// Gerados por scripts/dados/build-municipios-br.mjs (IBGE, Malhas municipais 2024).
const ARQUIVOS = import.meta.glob<{ municipios: { c: string; p: number[][][][] }[] }>('./municipiosBR/*.json', { import: 'default' })

// Sigla da UF de um estado do quiz de cidades ("BRA-576" -> "AC"), ou undefined se não for do Brasil.
export const ufDoEstado = (id: string): string | undefined => (INDICE as Record<string, string>)[id]

export async function carregarMunicipios(uf: string): Promise<Item[]> {
  const carga = ARQUIVOS[`./municipiosBR/${uf}.json`]
  if (!carga) return []
  const { municipios } = await carga()
  return municipios.map((m) => ({ type: 'Feature', id: `mun:${m.c}`, properties: { name: '' }, geometry: { type: 'MultiPolygon', coordinates: m.p } }) as unknown as Item)
}
