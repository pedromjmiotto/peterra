import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import type { Item } from '../data/geo'
import { emGraus } from './simplificar'

// Contorno detalhado do que fica em volta de cada país (scripts/dados/build-vizinhos-perto.mjs).
const PERTO = import.meta.glob<Record<string, Item['geometry']> | string>('../data/vizinhosPerto/*.json', { import: 'default' })
// No build, os vizinhos também vêm em TopoJSON, em texto.
export async function lerPerto(alpha2: string): Promise<Record<string, Item['geometry']> | undefined> {
  const perto = await PERTO[`../data/vizinhosPerto/${alpha2}.json`]?.()
  if (typeof perto !== 'string') return perto
  const topo = emGraus(JSON.parse(perto) as Topology)
  return Object.fromEntries(feature(topo, topo.objects.v as GeometryCollection).features.map((f) => [f.id, f.geometry]))
}
