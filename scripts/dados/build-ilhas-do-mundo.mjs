// Quizzes de clicar ilha por ilha: node scripts/dados/build-ilhas-do-mundo.mjs CA → src/data/ilhas/CA.json
// Nome: OpenStreetMap (ODbL) e Wikidata (CC0), de baixar-ilhas.mjs. Contorno: Natural Earth 10m (domínio público), o mesmo do resto do mapa.
// Uma ilha entra quando a caixa dela no OpenStreetMap casa com a de um pedaço de terra do Natural Earth. As outras esperam o contorno do OpenStreetMap.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { topology } from 'topojson-server'

const pais = process.argv[2]
const ler = (f) => JSON.parse(readFileSync(f, 'utf8'))
const POR_PARTE = 25
// Quanto as duas caixas têm em comum. Abaixo disto, há troca com a ilha do lado.
const IGUAL = 0.6
// Parte com menos que isto não vira quiz: a ilha fica no mapa até haver companhia.
const MENOR_PARTE = 4
// Províncias com poucas ilhas, juntas num quiz só.
const JUNTAS = { CA: [['CAN-685', 'CAN-684', 'CAN-687'], ['CAN-635', 'CAN-636']] }

const poligonos = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates)
const caixa = ([anel]) => anel.reduce((c, [x, y]) => [Math.min(c[0], x), Math.min(c[1], y), Math.max(c[2], x), Math.max(c[3], y)], [Infinity, Infinity, -Infinity, -Infinity])
const area = ([a, b, c, d]) => (c - a) * (d - b)
function comum(p, q) {
  const w = Math.min(p[2], q[2]) - Math.max(p[0], q[0])
  const h = Math.min(p[3], q[3]) - Math.max(p[1], q[1])
  return w > 0 && h > 0 ? (w * h) / (area(p) + area(q) - w * h) : 0
}
const lado = ([a, b, c, d]) => Math.max((c - a) * 111.2 * Math.cos(((b + d) / 2) * (Math.PI / 180)), (d - b) * 111.2)
const melhor = (b, caixas) => caixas.reduce((m, c, i) => { const v = comum(b, c); return v > m.v ? { v, i } : m }, { v: 0, i: -1 })

const dono = ler('data/fontes/ne_10m_admin_0_countries.geojson').features.find((f) => f.properties.ISO_A2_EH === pais)
const terra = poligonos(dono.geometry)
const caixas = terra.map(caixa)
const estados = ler(`src/data/estadosAmerica/${pais}.json`).estados.flatMap((e) => poligonos(e.geo.geometry).map((p) => ({ id: e.id, c: caixa(p) })))
const caixasEstados = estados.map((e) => e.c)

const rotulos = ler(`data/fontes/ilhas/wikidata-nomes-${pais}.json`)
const IDIOMAS = [...readdirSync('src/i18n').filter((f) => /^[a-z]{2,3}\.ts$/.test(f)), ...readdirSync('src/i18n/textos')].map((f) => f.split('.')[0])
const latino = (n) => !/[^\u0000-\u024f\u1e00-\u1eff\u2010-\u2019ʻʼ]/.test(n)
const limpo = (n) => n?.replace(/\s*\([^)]*\)$/, '').trim()
// "ᕿᑭᖅᑖᓗᒃ - Baffin Island - Île de Baffin": fica a parte em letras latinas, a inglesa primeiro.
const nomeLocal = (n) => {
  const partes = n.split(/ [-/] /).map((p) => p.replace(/^[^\u0000-\u024f]+/, '').trim()).filter((p) => p && latino(p))
  return partes.find((p) => /Island|Isle/.test(p)) ?? partes[0]
}
const GRUPO = /\b(Islands|Îles|Isles|Islets|Rocks|Group|Archipelago)\b/

const usados = new Set()
const ilhas = []
for (const o of ler(`data/fontes/ilhas/osm-${pais}.json`).sort((a, b) => lado(b.b) - lado(a.b))) {
  const base = o.en ?? nomeLocal(o.nome)
  if (!base || !latino(base) || GRUPO.test(base)) continue
  const { v, i } = melhor(o.b, caixas)
  if (v < IGUAL || usados.has(i)) continue
  usados.add(i)
  const r = rotulos[o.q] ?? {}
  const nomes = {}
  for (const l of IDIOMAS) {
    const n = limpo(l === 'pt' ? (r['pt-br'] ?? r.pt ?? o.pt) : (r[l] ?? (l === 'fr' ? o.fr : undefined)))
    if (n && n !== base) nomes[l] = n
  }
  delete nomes.en
  const estado = estados[melhor(caixas[i], caixasEstados).i]?.id
  ilhas.push({ i, base, nomes, km: lado(caixas[i]), lugar: JUNTAS[pais]?.find((j) => j.includes(estado)) ?? [estado] })
}

// Na primeira parte de cada lugar, as maiores; o resto vai por região, para o mapa abrir perto. O nome não se repete numa parte, em idioma nenhum.
const LARGURA_KM = 700
const ponto = ({ i }) => { const [a, b, c, d] = caixas[i].map((v) => v * (Math.PI / 180)); const [x, y] = [(a + c) / 2, (b + d) / 2]; return [Math.cos(y) * Math.cos(x), Math.cos(y) * Math.sin(x), Math.sin(y)].map((v) => v * 6371) }
const nomesDe = (y) => [y.base, ...Object.values(y.nomes)].map((n) => n.toLowerCase())
const repete = (parte, x) => { const meus = new Set(nomesDe(x)); return parte.some((y) => nomesDe(y).some((n) => meus.has(n))) }
// Junta sempre os dois grupos mais próximos (pela ilha mais longe de cada um), enquanto couberem numa parte.
function porRegiao(lista) {
  const pontos = new Map(lista.map((x) => [x, ponto(x)]))
  const longe = (p, q) => Math.max(...p.flatMap((x) => q.map((y) => Math.hypot(...pontos.get(x).map((v, k) => v - pontos.get(y)[k])))))
  const grupos = lista.map((x) => [x])
  const juntar = (limite, vale) => {
    for (;;) {
      let m = { d: limite }
      for (let i = 0; i < grupos.length; i++) for (let j = i + 1; j < grupos.length; j++) {
        const [p, q] = [grupos[i], grupos[j]]
        if (p.length + q.length > POR_PARTE || !vale(p, q) || q.some((x) => repete(p, x))) continue
        const d = longe(p, q)
        if (d < m.d) m = { d, i, j }
      }
      if (m.i === undefined) return
      grupos[m.i].push(...grupos.splice(m.j, 1)[0])
    }
  }
  juntar(LARGURA_KM, () => true)
  // Grupo pequeno demais para um quiz entra no mais perto, até o dobro da distância.
  juntar(2 * LARGURA_KM, (p, q) => Math.min(p.length, q.length) < MENOR_PARTE)
  return grupos.filter((p) => p.length >= MENOR_PARTE)
}
function emPartes(todas) {
  const primeira = []
  const resto = []
  for (const x of todas) (primeira.length < POR_PARTE && !repete(primeira, x) ? primeira : resto).push(x)
  return [primeira, ...porRegiao(resto).map((p) => p.sort((a, b) => b.km - a.km)).sort((p, q) => q[0].km - p[0].km)]
}
const partes = []
const lugares = new Map(ilhas.map((x) => [x.lugar.join(), x.lugar]))
for (const [chave, estados] of lugares) {
  const doEstado = emPartes(ilhas.filter((y) => y.lugar.join() === chave))
  const boas = doEstado.filter((p) => p.length >= MENOR_PARTE)
  partes.push(...boas.map((itens, n) => ({ estados, n: n + 1, de: boas.length, itens })))
}
// As que ficaram sem parte são só terra em volta.
const jogam = partes.flatMap((p) => p.itens)
usados.clear()
for (const x of jogam) usados.add(x.i)
const geo = (coordinates) => ({ type: 'Feature', properties: {}, geometry: { type: 'MultiPolygon', coordinates } })
const topo = topology({ i: { type: 'FeatureCollection', features: jogam.map((x) => geo([terra[x.i]])) }, resto: { type: 'FeatureCollection', features: [geo(terra.filter((_, i) => !usados.has(i)))] } }, 1e5)
const lugar = new Map(jogam.map((x, k) => [x, k]))
mkdirSync('src/data/ilhas', { recursive: true })
const saida = JSON.stringify({
  // Cada ilha: nome da fonte e os nomes que mudam de idioma para idioma. Na ordem dos contornos de `topo.objects.i`.
  ilhas: jogam.map((x) => JSON.stringify([x.base, x.nomes])),
  partes: partes.map((p) => p.itens.map((x) => lugar.get(x))),
  topo: JSON.stringify(topo),
})
writeFileSync(`src/data/ilhas/${pais}.json`, `${saida}\n`)
// O índice, leve, vai com o app: menus, favoritos e estatísticas não abrem os contornos.
const INDICE = 'src/data/ilhasPartes.json'
const indice = existsSync(INDICE) ? ler(INDICE) : {}
indice[pais] = partes.map((p) => ({ estados: p.estados, n: p.n, de: p.de, total: p.itens.length }))
writeFileSync(INDICE, `${JSON.stringify(indice)}\n`)
console.log(pais, jogam.length, 'de', ilhas.length, 'ilhas em', partes.length, 'partes;', Math.round(saida.length / 1024), 'KB; sem casar:', terra.length - usados.size, 'pedaços de terra')
for (const p of partes) console.log(p.estados.join('+'), `${p.n}/${p.de}`, p.itens.length, `${Math.round(p.itens[0].km)}–${Math.round(p.itens.at(-1).km)} km`, p.itens.slice(0, 4).map((x) => x.nomes.pt ?? x.base).join(', '))
