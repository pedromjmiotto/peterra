// Candidatas do Caribe com ilhas e territórios: node scripts/dados/caribe-ilhas-todas.mjs → data/fontes/ilhas/caribe-todas.json
// Nome, coordenada e país dono vêm da Wikidata (data/fontes/ilhas/wikidata-caribe-todas.json); o contorno, do Natural Earth 10m.
import { readFileSync, writeFileSync } from 'node:fs'

const ler = (f) => JSON.parse(readFileSync(f, 'utf8'))
// Dono (país soberano) de cada país que aparece na Wikidata. Território tem o dono dele, não ele mesmo.
const DONO = { Q241: 'CU', Q790: 'HT', Q786: 'DO', Q766: 'JM', Q30: 'US', Q1183: 'US', Q142: 'FR', Q55: 'NL', Q29999: 'NL', Q145: 'GB', Q717: 'VE', Q757: 'VC', Q781: 'AG', Q763: 'KN', Q784: 'DM', Q760: 'LC', Q769: 'GD', Q244: 'BB', Q754: 'TT', Q5785: 'KY', Q18221: 'TC', Q25305: 'VG', Q25228: 'AI', Q25279: 'CW', Q21203: 'AW', Q26273: 'MF', Q734: 'GY' }
// Caixa do Caribe das Pequenas e Grandes Antilhas e das ilhas da Venezuela; fora dela, Panamá, Colômbia e Bahamas ficam de fora.
const [OESTE, LESTE, SUL, NORTE] = [-85, -59.5, 10, 28]
const dentroCaixa = ([x, y]) => x >= OESTE && x <= LESTE && y >= SUL && y <= NORTE

const poligonos = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates)
const dentro = ([x, y], anel) => anel.reduce((d, [a, b], i) => { const [p, q] = anel.at(i - 1); return b > y !== q > y && x < ((p - a) * (y - b)) / (q - b) + a ? !d : d }, false)
const distancia = ([x, y], poli) => Math.min(...poli[0].map(([a, b]) => Math.hypot(a - x, b - y)))

const wd = ler('data/fontes/ilhas/wikidata-caribe-todas.json').results.bindings
const ilhas = new Map()
for (const b of wd) {
  const q = b.item.value.split('/').pop()
  const pais = b.country ? b.country.value.split('/').pop() : null
  const [x, y] = b.coord.value.match(/-?\d+(\.\d+)?/g).map(Number).slice(0, 2)
  if (!dentroCaixa([x, y])) continue
  // Os EUA aparecem também pela Flórida: só o que fica a leste de -68 (Porto Rico, Ilhas Virgens).
  if (pais === 'Q30' && x < -68) continue
  const r = ilhas.get(q) ?? { q, nome: b.itemLabel.value, p: [x, y], dono: null, sl: Number(b.sitelinks.value) }
  if (pais && DONO[pais] && !r.dono) r.dono = DONO[pais]
  // Item que é ele mesmo um país (Jamaica, Cuba): o dono é ele.
  if (!r.dono && DONO[q]) r.dono = DONO[q]
  ilhas.set(q, r)
  // Só as com verbete em pelo menos 10 Wikipédias: cayos sem nome conhecido ficam de fora.
}

// Contornos: países do Caribe (e a Venezuela) e as ilhas menores do Natural Earth.
const paises = ler('data/fontes/ne_10m_admin_0_countries.geojson').features
const alvo = new Set(Object.values(DONO))
const pedacos = paises.filter((f) => alvo.has(f.properties.ISO_A2_EH) || alvo.has(f.properties.ISO_A2)).flatMap((f) => poligonos(f.geometry).map((p) => ({ dono: f.properties.ISO_A2_EH, p })))
const menores = ler('data/fontes/ne_10m_minor_islands.geojson').features.filter((f) => dentroCaixa(f.geometry.coordinates.flat(3).slice(0, 2)) || f.geometry.coordinates.flat(3).some((_, i, a) => i % 2 === 0 && dentroCaixa([a[i], a[i + 1]]))).flatMap((f) => poligonos(f.geometry).map((p) => ({ dono: null, p })))

const LIMITE_KM2 = 1
const LIMITE_SITELINKS = 10
let abaixoSl = 0
let abaixo = 0
const area = (poli) => { const a = poli[0]; const lat = a.reduce((s, [, y]) => s + y, 0) / a.length; const k = 111.2 * 111.2 * Math.cos(lat * Math.PI / 180); let t = 0; for (let i = 0; i < a.length; i++) { const [x1, y1] = a[i]; const [x2, y2] = a[(i + 1) % a.length]; t += x1 * y2 - x2 * y1 } return Math.abs(t / 2) * k }
const saida = []
const semForma = []
for (const r of ilhas.values()) {
  if (!r.dono) continue
  if (r.sl < LIMITE_SITELINKS) { abaixoSl++; continue }
  // Entre as que contêm o ponto, a menor: um cayo dentro do quadro de Cuba não é Cuba.
  // Primeiro as ilhas menores (um cayo dentro do contorno de Cuba é o cayo); o país só se nenhuma ilha menor o contém.
  const achou = menores.filter((t) => dentro(r.p, t.p[0])).sort((a, b) => area(a.p) - area(b.p))[0] ?? pedacos.filter((t) => dentro(r.p, t.p[0])).sort((a, b) => area(a.p) - area(b.p))[0]
  const perto = achou ?? [...pedacos, ...menores].map((t) => ({ t, d: distancia(r.p, t.p) })).sort((a, b) => a.d - b.d)[0]
  const forma = achou ?? (perto && perto.d < 0.15 ? perto.t : null)
  if (!forma) { semForma.push(r.nome); continue }
  const km2 = area(forma.p)
  if (km2 < LIMITE_KM2) { abaixo++; continue }
  saida.push({ id: r.q, nome: r.nome, dono: r.dono, p: r.p, km2: Math.round(km2 * 10) / 10, forma: forma.p })
}
writeFileSync('data/fontes/ilhas/caribe-todas.json', `${JSON.stringify(saida)}\n`)
console.log('com forma', saida.length, 'abaixo do limite', abaixo, 'sem sitelinks', abaixoSl, 'sem forma', semForma.length)
console.log('sem forma:', semForma.slice(0, 40).join(', '))
console.log('por dono:', JSON.stringify(saida.reduce((c, x) => ({ ...c, [x.dono]: (c[x.dono] ?? 0) + 1 }), {})))
