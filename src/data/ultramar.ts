// A fonte do mapa desenha Guiana Francesa, Guadalupe, Bonaire e outros dentro da França e dos Países Baixos.
// Nos quizzes com territórios, cada pedaço sai pelo ponto que countries.json dá ao território.
import { geoCentroid, geoDistance } from 'd3-geo'
import type { Position } from 'geojson'
import type { Item } from './geo'
import fontes from './fontes/countries.json'
import { nomeDoPais } from './nomesPaises'
import type { Idioma } from '../i18n/idiomas'

const DONOS: Record<string, string[]> = { FR: ['GF', 'GP', 'MQ', 'RE', 'YT'], NL: ['BQ'] }
const PERTO = (8 * Math.PI) / 180
const prontos = new WeakMap<Item[], Item[]>()

const ponto = (id: string): [number, number] => {
  const [lat, lon] = (fontes as { cca2: string; latlng: number[] }[]).find((c) => c.cca2 === id)!.latlng
  return [lon, lat]
}

export function separarUltramar(paises: Item[], idioma: Idioma): Item[] {
  let prontas = prontos.get(paises)
  if (prontas) return prontas
  prontas = paises.flatMap((p) => {
    const territorios = DONOS[p.id]
    if (!territorios || p.geometry.type !== 'MultiPolygon') return [p]
    const doTerritorio = (c: Position[][]) => {
      const centro = geoCentroid({ type: 'Polygon', coordinates: c })
      return territorios.map((t) => [t, geoDistance(centro, ponto(t))] as const).filter(([, d]) => d < PERTO).sort((a, b) => a[1] - b[1])[0]?.[0]
    }
    const pedacos = new Map<string, Position[][][]>()
    for (const c of p.geometry.coordinates) {
      const dono = doTerritorio(c) ?? p.id
      pedacos.set(dono, [...(pedacos.get(dono) ?? []), c])
    }
    return [...pedacos].map(([id, coordinates]): Item =>
      id === p.id
        ? { ...p, geometry: { type: 'MultiPolygon', coordinates }, leve: undefined, pedaco: undefined }
        : { type: 'Feature', id, geometry: { type: 'MultiPolygon', coordinates }, properties: { name: nomeDoPais(id, new Intl.DisplayNames(['pt-BR'], { type: 'region' }).of(id)!, idioma) } },
    )
  })
  prontos.set(paises, prontas)
  return prontas
}
