// Ilhas com nome de um país: node scripts/dados/baixar-ilhas.mjs CA
// Nomes, caixa e código da Wikidata: OpenStreetMap (ODbL), pela Overpass. Nomes nos idiomas do app: Wikidata (CC0).
// Contornos das ilhas de 3 a 100 km: OpenStreetMap, com um ponto a cada 30 m ou mais. As maiores usam o Natural Earth.
// Salva em data/fontes/ilhas/ e não baixa de novo o que já está lá. Devagar de propósito: os dois são serviços públicos.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'

const pais = process.argv[2]
const PASTA = 'data/fontes/ilhas'
const AGENTE = { 'User-Agent': 'geo-research/1.0' }
// Só pergunta à Wikidata das ilhas deste tamanho para cima (lado maior, em km).
const MENOR = 3
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
mkdirSync(PASTA, { recursive: true })

const lado = ([a, b, c, d]) => Math.max((c - a) * 111.2 * Math.cos(((b + d) / 2) * (Math.PI / 180)), (d - b) * 111.2)

// Streymoy, a maior das Ilhas Faroé, está cadastrada como cais, não como ilha.
const A_MAIS = { FO: 'relation(1423026);' }
async function daFonte(tipo, arquivo) {
  if (existsSync(arquivo)) return
  const data = `[out:json][timeout:100];area["ISO3166-1"="${pais}"]->.a;(way["place"="${tipo}"]["name"](area.a);relation["place"="${tipo}"]["name"](area.a);${tipo === 'island' ? (A_MAIS[pais] ?? '') : ''});out tags bb;`
  const r = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', headers: AGENTE, body: new URLSearchParams({ data }) })
  if (!r.ok) throw new Error(`Overpass: ${r.status}`)
  const grau = (n) => Math.round(n * 1e4) / 1e4
  const linhas = (await r.json()).elements.filter(({ bounds: b }) => tipo === 'island' || lado([b.minlon, b.minlat, b.maxlon, b.maxlat]) >= MENOR).map(({ type, id, bounds: b, tags: t }) => JSON.stringify({
    id: type[0] + id, b: [b.minlon, b.minlat, b.maxlon, b.maxlat].map(grau), nome: t.name, en: t['name:en'], fr: t['name:fr'], pt: t['name:pt'], q: t.wikidata,
    // O nome local em letras latinas, quando a fonte traz.
    lat: t.int_name ?? t['name:el-Latn'] ?? t['name:ja-Latn'] ?? t['name:ja_rm'] ?? t['name:ko-Latn'] ?? t['name:zh-Latn-pinyin'] ?? t['name:zh_pinyin'] ?? t['name:th-Latn'],
  }))
  writeFileSync(arquivo, `[\n${linhas.join(',\n')}\n]\n`)
}
const ARQUIVOS = [`${PASTA}/osm-${pais}.json`, `${PASTA}/ilhotas-${pais}.json`]
await daFonte('island', ARQUIVOS[0])
// A fonte chama de ilhota algumas ilhas grandes (Sainte-Marie, em Madagascar, 45 km). Só com --pontos, pelo mesmo motivo de baixo.
if (process.argv.includes('--pontos')) await daFonte('islet', ARQUIVOS[1])
const ilhas = ARQUIVOS.filter((f) => existsSync(f)).flatMap((f) => JSON.parse(readFileSync(f, 'utf8')))

// Ilhas que a fonte guarda só como ponto com nome (Ilha do Sal). Só com --pontos: país já publicado não ganha ilha no meio de uma parte.
const arquivoPontos = `${PASTA}/pontos-${pais}.json`
if (process.argv.includes('--pontos') && !existsSync(arquivoPontos)) {
  const data = `[out:json][timeout:100];area["ISO3166-1"="${pais}"]->.a;node["place"="island"]["name"](area.a);out;`
  const r = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', headers: AGENTE, body: new URLSearchParams({ data }) })
  if (!r.ok) throw new Error(`Overpass: ${r.status}`)
  const linhas = (await r.json()).elements.map(({ id, lon, lat, tags: t }) => JSON.stringify({ id: `n${id}`, p: [lon, lat], nome: t.name, en: t['name:en'], fr: t['name:fr'], pt: t['name:pt'], q: t.wikidata, lat: t.int_name }))
  writeFileSync(arquivoPontos, `[\n${linhas.join(',\n')}\n]\n`)
}
const pontos = existsSync(arquivoPontos) ? JSON.parse(readFileSync(arquivoPontos, 'utf8')) : []

const saida = `${PASTA}/wikidata-nomes-${pais}.json`
const nomes = existsSync(saida) ? JSON.parse(readFileSync(saida, 'utf8')) : {}
const faltam = [...new Set(ilhas.filter((i) => /^Q\d+$/.test(i.q) && lado(i.b) >= MENOR).map((i) => i.q)), ...pontos.map((i) => i.q).filter((q) => /^Q\d+$/.test(q)), ...({ IT: ['Q1460'], KI: ['Q867325', 'Q1059275', 'Q304887', 'Q909758', 'Q318801', 'Q909742'], TC: ['Q1814473'], CR: ['Q215081'] }[pais] ?? [])].filter((q) => !nomes[q])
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

// Junta os trechos da relação em anéis fechados. Trecho que não fecha deixa a ilha de fora: contorno pela metade não é contorno.
function aneis(trechos) {
  const prontos = []
  const soltos = trechos.map((t) => [...t])
  const igual = (a, b) => a[0] === b[0] && a[1] === b[1]
  while (soltos.length) {
    const anel = soltos.pop()
    while (!igual(anel[0], anel.at(-1))) {
      const i = soltos.findIndex((t) => igual(t[0], anel.at(-1)) || igual(t.at(-1), anel.at(-1)))
      if (i < 0) return undefined
      const [t] = soltos.splice(i, 1)
      anel.push(...(igual(t[0], anel.at(-1)) ? t : t.reverse()).slice(1))
    }
    if (anel.length > 3) prontos.push(anel)
  }
  return prontos.length ? prontos : undefined
}
// Douglas-Peucker em anel fechado: corta em dois no ponto mais longe do começo.
const TOLERANCIA = 0.0003
function leve(anel) {
  const cos = Math.cos(anel[0][1] * (Math.PI / 180))
  const fica = new Set([0, anel.length - 1])
  const partir = (a, b) => {
    const [[x0, y0], [x1, y1]] = [anel[a], anel[b]]
    const [dx, dy] = [(x1 - x0) * cos, y1 - y0]
    const tam = Math.hypot(dx, dy)
    let m = { d: 0 }
    for (let i = a + 1; i < b; i++) {
      const [px, py] = [(anel[i][0] - x0) * cos, anel[i][1] - y0]
      const t = tam ? Math.max(0, Math.min(1, (px * dx + py * dy) / tam ** 2)) : 0
      const d = Math.hypot(px - t * dx, py - t * dy)
      if (d > m.d) m = { d, i }
    }
    if (m.d <= TOLERANCIA && fica.size > 2) return
    if (m.i === undefined) return
    fica.add(m.i)
    partir(a, m.i)
    partir(m.i, b)
  }
  partir(0, anel.length - 1)
  return [...fica].sort((a, b) => a - b).map((i) => anel[i].map((v) => Math.round(v * 1e5) / 1e5))
}
const guardados = `${PASTA}/contornos-${pais}.json`
const contornos = existsSync(guardados) ? JSON.parse(readFileSync(guardados, 'utf8')) : {}
const semContorno = ilhas.filter((i) => lado(i.b) >= 3 && lado(i.b) < 100 && !(i.id in contornos)).map((i) => i.id)
for (let i = 0; i < semContorno.length; i += 200) {
  const ids = semContorno.slice(i, i + 200)
  const de = (t) => ids.filter((x) => x[0] === t).map((x) => x.slice(1)).join(',')
  const data = `[out:json][timeout:100];(${de('w') && `way(id:${de('w')});`}${de('r') && `relation(id:${de('r')});`});out geom;`
  let r
  for (const pausa of [0, 30, 60]) {
    await espera(pausa * 1000)
    r = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', headers: AGENTE, body: new URLSearchParams({ data }) })
    if (r.status !== 429 && r.status !== 504) break
  }
  if (!r.ok) throw new Error(`Overpass: ${r.status}; rode de novo mais tarde, o que veio está salvo`)
  const { elements, remark } = await r.json()
  if (remark) throw new Error(`Overpass: ${remark}`)
  const xy = (g) => g.map((p) => [p.lon, p.lat])
  for (const e of elements) {
    const trechos = e.type === 'way' ? [xy(e.geometry)] : e.members.filter((m) => m.type === 'way' && m.role !== 'inner').map((m) => xy(m.geometry))
    // null: veio sem contorno fechado; não pede de novo.
    contornos[e.type[0] + e.id] = aneis(trechos)?.map(leve).filter((a) => a.length > 3) ?? null
  }
  for (const id of ids) contornos[id] ??= null
  writeFileSync(guardados, `{\n${Object.entries(contornos).map(([k, v]) => `${JSON.stringify(k)}:${JSON.stringify(v)}`).join(',\n')}\n}\n`)
  console.log(Math.min(i + 200, semContorno.length), 'de', semContorno.length)
  await espera(8000)
}
console.log(pais, Object.values(contornos).filter(Boolean).length, 'contornos,', Object.values(contornos).filter((v) => !v).length, 'sem contorno fechado')
console.log(pais, ilhas.length, 'ilhas com contorno;', Object.keys(nomes).length, 'com nomes na Wikidata')
