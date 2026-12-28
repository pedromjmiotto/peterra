// Ilhas com nome de um país: node scripts/dados/baixar-ilhas.mjs CA
// Nomes, caixa e código da Wikidata: OpenStreetMap (ODbL), pela Overpass. Nomes nos idiomas do app: Wikidata (CC0).
// Salva em data/fontes/ilhas/ e não baixa de novo o que já está lá. Devagar de propósito: os dois são serviços públicos.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'

const pais = process.argv[2]
const PASTA = 'data/fontes/ilhas'
const AGENTE = { 'User-Agent': 'geo-research/1.0' }
// Só pergunta à Wikidata das ilhas deste tamanho para cima (lado maior, em km).
const MENOR = 5
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
mkdirSync(PASTA, { recursive: true })

const arquivo = `${PASTA}/osm-${pais}.json`
if (!existsSync(arquivo)) {
  const data = `[out:json][timeout:100];area["ISO3166-1"="${pais}"][admin_level=2]->.a;(way["place"="island"]["name"](area.a);relation["place"="island"]["name"](area.a););out tags bb;`
  const r = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', headers: AGENTE, body: new URLSearchParams({ data }) })
  if (!r.ok) throw new Error(`Overpass: ${r.status}`)
  const grau = (n) => Math.round(n * 1e4) / 1e4
  const linhas = (await r.json()).elements.map(({ type, id, bounds: b, tags: t }) => JSON.stringify({
    id: type[0] + id, b: [b.minlon, b.minlat, b.maxlon, b.maxlat].map(grau), nome: t.name, en: t['name:en'], fr: t['name:fr'], pt: t['name:pt'], q: t.wikidata,
  }))
  writeFileSync(arquivo, `[\n${linhas.join(',\n')}\n]\n`)
}
const ilhas = JSON.parse(readFileSync(arquivo, 'utf8'))
export const lado = ([a, b, c, d]) => Math.max((c - a) * 111.2 * Math.cos(((b + d) / 2) * (Math.PI / 180)), (d - b) * 111.2)

const saida = `${PASTA}/wikidata-nomes-${pais}.json`
const nomes = existsSync(saida) ? JSON.parse(readFileSync(saida, 'utf8')) : {}
const faltam = [...new Set(ilhas.filter((i) => /^Q\d+$/.test(i.q) && lado(i.b) >= MENOR).map((i) => i.q))].filter((q) => !nomes[q])
const idiomas = [...readdirSync('src/i18n').filter((f) => /^[a-z]{2,3}\.ts$/.test(f)), ...readdirSync('src/i18n/textos')].map((f) => f.split('.')[0]).concat('mul', 'pt-br')
for (let i = 0; i < faltam.length; i += 50) {
  const ids = faltam.slice(i, i + 50)
  const lote = {}
  for (const parte of [idiomas.slice(0, 45), idiomas.slice(45)]) {
    const url = `https://www.wikidata.org/w/api.php?${new URLSearchParams({ action: 'wbgetentities', format: 'json', props: 'labels', maxlag: '5', languages: parte.join('|'), ids: ids.join('|') })}`
    let r = await fetch(url, { headers: AGENTE })
    if (r.status === 429) {
      await espera(1000 * Math.min(60, Number(r.headers.get('retry-after')) || 30))
      r = await fetch(url, { headers: AGENTE })
    }
    if (!r.ok) throw new Error(`Wikidata: ${r.status}; rode de novo mais tarde, o que veio está salvo`)
    const { entities, error } = await r.json()
    if (!entities) throw new Error(`Wikidata: ${error?.code}`)
    for (const [q, { labels = {} }] of Object.entries(entities)) lote[q] = { ...lote[q], ...Object.fromEntries(Object.entries(labels).map(([l, v]) => [l, v.value])) }
    await espera(2000)
  }
  Object.assign(nomes, lote)
  writeFileSync(saida, `{\n${Object.entries(nomes).map(([q, n]) => `${JSON.stringify(q)}:${JSON.stringify(n)}`).join(',\n')}\n}\n`)
}
console.log(pais, ilhas.length, 'ilhas com contorno;', Object.keys(nomes).length, 'com nomes na Wikidata')
