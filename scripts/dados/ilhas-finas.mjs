// Troca o contorno grosso do Natural Earth pelo do OpenStreetMap, quando é a mesma ilha: node scripts/dados/ilhas-finas.mjs [CA …]
// Só o desenho muda: nome, número e lista de ilhas ficam iguais, e serve aos países já publicados. O build de cada país já chama.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { geoArea } from 'd3-geo'
import { feature } from 'topojson-client'
import { topology } from 'topojson-server'
import { costurarNaLinhaDeData } from './linhaDeData.mjs'
const ler = (f) => JSON.parse(readFileSync(f, 'utf8'))
const poligonos = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates)
const caixa = (anel) => anel.reduce((c, [x, y]) => [Math.min(c[0], x), Math.min(c[1], y), Math.max(c[2], x), Math.max(c[3], y)], [Infinity, Infinity, -Infinity, -Infinity])
const area = ([a, b, c, d]) => (c - a) * (d - b)
const comum = (p, q) => {
  const w = Math.min(p[2], q[2]) - Math.max(p[0], q[0])
  const h = Math.min(p[3], q[3]) - Math.max(p[1], q[1])
  return w > 0 && h > 0 ? (w * h) / (area(p) + area(q) - w * h) : 0
}
const dentro = ([x, y], anel) => { let d = false; for (let i = 0, j = anel.length - 1; i < anel.length; j = i++) { const [a, b] = anel[i]; const [p, q] = anel[j]; if (b > y !== q > y && x < ((p - a) * (y - b)) / (q - b) + a) d = !d } return d }
const dobro = (anel) => anel.reduce((s, [x, y], i) => { const [p, q] = anel.at(i - 1); return s + (x - p) * (y + q) }, 0)
const horario = (anel) => (dobro(anel) > 0 ? anel : anel.toReversed())
// O OpenStreetMap corta a ilha na linha de data (Wrangel, Taveuni): costura, para não sobrar um risco no meio dela.
const semCorte = (aneis) => { const g = { type: 'MultiPolygon', coordinates: aneis.map((a) => [horario(a).map((p) => [...p])]) }; costurarNaLinhaDeData([g]); return g.coordinates.map(([a]) => a) }
let trocadas = 0
for (const pais of process.argv.length > 2 ? process.argv.slice(2) : readdirSync('src/data/ilhas').map((f) => f.slice(0, 2))) {
  const arquivo = `src/data/ilhas/${pais}.json`
  const dado = ler(arquivo)
  const topo = JSON.parse(dado.topo)
  const [ilhas, resto] = ['i', 'resto'].map((o) => feature(topo, topo.objects[o]).features)
  const contornos = ler(`data/fontes/ilhas/contornos-${pais}.json`)
  const doMapa = ['osm', 'ilhotas'].map((n) => `data/fontes/ilhas/${n}-${pais}.json`).filter((f) => existsSync(f)).flatMap(ler).filter((o) => contornos[o.id]?.length)
  const terra = resto.flatMap((f) => poligonos(f.geometry)).map((p) => ({ p, c: caixa(p[0]) }))
  let n = 0
  ilhas.forEach((f, k) => {
    const ps = poligonos(f.geometry)
    // Dividida entre países, ou grupo de ilhas: fica como está.
    if (ps.length !== 1) return
    const c = caixa(ps[0][0])
    // Do outro lado da linha de data, as longitudes do mapa passam de 180.
    const mesmoLado = (anel) => { const v = 360 * Math.round((c[0] - anel[0][0]) / 360); return v ? anel.map(([x, y]) => [x + v, y]) : anel }
    let m = { v: 0.6 }
    for (const o of doMapa) {
      if (Math.abs(o.b[1] - c[1]) > 1) continue
      const aneis = semCorte(contornos[o.id]).map(mesmoLado)
      const v = comum(caixa(aneis.flat()), c)
      if (v > m.v) m = { v, aneis }
    }
    if (!m.aneis || m.aneis.flat().length <= ps[0][0].length * 1.2) return
    const tamanho = m.aneis.reduce((s, a) => s + Math.abs(dobro(a)), 0) / Math.abs(dobro(ps[0][0]))
    if (tamanho < 0.6 || tamanho > 1.6) return
    // Não pode subir na costa do mapa, que continua grossa.
    const pontos = m.aneis.flat().filter((_, i, l) => i % Math.ceil(l.length / 60) === 0)
    const emTerra = (q, l) => l.some((t) => q[0] > t.c[0] && q[0] < t.c[2] && q[1] > t.c[1] && q[1] < t.c[3] && dentro(q, t.p[0]))
    const outras = ilhas.flatMap((g, j) => (j === k ? [] : poligonos(g.geometry))).map((p) => ({ p, c: caixa(p[0]) }))
    if (pontos.filter((q) => emTerra(q, terra) || emTerra(q, outras)).length > pontos.length * 0.1) return
    // Nem cobrir uma ilhota vizinha (Cayo Botella, em Cuba).
    const novos = m.aneis.map((a) => ({ p: [a], c: caixa(a) }))
    if (outras.some((o) => comum(o.c, caixa(m.aneis.flat())) > 0 && o.p[0].filter((q) => emTerra(q, novos)).length > o.p[0].length * 0.3 && o.p[0].filter((q) => dentro(q, ps[0][0])).length <= o.p[0].length * 0.3)) return
    f.geometry = { type: 'MultiPolygon', coordinates: m.aneis.map((a) => [horario(a)]) }
    n++
  })
  // Lasca de poucos metros: arredondada, vira do avesso, e do avesso ela é o mundo inteiro menos a lasca.
  const avessas = [...ilhas, ...resto].filter((f) => { const ps = poligonos(f.geometry); const boas = ps.filter((p) => geoArea({ type: 'Polygon', coordinates: p }) < 6); if (boas.length) f.geometry = { type: 'MultiPolygon', coordinates: boas }; return boas.length < ps.length }).length
  if (!n && !avessas) continue
  trocadas += n
  // A grade do arquivo acompanha o tamanho do país: uns 30 metros, para o contorno fino não virar escada.
  const t = caixa([...ilhas, ...resto].flatMap((f) => poligonos(f.geometry).flatMap((p) => p[0])))
  const grade = Math.min(1e6, Math.max(1e5, Math.round(Math.max(t[2] - t[0], t[3] - t[1]) / 0.0003)))
  const limpa = (features) => ({ type: 'FeatureCollection', features: features.map((f) => ({ type: 'Feature', properties: {}, geometry: { type: 'MultiPolygon', coordinates: poligonos(f.geometry) } })) })
  const novo = JSON.stringify(topology({ i: limpa(ilhas), resto: limpa(resto) }, grade))
  console.log(pais, `${n} contornos finos${avessas ? ', tirou lascas do avesso' : ''}; ${Math.round(dado.topo.length / 1024)} → ${Math.round(novo.length / 1024)} KB`)
  writeFileSync(arquivo, `${JSON.stringify({ ...dado, topo: novo })}\n`)
}
console.log('trocadas:', trocadas)
