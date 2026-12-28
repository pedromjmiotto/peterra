// Quiz de ilhas do Caribe, de vários países juntos: node scripts/dados/build-ilhas-do-caribe.mjs → src/data/ilhas/XC.json
// As ilhas que já têm quiz vêm prontas do arquivo do país delas. As dos países pequenos: nome e coordenada da Wikidata (node scripts/dados/pontos-da-wikidata.mjs XC) e contorno do Natural Earth.
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { feature } from 'topojson-client'
import { topology } from 'topojson-server'

const ler = (f) => JSON.parse(readFileSync(f, 'utf8'))
// Só as que têm um tamanho parecido com o das vizinhas neste mapa, bem mais afastado que o do país.
const DE_CADA = {
  CU: ['Cuba', 'Isle of Youth'],
  HT: ['Hispaniola', 'Gonâve Island', 'Tortuga Island'],
  US: ['Puerto Rico', 'Isla de Vieques', 'Isla de Mona', 'Isla de Culebra', 'Saint Croix', 'Saint Thomas', 'Saint John'],
  VG: ['Tortola', 'Anegada', 'Virgin Gorda', 'Jost Van Dyke'],
  FR: ['Martinique', 'Basse-Terre', 'Grande-Terre', 'Marie-Galante', 'Saint Martin', 'Saint Barthelemy'],
  VC: ['Saint Vincent', 'Bequia', 'Union Island', 'Canouan'],
  TT: ['Trinidad', 'Tobago'],
}
// Países cuja terra só aparece por aqui: os mesmos de TERRITORIOS.XC em src/ilhas/IlhasDoMundo.tsx.
// França e Holanda também: as ilhas delas e a Guiana Francesa vêm daqui, e o resto fica na Europa.
const TERRA = ['CU', 'HT', 'DO', 'JM', 'PR', 'KY', 'VI', 'VG', 'AI', 'MF', 'SX', 'BL', 'KN', 'AG', 'MS', 'GP', 'DM', 'MQ', 'LC', 'BB', 'VC', 'GD', 'TT', 'AW', 'CW']

const poligonos = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates)
const caixa = (ps) => ps.flatMap((p) => p[0]).reduce((c, [x, y]) => [Math.min(c[0], x), Math.min(c[1], y), Math.max(c[2], x), Math.max(c[3], y)], [Infinity, Infinity, -Infinity, -Infinity])
const lado = ([a, b, c, d]) => Math.max((c - a) * 111.2 * Math.cos(((b + d) / 2) * (Math.PI / 180)), (d - b) * 111.2)
const dentro = ([x, y], anel) => anel.reduce((d, [a, b], i) => { const [p, q] = anel.at(i - 1); return b > y !== q > y && x < ((p - a) * (y - b)) / (q - b) + a ? !d : d }, false)

const ilhas = []
for (const [pais, quais] of Object.entries(DE_CADA)) {
  const d = ler(`src/data/ilhas/${pais}.json`)
  const topo = JSON.parse(d.topo)
  const formas = feature(topo, topo.objects.i).features
  const nomes = d.ilhas.map((x) => JSON.parse(x))
  for (const q of quais) {
    const k = nomes.findIndex(([base]) => base === q)
    if (k < 0) throw new Error(`${pais}: falta ${q}`)
    ilhas.push({ base: q, nomes: nomes[k][1], formas: poligonos(formas[k].geometry) })
  }
}
const todas = ler('data/fontes/ne_10m_admin_0_countries.geojson').features
const pedacos = todas.filter((f) => [...TERRA, 'NL', 'FR'].includes(f.properties.ISO_A2_EH)).flatMap((f) => poligonos(f.geometry)).filter((p) => p[0][0][0] < -50)
const rotulos = ler('data/fontes/ilhas/wikidata-nomes-XC.json')
const IDIOMAS = [...readdirSync('src/i18n').filter((f) => /^[a-z]{2,3}\.ts$/.test(f)), ...readdirSync('src/i18n/textos')].map((f) => f.split('.')[0])
for (const { q, nome, p } of ler('data/fontes/ilhas/pontos-XC.json')) {
  const terra = pedacos.find((t) => dentro(p, t[0]))
  if (!terra) throw new Error(`${nome}: sem contorno`)
  const r = rotulos[q]
  const nomes = {}
  for (const l of IDIOMAS) {
    const n = (l === 'pt' ? (r['pt-br'] ?? r.pt) : r[l])?.replace(/\s*\([^)]*\)$/, '')
    if (l !== 'en' && n && n !== nome) nomes[l] = n
  }
  ilhas.push({ base: nome, nomes, formas: [terra] })
}
for (const x of ilhas) Object.assign(x, { c: caixa(x.formas), km: lado(caixa(x.formas)) })
// Do oeste até Porto Rico; das Ilhas Virgens à Dominica; da Martinica para o sul, com Aruba, Curaçau e Bonaire.
const meio = (x) => [(x.c[0] + x.c[2]) / 2, (x.c[1] + x.c[3]) / 2]
const parteDe = (x) => { const [lon, lat] = meio(x); return lat < 15 ? 2 : lon < -65.2 ? 0 : 1 }
const partes = [0, 1, 2].map((n) => ilhas.filter((x) => parteDe(x) === n).sort((a, b) => b.km - a.km))
const jogam = partes.flat()
if (new Set(jogam.map((x) => x.base)).size !== jogam.length) throw new Error('ilha repetida')

// Terra que não é pergunta: o que não cai em nenhuma ilha do quiz.
const resto = pedacos.filter((t) => !jogam.some((x) => x.formas.some((f) => {
  const [a, b, c, d] = caixa([t])
  return t[0].some((p) => dentro(p, f[0])) || f[0].some((p) => dentro(p, t[0])) || dentro([(a + c) / 2, (b + d) / 2], f[0])
})))
const geo = (coordinates) => ({ type: 'Feature', properties: {}, geometry: { type: 'MultiPolygon', coordinates } })
const topo = topology({ i: { type: 'FeatureCollection', features: jogam.map((x) => geo(x.formas)) }, resto: { type: 'FeatureCollection', features: [geo(resto)] } }, 1e5)
const gravar = (f, d) => writeFileSync(f, `${JSON.stringify(d)}\n`)
gravar('src/data/ilhas/XC.json', { ilhas: jogam.map((x) => JSON.stringify([x.base, x.nomes])), partes: partes.map((p) => p.map((x) => jogam.indexOf(x))), topo: JSON.stringify(topo) })
gravar('src/data/ilhasPartes.json', { ...ler('src/data/ilhasPartes.json'), XC: partes.map((p, i) => ({ estados: ['XC'], n: i + 1, de: partes.length, total: p.length })) })
gravar('src/data/ilhasMaiores.json', { ...ler('src/data/ilhasMaiores.json'), XC: partes.map((p) => [p[0].base, p[0].nomes]) })
for (const p of partes) console.log(p.length, p.map((x) => `${x.nomes.pt ?? x.base} ${Math.round(x.km)}`).join(', '))
console.log(resto.length, 'pedaços só no mapa')
for (const s of ['ilhas-quadros', 'ilhas-nomes']) execFileSync(process.execPath, [`scripts/dados/${s}.mjs`, 'XC'], { stdio: 'inherit' })
