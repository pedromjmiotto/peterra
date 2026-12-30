// Quiz "Caribe: países e territórios": node scripts/dados/build-ilhas-caribe-paises.mjs → src/data/ilhas/XT.json
// É o quiz do Caribe (src/data/ilhas/XC.json) mais as ilhas de tamanho caribenho que ficam de fora dele e aparecem em verde escuro.
// Territórios (dono é EUA, França, Países Baixos ou Reino Unido) levam o dono no nome: "Porto Rico (EUA)".
// Ilhas extras: data/fontes/ilhas/caribe-todas.json (scripts/dados/caribe-ilhas-todas.mjs), com nomes da data/fontes/ilhas/wikidata-caribe-rotulos.json.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { feature } from 'topojson-client'
import { topology } from 'topojson-server'

const ler = (f) => JSON.parse(readFileSync(f, 'utf8'))
const ROTULOS = ler('data/fontes/ilhas/wikidata-caribe-rotulos.json')
const DONOS = ler('data/fontes/ilhas/wikidata-caribe-donos.json')
const CANDIDATAS = ler('data/fontes/ilhas/caribe-todas.json')
const XC = ler('src/data/ilhas/XC.json')
const TAMANHO_MIN_KM = 3.5 // a menor ilha do quiz do Caribe tem cerca de 3,6 km de lado
const EXTRAS_MAX = 10
const LATITUDE_MIN = 10, LATITUDE_MAX = 21, LONGITUDE_MIN = -74, LONGITUDE_MAX = -60

const limpar = (n) => n.replace(/\s*\([^)]*\)$/, '').split(',')[0].trim()
const DONO_TERRITORIO = { US: 'Q30', FR: 'Q142', NL: 'Q55', GB: 'Q145' }
const nomeDoDono = (codigo, l) => (codigo === 'US' && l === 'pt' ? 'EUA' : DONOS[DONO_TERRITORIO[codigo]]?.[l] ?? DONOS[DONO_TERRITORIO[codigo]]?.en)
// Território → país soberano que aparece no nome. Ilha de país independente não tem sufixo.
const SOBERANO = { US: 'US', PR: 'US', VI: 'US', FR: 'FR', GP: 'FR', MQ: 'FR', MF: 'FR', BL: 'FR', NL: 'NL', AW: 'NL', CW: 'NL', SX: 'NL', BQ: 'NL', GB: 'GB', AI: 'GB', KY: 'GB', TC: 'GB', VG: 'GB', MS: 'GB' }
const TERRITORIO = (codigo) => codigo in DONO_TERRITORIO

// Lado do quadro, em km, como no quiz do Caribe.
const lado = (poli) => { let mn = [1e9, 1e9], mx = [-1e9, -1e9]; poli.flat(1).forEach(([x, y]) => { mn = [Math.min(mn[0], x), Math.min(mn[1], y)]; mx = [Math.max(mx[0], x), Math.max(mx[1], y)] }); return Math.max((mx[0] - mn[0]) * 111.2 * Math.cos(((mn[1] + mx[1]) / 2) * Math.PI / 180), (mx[1] - mn[1]) * 111.2) }
const centro = (poli) => { const pts = poli.flat(1); const s = pts.reduce((a, [x, y]) => [a[0] + x, a[1] + y], [0, 0]); return [s[0] / pts.length, s[1] / pts.length] }
const perto = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])

// Dono de cada ilha do quiz do Caribe: a candidata mais perto do centro dela (até 0,3°).
const topoXC = JSON.parse(XC.topo)
const formasXC = feature(topoXC, topoXC.objects.i).features.map((f) => f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates)
const candidataDe = (poli) => {
  const c = centro(poli.flat(1).length ? poli[0] : poli)
  const m = CANDIDATAS.map((k) => ({ k, d: perto(k.p, c) })).sort((a, b) => a.d - b.d)[0]
  return m && m.d < 0.3 ? m.k : null
}

// Ilhas do quiz do Caribe com o nome por idioma, e o dono no nome se for território.
const ilhasXC = XC.ilhas.map((s, i) => {
  const [base, nomes0] = JSON.parse(s)
  const cand = candidataDe(formasXC[i])
  // Porto Rico e as ilhas dela não têm candidata na Wikidata (abaixo do limite de verbetes): o dono é o EUA.
  const dono = SOBERANO[cand?.dono] ?? (['Puerto Rico', 'Isla de Vieques', 'Isla de Culebra', 'Isla de Mona', 'Isla Desecheo', 'Monito'].includes(base) ? 'US' : null)
  const nomes = { ...nomes0 }
  // Sem pt no quiz do Caribe: o português da Wikidata para a mesma ilha.
  const mesmoNome = cand && ROTULOS[cand.id]?.en && limpar(ROTULOS[cand.id].en).toLowerCase() === base.toLowerCase()
  if (!nomes.pt && mesmoNome && ROTULOS[cand.id]?.pt) nomes.pt = limpar(ROTULOS[cand.id].pt)
  if (!nomes.pt && base === 'Puerto Rico' && ROTULOS.Q1183?.pt) nomes.pt = limpar(ROTULOS.Q1183.pt)
  const suf = (n, l) => (dono ? `${n} (${nomeDoDono(dono, l)})` : n)
  return { base: dono ? `${base} (${nomeDoDono(dono, 'en')})` : base, nomes: Object.fromEntries(Object.entries(nomes).map(([l, n]) => [l, suf(n, l)])), formas: formasXC[i], dono }
})

// Extras: ilhas que não estão no quiz do Caribe, de tamanho caribenho, dentro da área do mapa de onde saíram do verde escuro.
// Países inteiros (Trindade e Tobago, República Dominicana…) não são ilhas: as ilhas deles já estão no quiz.
const PAISES = new Set(['Q241', 'Q790', 'Q786', 'Q766', 'Q757', 'Q781', 'Q763', 'Q784', 'Q760', 'Q769', 'Q244', 'Q754'])
const extras = CANDIDATAS
  .filter((k) => !PAISES.has(k.id))
  .filter((k) => k.p[1] >= LATITUDE_MIN && k.p[1] <= LATITUDE_MAX && k.p[0] >= LONGITUDE_MIN && k.p[0] <= LONGITUDE_MAX)
  .map((k) => ({ k, km: lado(k.forma) }))
  .filter(({ km }) => km >= TAMANHO_MIN_KM && km <= 200)
  .filter(({ k }) => !formasXC.some((f) => perto(centro(f[0]), k.p) < 0.25))
  .sort((a, b) => b.km - a.km)
  .slice(0, EXTRAS_MAX)
const ilhasExtras = extras.map(({ k }) => {
  const r = ROTULOS[k.id] ?? {}
  const base = limpar(r.en ?? r.pt ?? k.nome)
  const dono = SOBERANO[k.dono] ?? null
  const nomes = {}
  for (const [l, n] of Object.entries(r)) { const limpo = limpar(n); if (l !== 'en' && limpo && limpo !== base) nomes[l] = limpo }
  const comDono = dono !== null
  return { base: comDono ? `${base} (${nomeDoDono(dono, 'en')})` : base, nomes: comDono ? Object.fromEntries(Object.entries(nomes).map(([l, n]) => [l, `${n} (${nomeDoDono(dono, l)})`])) : nomes, formas: [k.forma], dono }
})
console.log('extras:', ilhasExtras.map((x) => x.base).join(' | '))

const jogam = [...ilhasXC, ...ilhasExtras]
if (new Set(jogam.map((x) => x.base)).size !== jogam.length) throw new Error('ilha repetida: ' + jogam.map((x) => x.base).filter((b, i, a) => a.indexOf(b) !== i).join(', '))
const partesXC = XC.partes.map((p) => p.map((i) => i))
const partes = [...partesXC, ilhasExtras.map((_, i) => ilhasXC.length + i)].filter((p) => p.length)

const geo = (coordinates) => ({ type: 'Feature', properties: {}, geometry: { type: 'MultiPolygon', coordinates } })
const topo = topology({ i: { type: 'FeatureCollection', features: jogam.map((x) => geo(x.formas)) }, resto: { type: 'FeatureCollection', features: [geo([])] } }, 1e5)
const gravar = (f, d) => writeFileSync(f, `${JSON.stringify(d)}\n`)
gravar('src/data/ilhas/XT.json', { ilhas: jogam.map((x) => JSON.stringify([x.base, x.nomes])), partes, topo: JSON.stringify(topo) })
gravar('src/data/ilhasPartes.json', { ...ler('src/data/ilhasPartes.json'), XT: partes.map((p, i) => ({ estados: ['XT'], n: i + 1, de: partes.length, total: p.length })) })
gravar('src/data/ilhasMaiores.json', { ...ler('src/data/ilhasMaiores.json'), XT: partes.map((p) => [jogam[p[0]].base, jogam[p[0]].nomes]) })
console.log('ilhas', jogam.length, 'partes', partes.map((p) => p.length).join(' '))
// Os nomes já vêm limpos da Wikidata e com o dono; o ilhas-nomes tiraria o dono entre parênteses.
for (const s of ['ilhas-quadros']) execFileSync(process.execPath, [`scripts/dados/${s}.mjs`, 'XT'], { stdio: 'inherit' })
