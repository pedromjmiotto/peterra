// Contornos dos municípios do Brasil para os quizzes de cidades (src/data/municipiosBR/).
// Fonte: IBGE, Malhas municipais 2024, BR_Municipios_2024.zip (já descompactado em ARQUIVO_SHP).
// Cada cidade do quiz (src/data/estadosAmerica/BR.json) é ligada ao município que a contém, pelo ponto.
// Uso: node scripts/dados/build-municipios-br.mjs <BR_Municipios_2024.shp> [BR_bairros_CD2022.shp]
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import shapefile from 'shapefile'
import proj4 from 'proj4'

// SIRGAS 2000 / UTM 23S (RAs do DF) -> WGS84.
proj4.defs('SIRGAS', '+proj=utm +zone=23 +south +ellps=GRS80 +units=m +no_defs')
const reprojetar = (g) => ({ ...g, coordinates: (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).map((p) => p.map((ring) => ring.map(([x, y]) => proj4('SIRGAS', 'WGS84', [x, y])))) })

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const ARQUIVO_SHP = process.argv[2]
if (!ARQUIVO_SHP) throw new Error('Passe o caminho do .shp do IBGE')
// Opcional: BR_bairros_CD2022.shp (IBGE, Censo 2022), para municípios grandes com muitas cidades no quiz.
const ARQUIVO_BAIRROS = process.argv[3]
const TOL = 0.004 // graus, ~440 m: simplificação para o celular
const arred = (v) => Math.round(v * 1000) / 1000

const feats = []
const src = await shapefile.open(ARQUIVO_SHP, ARQUIVO_SHP.replace(/\.shp$/, '.dbf'))
for (let r = await src.read(); !r.done; r = await src.read()) feats.push(r.value)

function bbox(g) {
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity]
  for (const p of polys(g)) for (const ring of p) for (const [x, y] of ring) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y }
  return [x0, y0, x1, y1]
}
const polys = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates)
const dentro = (ring, x, y) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, yi] = ring[i], [xj, yj] = ring[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c } return c }
const contem = (g, x, y) => polys(g).some((p) => dentro(p[0], x, y) && !p.slice(1).some((h) => dentro(h, x, y)))
for (const f of feats) f.bb = bbox(f.geometry)

// Douglas-Peucker num anel fechado.
function simplificar(pts, tol) {
  if (pts.length < 4) return pts
  const d2 = (p, a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1]
    const t = dx || dy ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))) : 0
    const x = a[0] + t * dx - p[0], y = a[1] + t * dy - p[1]
    return x * x + y * y
  }
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1
  const pilha = [[0, pts.length - 1]]
  while (pilha.length) {
    const [i, j] = pilha.pop()
    let max = 0, k = -1
    for (let m = i + 1; m < j; m++) { const d = d2(pts[m], pts[i], pts[j]); if (d > max) { max = d; k = m } }
    if (max > tol * tol) { keep[k] = 1; pilha.push([i, k], [k, j]) }
  }
  return pts.filter((_, i) => keep[i])
}
const anel = (r) => simplificar(r.map(([x, y]) => [arred(x), arred(y)]), TOL)
const contornos = (g) => polys(g).map((p) => p.map(anel).filter((r) => r.length >= 4)).filter((p) => p[0]?.length >= 4)

// Cidade do quiz -> município que a contém.
const brasil = JSON.parse(fs.readFileSync(path.join(RAIZ, 'src/data/estadosAmerica/BR.json'), 'utf8'))
const achados = {}
const indice = {}
const sem = []
for (const e of brasil.estados) {
  for (const c of e.cidades) {
    const hit = feats.find((f) => c.lon >= f.bb[0] && c.lon <= f.bb[2] && c.lat >= f.bb[1] && c.lat <= f.bb[3] && contem(f.geometry, c.lon, c.lat))
    if (!hit) { sem.push(`${e.nome}: ${c.nome}`); continue }
    achados[hit.properties.CD_MUN] = true
    indice[e.id] ??= hit.properties.SIGLA_UF
  }
}
if (sem.length) throw new Error(`Cidades sem município: ${sem.join('; ')}`)

// Município com 2+ cidades do quiz e bairros do IBGE (ex.: Rio): sai o contorno do município e entram os bairros.
const porMuni = {}
for (const e of brasil.estados) for (const c of e.cidades) {
  const hit = feats.find((f) => c.lon >= f.bb[0] && c.lon <= f.bb[2] && c.lat >= f.bb[1] && c.lat <= f.bb[3] && contem(f.geometry, c.lon, c.lat))
  porMuni[hit.properties.CD_MUN] = (porMuni[hit.properties.CD_MUN] ?? 0) + 1
}
const bairros = {}
if (ARQUIVO_BAIRROS) {
  const sb = await shapefile.open(ARQUIVO_BAIRROS, ARQUIVO_BAIRROS.replace(/\.shp$/, '.dbf'))
  for (let r = await sb.read(); !r.done; r = await sb.read()) (bairros[r.value.properties.CD_MUN] ??= []).push(r.value)
}
const trocados = Object.keys(porMuni).filter((m) => porMuni[m] >= 2 && bairros[m])

// Municípios sem bairros do IBGE mas com limites oficiais das subdivisões (DF: regiões administrativas, Geoportal SEDUH).
const SUBDIVISOES = { 5300108: path.join(RAIZ, 'data/fontes/df-regioes-administrativas/RA_DF.shp') }
const subdivisoes = {}
for (const [m, arq] of Object.entries(SUBDIVISOES)) {
  if (!porMuni[m] || porMuni[m] < 2 || bairros[m]) continue
  const sr = await shapefile.open(arq, arq.replace(/\.shp$/, '.dbf'))
  for (let r = await sr.read(); !r.done; r = await sr.read()) (subdivisoes[m] ??= []).push(r.value)
  trocados.push(m)
}
const ufDoMuni = Object.fromEntries(feats.map((f) => [f.properties.CD_MUN, f.properties.SIGLA_UF]))

// Um arquivo por UF, com todos os municípios dela; os usados pelo quiz vêm marcados (q: 1).
const porUF = {}
for (const f of feats) if (!trocados.includes(f.properties.CD_MUN)) (porUF[f.properties.SIGLA_UF] ??= []).push({ c: f.properties.CD_MUN, q: achados[f.properties.CD_MUN] ? 1 : 0, p: contornos(f.geometry) })
for (const m of trocados) for (const b of bairros[m] ?? []) (porUF[ufDoMuni[m]] ??= []).push({ c: b.properties.CD_BAIRRO, q: 0, p: contornos(b.geometry), m })
for (const m of Object.keys(subdivisoes)) for (const s of subdivisoes[m]) (porUF[ufDoMuni[m]] ??= []).push({ c: `ra:${s.properties.ra_num ?? s.properties.num_ra}`, q: 0, p: contornos(reprojetar(s.geometry)) })
const pasta = path.join(RAIZ, 'src/data/municipiosBR')
fs.mkdirSync(pasta, { recursive: true })
for (const f of fs.readdirSync(pasta)) fs.rmSync(path.join(pasta, f))
for (const [uf, municipios] of Object.entries(porUF).sort()) {
  fs.writeFileSync(path.join(pasta, `${uf}.json`), JSON.stringify({ uf, fonte: 'IBGE, Malhas municipais 2024 e bairros do Censo 2022 (BR_Bairros_CD2022)', municipios }))
}
fs.writeFileSync(path.join(pasta, 'indice.json'), JSON.stringify(indice, null, 1))
console.log('UFs', Object.keys(porUF).length, 'cidades ligadas', Object.keys(achados).length)
