// Tira dos quizzes as ilhas cercadas pela terra do mapa (rio ou canal que ele não desenha): node scripts/dados/ilhas-sem-agua.mjs [CA …]
// Só sai da lista da parte: o número da ilha e o da parte não mudam, e as estatísticas guardadas continuam valendo. O build de cada país já chama.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { feature } from 'topojson-client'
const ler = (f) => JSON.parse(readFileSync(f, 'utf8'))
const poligonos = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates)
const caixa = (anel) => anel.reduce((c, [x, y]) => [Math.min(c[0], x), Math.min(c[1], y), Math.max(c[2], x), Math.max(c[3], y)], [Infinity, Infinity, -Infinity, -Infinity])
const dentro = ([x, y], anel) => anel.reduce((d, [a, b], i) => { const [p, q] = anel.at(i - 1); return b > y !== q > y && x < ((p - a) * (y - b)) / (q - b) + a ? !d : d }, false)
const terraDe = (ps) => ps.map((p) => ({ p, c: caixa(p[0]) }))
const naTerra = (t) => (q) => t.some(({ p, c }) => q[0] >= c[0] && q[0] <= c[2] && q[1] >= c[1] && q[1] <= c[3] && dentro(q, p[0]) && !p.slice(1).some((furo) => dentro(q, furo)))
const mundo = ler('data/fontes/ne_10m_admin_0_countries.geojson').features
const pedidos = process.argv.slice(2)
const [INDICE, MAIORES] = ['src/data/ilhasPartes.json', 'src/data/ilhasMaiores.json']
const [indice, maiores] = [ler(INDICE), ler(MAIORES)]
const salvar = (f, d) => writeFileSync(f, `${JSON.stringify(d)}\n`)
// Desenhadas dentro de outra ilha do mesmo quiz: tocar numa valia pela outra. Huahine Nui é a metade maior de Huahine; as duas das Marshall ficam no atol do mesmo nome.
const REPETIDAS = { FR: ['Huahine Nui'], MH: ['Likiep', 'Sibylla Island'] }
let achou = 0
for (const pais of pedidos.length ? pedidos : readdirSync('src/data/ilhas').map((f) => f.slice(0, 2))) {
  const dado = ler(`src/data/ilhas/${pais}.json`)
  const { ilhas, partes, topo } = dado
  const t = JSON.parse(topo)
  const [formas, [resto]] = ['i', 'resto'].map((o) => feature(t, t.objects[o]).features.map((f) => poligonos(f.geometry)))
  const vizinhos = terraDe(mundo.filter((f) => f.properties.ISO_A2_EH !== pais).flatMap((f) => poligonos(f.geometry)))
  const escura = naTerra([...terraDe(resto), ...vizinhos])
  const fora = new Set()
  const sem = formas.flatMap((ps, k) => {
    if (!partes.some((p) => p.includes(k))) return []
    // Pontos um pouco para fora do contorno: 5% do tamanho, para longe do centro.
    const soltos = ps.flatMap(([anel]) => { const [a, b, c, d] = caixa(anel); const [x, y] = [(a + c) / 2, (b + d) / 2]; return anel.filter((_, i) => i % Math.ceil(anel.length / 40) === 0).map(([p, q]) => [p + (p - x) * 0.1, q + (q - y) * 0.1]) })
    const f = soltos.filter(escura).length / soltos.length
    const sai = f >= 0.7 || REPETIDAS[pais]?.includes(JSON.parse(ilhas[k])[0])
    if (sai) fora.add(k)
    return sai ? [`${JSON.parse(ilhas[k])[0]} ${Math.round(f * 100)}% (parte ${partes.findIndex((p) => p.includes(k))})`] : []
  })
  achou += sem.length
  if (!sem.length) continue
  // Parte que ficou com menos de 4 ilhas não vira quiz.
  const novas = partes.map((p) => p.filter((k) => !fora.has(k)))
  const fica = novas.map((p) => p.length >= 4)
  dado.partes = novas.filter((_, i) => fica[i])
  indice[pais] = indice[pais].map((p, i) => ({ ...p, total: novas[i].length })).filter((_, i) => fica[i])
  maiores[pais] = dado.partes.map(([k]) => JSON.parse(ilhas[k]))
  salvar(`src/data/ilhas/${pais}.json`, dado)
  salvar(INDICE, indice)
  salvar(MAIORES, maiores)
  if (fica.includes(false)) console.log(pais, 'partes que saíram:', fica.flatMap((v, i) => (v ? [] : [i])).join())
  console.log(pais, sem.length, 'de', ilhas.length, sem.join(', '))
}
console.log('sem água em volta:', achou)
