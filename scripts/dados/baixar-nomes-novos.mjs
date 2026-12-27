// Busca na Wikidata (CC0) os nomes de estados, capitais, cidades e lugares nos idiomas de src/i18n/textos.
// Grava data/fontes/wikidata-nomes-novos.json: { alvos: [grupo, chave, inglês do app, item, conjunto], rotulos: { item: { idioma: nome } } }.
// Os códigos (Q...) vêm das fontes que o projeto já guarda. Só o que falta é consultado. Uso: node scripts/dados/baixar-nomes-novos.mjs
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'

const ler = (f) => JSON.parse(readFileSync(f, 'utf8'))
const dado = (f) => ler(`src/data/${f}.json`)
const fonte = (f) => ler(`data/fontes/${f}.json`)
const SAIDA = 'data/fontes/wikidata-nomes-novos.json'
const IDIOMAS = readdirSync('src/i18n/textos').map((f) => f.slice(0, -4)).filter((l) => l !== 'en')
// Chinês: os caracteres simplificados vêm antes; o rótulo geral mistura os dois.
const CODIGOS = { zh: ['zh-hans', 'zh-cn', 'zh'], sr: ['sr-ec', 'sr-cyrl', 'sr'], nb: ['nb', 'no'], be: ['be'] }
const CABECALHO = { 'User-Agent': 'quiz-build-script/1.0 (offline data generation)' }
const espera = (ms) => new Promise((ok) => setTimeout(ok, ms))
async function pedir(url, opcoes = {}) {
  for (let t = 0; t < 6; t++) {
    const r = await fetch(url, { ...opcoes, headers: { ...CABECALHO, ...opcoes.headers } })
    if (r.ok) return r.json()
    await espera(1000 * Number(r.headers.get('retry-after') ?? 10 * (t + 1)))
  }
  throw new Error('sem resposta: ' + url.slice(0, 90))
}
const sparql = async (query) => (await pedir('https://query.wikidata.org/sparql?format=json', { method: 'POST', body: new URLSearchParams({ query }) })).results.bindings
const q = (b) => b.value.split('/').pop()

const antes = existsSync(SAIDA) ? ler(SAIDA) : { rotulos: {} }
const alvos = []
const sem = {}
const por = (grupo, chave, en, item, conjunto) => { if (item && en) alvos.push([grupo, chave, en, item, conjunto]); else (sem[conjunto.replace(/ .*/, '')] ??= []).push(chave) }
const textos = (v) => (typeof v === 'string' ? JSON.parse(v) : v)

// Estados e as capitais deles, pelo código da Natural Earth (ou FIPS, nos EUA).
const ne = ler('data/fontes/ne_10m_admin_1_states_provinces.geojson').features.map((f) => f.properties)
const porChave = new Map([...ne.map((p) => [p.adm1_code, p.wikidataid]), ...ne.filter((p) => p.fips).map((p) => [p.fips.replace('US', ''), p.wikidataid])])
const conferidos = fonte('wikidata-estados-conferidos')
const regioes = fonte('wikidata-regioes')
const itemDe = (id) => conferidos[id]?.wikidataid ?? regioes[id]?.q ?? porChave.get(id)
const paisDe = (id) => (/^\d/.test(id) ? 'US' : id.slice(0, id.includes('-R-') ? 2 : 3))
for (const [id, n] of Object.entries(dado('estadosAmericaNomes'))) por('estados', id, textos(n).en, itemDe(id), `estados ${paisDe(id)}`)
for (const [id, en] of Object.entries(dado('estadosEua'))) por('estados', id, en, itemDe(id), 'estados US')
const p36 = fonte('wikidata-idiomas-p36')
// A fonte guardada não tem as capitais dos EUA.
const eua = Object.keys(dado('estadosEua')).map((id) => porChave.get(id))
for (const b of await sparql(`SELECT ?e ?c WHERE { VALUES ?e { ${eua.map((x) => `wd:${x}`).join(' ')} } ?e wdt:P36 ?c }`)) p36[q(b.e)] = [q(b.c)]
for (const [id, n] of Object.entries(dado('capitaisEstados'))) {
  const c = p36[itemDe(id)] ?? []
  por('capitais', id, textos(n).en, c.length === 1 ? c[0] : undefined, `capitais ${paisDe(id)}`)
}

// Capitais dos países: a que tem no Wikidata o mesmo nome em inglês do app; sendo uma só dos dois lados, vale direto.
const capPais = {}
for (const b of await sparql('SELECT DISTINCT ?iso ?cap ?en WHERE { ?c wdt:P297 ?iso ; p:P36 ?st . ?st ps:P36 ?cap . FILTER NOT EXISTS { ?st pq:P582 ?fim } FILTER NOT EXISTS { ?st wikibase:rank wikibase:DeprecatedRank } ?cap rdfs:label ?en . FILTER(LANG(?en) = "en") }')) (capPais[b.iso.value] ??= {})[q(b.cap)] = b.en.value
const plano = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/[’']/g, '').toLowerCase()
for (const [iso, v] of Object.entries(dado('capitaisIdiomas'))) {
  const [nomes, achadas] = [textos(v).en, Object.entries(capPais[iso] ?? {})]
  for (const en of nomes) por('nomes', en, en, (achadas.find(([, n]) => plano(n) === plano(en)) ?? (nomes.length === 1 && achadas.length === 1 ? achadas[0] : []))[0], 'capitaisPaises')
}

// Relevo, mares e ilhas: o código que a Natural Earth dá, achado pelo nome em inglês.
const porNome = {}
for (const f of ['ne_10m_geography_regions_polys', 'ne_10m_lakes', 'ne_50m_geography_marine_polys'])
  for (const { properties: p } of ler(`data/fontes/${f}.geojson`).features) for (const n of [p.NAME_EN, p.name_en, p.NAME, p.name]) if (n && (p.WIKIDATAID || p.wikidataid)) (porNome[plano(n)] ??= new Set()).add(p.WIKIDATAID || p.wikidataid)
const relevo = fonte('wikidata-relevo')
for (const [item, r] of Object.entries(relevo)) if (r.en) (porNome[plano(r.en)] ??= new Set()).add(item)
for (const [conjunto, lista] of [...Object.entries(dado('lugares')), ...Object.entries(dado('fisica'))]) for (const x of lista) {
  const c = [...(porNome[plano(x.en)] ?? [])]
  por('nomes', x.en, x.en, c.length === 1 ? c[0] : undefined, conjunto)
}
for (const [f, conjunto] of [['rios', 'rios'], ['pontos', 'pontos'], ['ilhasCaribe', 'caribe'], ['ilhasPacifico', 'pacifico'], ['ilhasGregas', 'gregas']]) for (const x of dado(f)) {
  const en = f === 'rios' || f === 'pontos' ? (dado('nomesLugares')[x.id]?.en ?? x.en) : x.en
  por('nomes', en, en, x.id.replace(/^.*-/, ''), conjunto)
}
const cidades = fonte('wikidata-maiores-cidades')
for (const c of dado('maioresCidades')) por('nomes', c.nomes.en, c.nomes.en, Object.entries(cidades[c.id] ?? {}).sort(([, a], [, b]) => Object.keys(b).length - Object.keys(a).length)[0]?.[0], 'maiores')
const vulcoes = fonte('wikidata-nomes-vulcoes').itens
for (const v of dado('vulcoes')) {
  const itens = Object.entries(vulcoes[v.id] ?? {})
  por('nomes', v.nome, v.nome, (itens.length === 1 ? itens[0] : itens.find(([, n]) => n.en && plano(n.en).replace(/^mount | \(.*/g, '') === plano(v.nome)))?.[0], 'vulcoes')
}
const picos = fonte('wikidata-lote3/nomes-picos').picos
for (const [pt, n] of Object.entries(dado('nomesPicos'))) por('nomes', n.en, n.en, picos.find((p) => Object.values(p.nomes).includes(pt) && (!n.en || p.nomes.en?.toLowerCase() === n.en.toLowerCase()))?.item, 'picos')
const vias = fonte('wikidata-lote3/nomes-vias')
const fixos = Object.fromEntries([...readFileSync('scripts/dados/build-nomes-vias.mjs', 'utf8').matchAll(/['"]?([^'",{]+?)['"]?: '(Q\d+)'/g)].map((m) => [m[1].trim(), m[2]]))
for (const [pt, n] of Object.entries(dado('nomesVias'))) por('nomes', n.en ?? pt, n.en ?? pt, vias.achados.filter((a) => a.nome === pt).sort((a, b) => b.paginas - a.paginas)[0]?.id ?? fixos[pt], 'vias')
const simbolos = fonte('wikidata-simbolos').itens
const semPar = new Set(readFileSync('scripts/dados/build-nomes-simbolos.mjs', 'utf8').match(/SEM_PAR = new Set\(\[([\s\S]*?)\]\)/)[1].match(/'[^']+'/g).map((s) => s.slice(1, -1)))
for (const [, n] of Object.entries(dado('nomesSimbolos'))) por('nomes', n.en, n.en, semPar.has(n.en) ? undefined : simbolos[n.en?.replace(/ \(.*\)$/, '')]?.id, 'simbolos')

// Línguas e moedas: só completam o que o CLDR não traz.
const lingua = Object.fromEntries(fonte('wikidata-idiomas-oficiais').registros.flatMap((r) => (r.codigos.length === 1 ? [[r.codigos[0], r.item]] : [])))
for (const [c, x] of Object.entries(fonte('wikidata-nomes-linguas').linguas)) lingua[c] = x.item
for (const [c, n] of Object.entries(dado('nomesLinguas'))) por('completar', n.en, n.en, lingua[c], 'linguas')
const moeda = {}
for (const b of await sparql(`SELECT ?c ?m (COUNT(?s) AS ?n) WHERE { VALUES ?c { ${Object.keys(dado('nomesMoedas')).map((c) => `"${c}"`).join(' ')} } ?m wdt:P498 ?c . ?s schema:about ?m } GROUP BY ?c ?m ORDER BY ?n`)) moeda[b.c.value] = q(b.m)
for (const [c, n] of Object.entries(dado('nomesMoedas'))) por('completar', n.en, n.en, moeda[c], 'moedas')

for (const [c, l] of Object.entries(sem)) console.log('sem código', c, l.length, l.slice(0, 12).join(' | '))
const rotulos = antes.rotulos
const faltam = [...new Set(alvos.map((a) => a[3]))].filter((i) => !rotulos[i])
console.log(alvos.length, 'nomes;', faltam.length, 'itens a consultar')
const guardar = () => writeFileSync(SAIDA, `{"consultadoEm":"${new Date().toISOString().slice(0, 10)}","alvos":[\n${alvos.map((a) => JSON.stringify(a)).join(',\n')}\n],"rotulos":{\n${Object.entries(rotulos).map(([i, r]) => `${JSON.stringify(i)}:${JSON.stringify(r)}`).join(',\n')}\n}}\n`)
for (let i = 0; i < faltam.length; i += 50) {
  const lote = faltam.slice(i, i + 50)
  const { entities, error } = await pedir(`https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=labels&maxlag=5&ids=${lote.join('|')}`)
  if (error) { console.log(error.code); await espera(8000); i -= 50; continue }
  for (const [id, e] of Object.entries(entities)) rotulos[e.redirects?.from ?? id] = Object.fromEntries(['en', ...IDIOMAS].flatMap((l) => { const v = (CODIGOS[l] ?? [l]).map((c) => e.labels?.[c]?.value).find(Boolean); return v ? [[l, v]] : [] }))
  if (i % 1000 === 0) { guardar(); console.log(i) }
  await espera(1500)
}
guardar()
console.log('pronto', Object.keys(rotulos).length)
