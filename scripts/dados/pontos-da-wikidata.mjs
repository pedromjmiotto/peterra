// Ilhas de um lugar que o OpenStreetMap ainda não deu, só com a Wikidata (CC0): node scripts/dados/pontos-da-wikidata.mjs AX
// Grava pontos-XX.json (nome e coordenada; o contorno é o do Natural Earth em volta do ponto), wikidata-nomes-XX.json e os outros arquivos vazios que o build espera.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
const pais = process.argv[2]
const ler = (f) => JSON.parse(readFileSync(f, 'utf8'))
const AGENTE = { 'User-Agent': 'quiz-build-script/1.0 (offline data generation)', Accept: 'application/json' }
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
// XC é o Caribe: os países pequenos dali num lugar só. NL entra pelas três ilhas de lá (Bonaire, Saba e Santo Eustáquio).
const CARIBE = ['JM', 'KY', 'AG', 'KN', 'GD', 'LC', 'BB', 'DM', 'AI', 'MS', 'AW', 'CW', 'NL']
const donos = ler('data/fontes/ne_10m_admin_0_countries.geojson').features.filter((f) => (pais === 'XC' ? CARIBE : [pais]).includes(f.properties.ISO_A2_EH))
const pedacos = donos.flatMap(({ geometry: g }) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates)).map(([a]) => a).filter((a) => pais !== 'XC' || a[0][0] < -50)
const caixa = (a) => [Math.min(...a.map((p) => p[0])), Math.min(...a.map((p) => p[1])), Math.max(...a.map((p) => p[0])), Math.max(...a.map((p) => p[1]))]
const caixas = pedacos.map(caixa)
const lado = ([a, b, c, d]) => Math.max((c - a) * 111.2 * Math.cos(((b + d) / 2) * (Math.PI / 180)), (d - b) * 111.2)
const dentro = ([x, y], anel) => anel.reduce((d, [a, b], i) => { const [p, q] = anel.at(i - 1); return b > y !== q > y && x < ((p - a) * (y - b)) / (q - b) + a ? !d : d }, false)

async function pedir(url) {
  for (let i = 0; i < 4; i++) {
    const r = await fetch(url, { headers: AGENTE, signal: AbortSignal.timeout(90000) })
    if (r.ok) return r.json()
    if (r.status !== 429 && r.status < 500) throw new Error(`Wikidata: ${r.status}`)
    await espera((Number(r.headers.get('retry-after')) || 15) * 1000)
  }
  throw new Error('Wikidata não respondeu')
}
// Toda ilha com coordenada dentro da caixa do lugar.
const [w, s, e, n] = caixa(caixas.flatMap(([a, b, c, d]) => [[a, b], [c, d]]))
const largura = Math.max(1, Math.ceil((e - w) / 60))
// Cadastrada como elevação de gelo, e não como ilha: entra pela coordenada (P625).
const achadas = new Map(pais === 'AQ' ? [['Q741243', { p: [-46.33333, -79.66667] }]] : [])
for (let k = 0; k < largura; k++) {
  const [a, b] = [w + ((e - w) * k) / largura, w + ((e - w) * (k + 1)) / largura]
  const q = `SELECT ?i ?p ?km WHERE { SERVICE wikibase:box { ?i wdt:P625 ?p . bd:serviceParam wikibase:cornerSouthWest "Point(${a} ${s})"^^geo:wktLiteral . bd:serviceParam wikibase:cornerNorthEast "Point(${b} ${n})"^^geo:wktLiteral . } ?i wdt:P31/wdt:P279* wd:Q23442 . OPTIONAL { ?i p:P2046/psn:P2046/wikibase:quantityAmount ?km } }`
  const { results } = await pedir(`https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(q)}`)
  for (const x of results.bindings) achadas.set(x.i.value.split('/').at(-1), { p: x.p.value.match(/-?[\d.]+/g).map(Number), km2: x.km && Number(x.km.value) / 1e6 })
  await espera(2000)
}
// Fica a ilha cujo ponto cai num pedaço de terra. Duas no mesmo pedaço: só vale quando a área diz qual delas é a grande.
const area = (a) => Math.abs(a.reduce((t, [x, y], i) => { const [p, q] = a.at(i - 1); return t + (x * q - p * y) }, 0) / 2) * 111.2 ** 2 * Math.cos(a[0][1] * (Math.PI / 180))
// O ponto cai num pedaço bem maior que a ilha, ou não deu para confirmar o tamanho.
const FORA = new Set(['Quijada', 'Novyy Island'])
// Um ponto dentro do anel: o meio do trecho mais largo, na altura do centro.
function noMeio(anel) {
  const [, b, , d] = caixa(anel)
  const y = (b + d) / 2 + 1e-7
  const xs = anel.flatMap(([a, q], i) => { const [p, h] = anel.at(i - 1); return q > y !== h > y ? [((p - a) * (y - q)) / (h - q) + a] : [] }).sort((m, n) => m - n)
  const [m, n] = xs.flatMap((x, i) => (i % 2 ? [[xs[i - 1], x]] : [])).sort((k, l) => l[1] - l[0] - (k[1] - k[0]))[0]
  return [(m + n) / 2, y]
}
const escolhidas = []
const duvida = []
pedacos.forEach((anel, i) => {
  if (lado(caixas[i]) < 3 || lado(caixas[i]) >= 1500) return
  const la = [...achadas].filter(([, x]) => x.p[0] >= caixas[i][0] && x.p[0] <= caixas[i][2] && x.p[1] >= caixas[i][1] && x.p[1] <= caixas[i][3] && dentro(x.p, anel))
  const serve = la.filter(([, x]) => x.km2 && x.km2 / area(anel) > 0.6 && x.km2 / area(anel) < 1.6)
  let uma = la.length === 1 ? la[0] : serve.length === 1 ? serve[0] : undefined
  // Coordenada um pouco fora do desenho (Berkner, coberta de gelo): a única ilha dali com a mesma área.
  if (!uma && lado(caixas[i]) >= 20) {
    const [a, b, c, d] = caixas[i]
    const perto = [...achadas].filter(([q, x]) => !escolhidas.some(([e]) => e === q) && x.km2 && x.km2 / area(anel) > 0.6 && x.km2 / area(anel) < 1.6 && x.p[0] > a - 1 && x.p[0] < c + 1 && x.p[1] > b - 0.3 && x.p[1] < d + 0.3)
    if (perto.length === 1) uma = [perto[0][0], { ...perto[0][1], p: noMeio(anel) }]
  }
  if (uma && !escolhidas.some(([q]) => q === uma[0]) && (!uma[1].km2 || (uma[1].km2 / area(anel) > 0.4 && uma[1].km2 / area(anel) < 2.5))) escolhidas.push([...uma, Math.round(area(anel)), caixas[i]])
  else duvida.push([Math.round(lado(caixas[i])) + ' km', caixas[i].map((v) => v.toFixed(2)).join(' '), la.map(([q, x]) => q + ':' + (x.km2?.toFixed(0) ?? '?')).join(',') || 'nenhuma'])
})
// A ilha com o nome do país tem outro cadastro, com poucos idiomas: os que faltam vêm do país.
const DO_PAIS = { Q3116419: 'Q769', Q30151210: 'Q244', Q27508090: 'Q760', Q4165857: 'Q784', Q27119301: 'Q766', Q65433949: 'Q25396' }
if (pais === 'XC') for (const q of [...Object.keys(DO_PAIS), 'Q316390', 'Q204989']) escolhidas.push([q, achadas.get(q)])
// Nomes em todos os idiomas do jogo.
const IDIOMAS = [...new Set([...readdirSync('src/i18n').filter((f) => /^[a-z]{2,3}\.ts$/.test(f)), ...readdirSync('src/i18n/textos')].map((f) => f.split('.')[0])), 'pt-br', 'mul']
const nomes = {}
const ids = escolhidas.flatMap(([q]) => (DO_PAIS[q] ? [q, DO_PAIS[q]] : [q]))
for (let i = 0; i < ids.length; i += 50) {
  const { entities } = await pedir(`https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels&ids=${ids.slice(i, i + 50).join('|')}`)
  for (const [q, x] of Object.entries(entities)) nomes[q] = Object.fromEntries(IDIOMAS.filter((l) => x.labels?.[l]).map((l) => [l, x.labels[l].value]))
  await espera(4000)
}
for (const [q, p] of Object.entries(DO_PAIS)) if (nomes[q]) nomes[q] = { ...nomes[p], ...nomes[q] }
const pasta = 'data/fontes/ilhas/'
const pontos = escolhidas.map(([q, x]) => ({ id: q, p: x.p, nome: (nomes[q].en ?? nomes[q].mul)?.replace(', Antarctica', ''), q })).filter((o) => o.nome && !FORA.has(o.nome))
writeFileSync(`${pasta}pontos-${pais}.json`, `[\n${pontos.map((o) => JSON.stringify(o)).join(',\n')}\n]\n`)
writeFileSync(`${pasta}wikidata-nomes-${pais}.json`, `${JSON.stringify(nomes, null, 1)}\n`)
for (const [f, vazio] of [['osm', '[]'], ['ilhotas', '[]'], ['contornos', '{}']]) if (!existsSync(`${pasta}${f}-${pais}.json`)) writeFileSync(`${pasta}${f}-${pais}.json`, `${vazio}\n`)
console.log(pais, achadas.size, 'na Wikidata;', pontos.length, 'casadas de', pedacos.filter((_, i) => lado(caixas[i]) >= 3).length, 'pedaços')
if (process.env.VER) { for (const [q, x, a, c] of escolhidas.filter((e) => e[3])) console.log(nomes[q].en ?? nomes[q].mul, '|', nomes[q].pt ?? '-', '|', Math.round(lado(c)), 'km |', x.km2?.toFixed(0) ?? '?', 'x', a); console.log('SEM:', duvida.map((d) => d.join(' ')).join('\n')) }
