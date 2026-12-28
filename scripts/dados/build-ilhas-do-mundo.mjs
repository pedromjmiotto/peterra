// Quizzes de clicar ilha por ilha: node scripts/dados/build-ilhas-do-mundo.mjs CA → src/data/ilhas/CA.json
// Nome: OpenStreetMap (ODbL) e Wikidata (CC0), de baixar-ilhas.mjs. Contorno: Natural Earth 10m (domínio público), o mesmo do resto do mapa.
// Quando a caixa da ilha no OpenStreetMap casa com a de um pedaço de terra do Natural Earth, vale o contorno dele. As outras, de 3 km ou mais, usam o do OpenStreetMap.
// Ficam de fora as que caem dentro da terra do mapa (lago e rio): o mapa não desenha a água em volta.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { topology } from 'topojson-server'
import { romanizar } from './coreano.mjs'
import { costurarNaLinhaDeData } from './linhaDeData.mjs'
import { romanizarRusso, semOstrov } from './russo.mjs'

const pais = process.argv[2]
const ler = (f) => JSON.parse(readFileSync(f, 'utf8'))
const POR_PARTE = 25
// Quanto as duas caixas têm em comum. Abaixo disto, há troca com a ilha do lado.
const IGUAL = 0.6
// Parte com menos que isto não vira quiz: a ilha fica no mapa até haver companhia.
// Os países da versão 0.130.0 já têm a numeração publicada: ficam como estão.
const PUBLICADOS_ANTES = 'AE AR AU BD BH BR BS BZ CA CL CN CO CU CV DE DK EC EE EG ER ES FI FJ FM FR GB GR GW HN HR ID IE IN IR IS IT JP KH KM KR LK MG MH MM MV MX MY MZ NI NL NO NZ PA PG PH PT PW SA SB SC SE TH TO TR TT TZ US VC VE VN VU YE'
const MENOR_PARTE = 4
// Províncias com poucas ilhas, juntas num quiz só.
const JUNTAS = {
  CA: [['CAN-685', 'CAN-684', 'CAN-687'], ['CAN-635', 'CAN-636']],
  // Escócia com a Irlanda do Norte; Inglaterra com Gales.
  GB: [['GB-R-Highlands and Islands', 'GB-R-Northern Ireland', 'GB-R-South Western'], ['GB-R-South West', 'GB-R-South East', 'GB-R-East Wales', 'GB-R-North West', 'GB-R-North East', 'GB-R-East']],
  // Mar Vermelho do sul e do norte. As duas ilhas do Golfo ficam só no mapa.
  SA: [['SAU-887', 'SAU-888'], ['SAU-848']],
  // Rotuma, a 500 km do resto, só no mapa.
  FJ: [['FJI-2619'], ['FJI-2620'], ['FJI-2618', 'FJI-2617']],
  // Raoul, nas Kermadec, fica a 1000 km de tudo: só no mapa.
  NZ: [['NZL-5468', 'NZL-3399'], ['NZL-3401', 'NZL-5469', 'NZL-3403', 'NZL-3406'], ['NZL-3408', 'NZL-5480'], ['NZL-5479', 'NZL-5478', 'NZL-5470', 'NZL-5477'], ['NZL-3398', 'NZL-3404', 'NZL-5476']],
}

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

const paises = ler('data/fontes/ne_10m_admin_0_countries.geojson').features
const dono = paises.find((f) => f.properties.ISO_A2_EH === pais)
// País que passa da linha de data (Fiji, Nova Zelândia): longitudes seguidas, até 190, como nos estados dele.
// A Antártida dá a volta no polo: o contorno dela já vem aberto na linha, e costurado ganharia um risco de ponta a ponta.
if (pais !== 'AQ') costurarNaLinhaDeData([dono.geometry])
const cruza = poligonos(dono.geometry).some(([anel]) => anel.some(([x]) => x > 180))
// Estados Unidos: só a ponta das Aleutas passa da linha. Ela vai para o lado das outras (até -188), e o país fica junto do Canadá.
const paraOeste = pais === 'US'
if (paraOeste) dono.geometry.coordinates = poligonos(dono.geometry).map((p) => p.map((anel) => anel.map(([x, y]) => [x - 360, y])))
const seguir = ([x, ...resto]) => [paraOeste ? (x > 0 && resto[0] > 40 ? x - 360 : x) : cruza && x < 0 ? x + 360 : x, ...resto]
// Territórios que entram com o país, cada um com o seu lugar no menu.
const TERRITORIOS = { FR: ['GP', 'MQ', 'GF', 'RE', 'YT', 'NC', 'PF', 'WF', 'PM', 'BL', 'MF', 'TF'], CN: ['HK', 'MO'], US: ['PR', 'VI', 'GU', 'MP', 'AS'] }[pais] ?? []
const terra = paises.filter((f) => f === dono || TERRITORIOS.includes(f.properties.ISO_A2_EH)).flatMap((f) => poligonos(f.geometry))
// Ilha dividida entre países (Bornéu, Nova Guiné, Timor): o pedaço do país e os vizinhos que têm pontos da fronteira em comum com ele.
const vizinhas = paises.filter((f) => f !== dono && !TERRITORIOS.includes(f.properties.ISO_A2_EH)).flatMap((f) => poligonos(f.geometry)).map((p) => ({ p, c: caixa(p) }))
const inteira = terra.map((t) => {
  const pontos = new Set(t[0].map(String))
  const c = caixa(t)
  return [t, ...vizinhas.filter((v) => v.c[0] <= c[2] && v.c[2] >= c[0] && v.c[1] <= c[3] && v.c[3] >= c[1] && v.p[0].filter((q) => pontos.has(String(q))).length > 1).map((v) => v.p)]
})
const caixas = inteira.map((ps) => caixa([ps.flatMap((p) => p[0])]))
// Os estados americanos ficam em outro formato no jogo, com o número do governo ("US-02" é o Alasca).
const estados = (pais === 'US'
  ? ler('data/fontes/ne_10m_admin_1_states_provinces.geojson').features.filter((f) => f.properties.adm0_a3 === 'USA').map((f) => ({ id: f.properties.fips.replace(/^US/, 'US-'), g: f.geometry }))
  // Sem estados no jogo (Groenlândia, Ilhas Faroé), ou com um só e sem nome (Kiribati): o país inteiro é um lugar só.
  : pais === 'KI' || !existsSync(`src/data/estadosAmerica/${pais}.json`) ? [{ id: pais, g: dono.geometry }]
  : ler(`src/data/estadosAmerica/${pais}.json`).estados.map((e) => ({ id: e.id, g: e.geo.geometry }))
).flatMap((e) => poligonos(e.g).map((p) => p.map((anel) => anel.map(seguir))).map((p) => ({ id: e.id, c: caixa(p), anel: p[0] })))
if (TERRITORIOS.length) for (const f of ler('data/fontes/ne_10m_admin_1_states_provinces.geojson').features) {
  // Os departamentos de fora da Europa vêm com o código da França.
  const a = { GUF: 'GF', GLP: 'GP', MTQ: 'MQ', REU: 'RE', MYT: 'YT', HKG: 'HK', MAC: 'MO', PYF: 'PF', NCL: 'NC', ATF: 'TF', WLF: 'WF', SPM: 'PM', BLM: 'BL', MAF: 'MF', PRI: 'PR', VIR: 'VI', GUM: 'GU', MNP: 'MP', ASM: 'AS' }[f.properties.gu_a3]
  if (a) estados.push(...poligonos(f.geometry).map((p) => ({ id: a, c: caixa(p), anel: p[0] })))
}
const caixasEstados = estados.map((e) => e.c)

const rotulos = ler(`data/fontes/ilhas/wikidata-nomes-${pais}.json`)
const IDIOMAS = [...readdirSync('src/i18n').filter((f) => /^[a-z]{2,3}\.ts$/.test(f)), ...readdirSync('src/i18n/textos')].map((f) => f.split('.')[0])
const latino = (n) => !/[^\u0000-\u024f\u1e00-\u1eff\u2010-\u2019ʻʼ]/.test(n)
const limpo = (n) => n?.replace(/^Category:/, '').split(';')[0].split('/').at(-1).replace(/\s*\([^)]*\)( ?, .*)?$/, '').replace(/ National Park$/, '').replace(/ island$/, ' Island').replace(/^ilha /, 'Ilha ').replace(/^Ilha (?!d[aeo]s? )(\p{Ll})/u, (_, l) => `Ilha ${l.toUpperCase()}`).trim()
// "ᕿᑭᖅᑖᓗᒃ - Baffin Island - Île de Baffin": fica a parte em letras latinas, a inglesa primeiro.
const nomeLocal = (n) => {
  const partes = n.split(/ [-/] /).map((p) => p.replace(/^[^\u0000-\u024f]+/, '').trim()).filter((p) => p && latino(p))
  return partes.find((p) => /Island|Isle/.test(p)) ?? partes[0]
}
const GRUPO = /\b(Islands|Îles|Isles|Islets|Rocks|Group|Archipelago|Ilhas|Islas|Islotes|Cayos|Cays|Keys|Arquipélago|Archipiélago|Adaları)\b/

// Idioma de cada país: quem joga nele vê o nome como é escrito lá.
const LINGUA = { RU: 'ru', GR: 'el', JP: 'ja', PT: 'pt', IT: 'it', HR: 'hr', DK: 'da', EE: 'et', SE: 'sv', BR: 'pt', IE: 'ga', TR: 'tr', KR: 'ko', CL: 'es', CU: 'es', IS: 'is', DE: 'de', NL: 'nl', FR: 'fr', TH: 'th', MY: 'ms', VN: 'vi', CN: 'zh', MX: 'es', PA: 'es', AR: 'es', VE: 'es', HN: 'es', MM: 'my', MZ: 'pt', IR: 'fa', EG: 'ar', SA: 'ar', TZ: 'sw', GW: 'pt', EC: 'es', BD: 'bn', NI: 'es', CV: 'pt', AE: 'ar', YE: 'ar', CO: 'es', KM: 'fr', BH: 'ar' }
// Código da Wikidata errado ou pobre no OpenStreetMap. Sicília: a ilha tem poucos nomes, a região tem todos. Formentera: apontava para o conselho insular.
for (const n of Object.values(rotulos)) if (n.pt === 'Ilha Maly lyakhovsky') n.pt = 'Ilha Maly Lyakhovsky'; else if (n.pt === 'Store koldewey') n.pt = 'Store Koldewey'; else if (/^(Midt Caicos|Caicos (Sul|Oeste))$/.test(n.pt)) n.pt = n.en; else if (n.pt === 'Virgen Gorda') n.pt = 'Virgin Gorda'; else if (n.pt === 'Gronelândia') n.pt = 'Groenlândia'
Object.assign(rotulos, { Q4951156: { ...rotulos.Q1460, ...rotulos.Q4951156 }, Q8349974: rotulos.Q31916364 })
// Disputadas, fora até haver decisão: duas do Danúbio (Croácia e Sérvia) e a Ilha Brasileira (Brasil e Uruguai). Ilêt Jonc é da Guiana Francesa. Tanja, São Manoel e as do rio Amur e do Argun (China e Rússia), e as de Misiones e do Amazonas da Venezuela, do Equador e da Colômbia, são de rio, e só elas davam nome ao estado no menu. Península Viedma e Vahe Mu'omu'a (distrito de Tonga) não são ilhas.
// Estados Unidos: parques e reservas cadastrados como ilha, uma península e duas do rio Detroit. A reserva de Swains cobre o mar em volta.
// Conway (Fiji) é um recife a 450 km das outras: abria o mapa longe demais.
// Bogomerom (Nigéria) fica no lago Chade, a 700 km das outras, sem água desenhada em volta.
const FORA = new Set(['r5404995', 'r14903749', 'r18022650', 'r5180496', 'r8907714', 'r8818673', 'r10863921', 'r20665694', 'w587469820', 'r11591882', 'r17889377', 'w12569255', 'w16610253', 'w198508073', 'r2296541', 'r5467777', 'r5467778', 'r14385919', 'w69123690', 'w69124154', 'w50127673', 'w69907190', 'r18456233', 'w25093836', 'r4656804', 'w96759710', 'w96764493'])
// Do mar da China: Spratly, Paracel e Senkaku, reclamadas por vários países.
const DISPUTADAS = [[111, 7, 116.5, 12.5], [111, 15.5, 113, 17.5], [123.3, 25.6, 124.7, 26.1],
  // Taiwan, Kinmen, Matsu e Pratas, na lista da China. Ilhas Esparsas (França e Madagascar; Tromelin, França e Maurício).
  ...(pais === 'CN' ? [[119.2, 21.7, 122.2, 25.4], [118.1, 24.35, 118.55, 24.56], [119.8, 25.9, 120.6, 26.5], [116.5, 20.5, 117, 21]] : []),
  // Estados Unidos: ilhas sem moradores longe de todos os estados (Midway, Wake, Johnston, Howland, Baker, Jarvis, Palmyra) e Navassa, que o Haiti também reclama.
  ...(pais === 'US' ? [[-177.6, 28.1, -177.2, 28.4], [166.4, 19.1, 166.8, 19.5], [-169.7, 16.6, -169.4, 16.9], [-176.8, 0.1, -176.4, 0.9], [-160.2, -0.5, -159.9, -0.3], [-162.6, 5.7, -161.9, 6.6], [-75.1, 18.3, -74.9, 18.5]] : []),
  ...(pais === 'FR' ? [[39.5, -22.6, 40.6, -21.2], [42.6, -17.2, 42.8, -17], [47.1, -11.7, 47.5, -11.4], [54.4, -16, 54.6, -15.8]] : []),
  // Abu Musa e as duas Tunb: do Irã e dos Emirados.
  ...(pais === 'IR' ? [[54.9, 25.8, 55.1, 25.95], [55.1, 26.2, 55.4, 26.3]] : []),
  // Iturup, Kunashir, Shikotan e Habomai: da Rússia, reclamadas pelo Japão. Crimeia e Tuzla: da Ucrânia, ocupadas pela Rússia.
  ...(pais === 'RU' ? [[145.3, 43.2, 149, 45.6], [32.4, 44.3, 36.7, 46.2]] : []),
  // Triângulo de Halaib: do Egito e do Sudão.
  ...(pais === 'EG' ? [[35, 21.9, 37.2, 22.9]] : [])]
const disputada = ([a, b, c, d]) => DISPUTADAS.some(([w, s, e, n]) => (a + c) / 2 > w && (a + c) / 2 < e && (b + d) / 2 > s && (b + d) / 2 < n)
const semNome = []
const doMapa = ['osm', 'ilhotas'].map((n) => `data/fontes/ilhas/${n}-${pais}.json`).filter((f) => existsSync(f)).flatMap(ler)
const codigos = doMapa.filter((o) => lado(o.b) >= 3).map((o) => o.q)
const repetidos = new Set(codigos.filter((q, i) => q && codigos.indexOf(q) !== i))
const grandes = []
const usados = new Set()
const ilhas = []
const doOsm = []
// O desenho pede o anel de fora no sentido do relógio; o OpenStreetMap traz nos dois.
const horario = (anel) => (anel.reduce((s, [x, y], i) => { const [p, q] = anel.at(i - 1); return s + (x - p) * (y + q) }, 0) > 0 ? anel : anel.toReversed())
const contornos = Object.fromEntries(Object.entries(ler(`data/fontes/ilhas/contornos-${pais}.json`)).map(([id, aneis]) => [id, aneis?.map((anel) => anel.map(seguir))]))
// Ilha cortada pela linha (Taveuni): a caixa da fonte dá a volta ao mundo; vale a do contorno.
if (cruza) for (const o of doMapa) o.b = o.b[2] - o.b[0] > 180 && contornos[o.id] ? caixa([contornos[o.id].flat()]) : [seguir([o.b[0]])[0], o.b[1], seguir([o.b[2]])[0], o.b[3]]
// Do grupo, some o rochedo menor que isto, em km: no zoom máximo útil não passa de um ponto.
const MENOR_DO_GRUPO = 0.3
// Países em que o nome inglês da fonte é tradução ao pé da letra ("Archangel Island" é Isla Ángel de la Guarda): vale o nome de lá. Os já publicados ficam como estão.
const LOCAL_PRIMEIRO = new Set(['MX', 'PA', 'AR', 'VE', 'HN', 'MZ', 'GW', 'EC', 'NI', 'CV', 'CO'])
const dentroDe = ([x, y], anel) => anel.reduce((d, [a, b], i) => { const [p, q] = anel.at(i - 1); return b > y !== q > y && x < ((p - a) * (y - b)) / (q - b) + a ? !d : d }, false)
const naCaixa = ([x, y], [a, b, c, d]) => x >= a && x <= c && y >= b && y <= d
// Ilha que a fonte guarda só como ponto (Ilha do Sal): o contorno é o pedaço do Natural Earth em volta dele, se nenhuma outra ilha com nome estiver ali.
// O menor pedaço em volta.
const emVolta = (p) => terra.reduce((m, t, i) => (naCaixa(p, caixas[i]) && dentroDe(p, t[0]) && (m < 0 || lado(caixas[i]) < lado(caixas[m])) ? i : m), -1)
const PONTOS = `data/fontes/ilhas/pontos-${pais}.json`
const dosPontos = existsSync(PONTOS) ? ler(PONTOS).map((o) => ({ ...o, p: seguir(o.p) })).map((o) => ({ ...o, i: emVolta(o.p) })) : []
// Num país só de ilhas pequenas (Ilhas Cook), a maior também é ilha, não o continente em volta. -1: não há continente.
const maiorPedaco = caixas.reduce((m, c, i) => (area(c) > area(caixas[m]) ? i : m), 0)
const maior = !PUBLICADOS_ANTES.includes(pais) && lado(caixas[maiorPedaco]) < 41 ? -1 : maiorPedaco
for (const o of dosPontos) {
  if (o.i < 0 || o.i === maior || lado(caixas[o.i]) >= (pais === 'AQ' ? 500 : 300) || dosPontos.filter((x) => x.i === o.i).length > 1) continue
  // As da Wikidata (pontos-da-wikidata.mjs) já vêm uma por pedaço: a caixa da Ilha Alexandre cobre outras.
  if (doMapa.some((x) => x.id[0] !== 'Q' && (comum(x.b, caixas[o.i]) > 0.1 || naCaixa([(x.b[0] + x.b[2]) / 2, (x.b[1] + x.b[3]) / 2], caixas[o.i])))) continue
  doMapa.push({ ...o, b: caixas[o.i] })
  console.log('do ponto:', o.en ?? o.nome, Math.round(lado(caixas[o.i])), 'km')
}
// Atóis que o OpenStreetMap não traz como ilha com nome. Nome e coordenada: Wikidata (P625). O contorno é o maior pedaço do Natural Earth a até 20 km dela.
const ATOIS = { KI: [['Q867325', 'Butaritari', 172.826, 3.168], ['Q1059275', 'Nonouti', 174.333, -0.667], ['Q304887', 'Abaiang', 172.95, 1.833], ['Q909758', 'Marakei', 173.283, 2], ['Q318801', 'Abemama', 173.877, 0.4], ['Q909742', 'Maiana', 173, 0.917]], CR: [['Q215081', 'Isla del Coco', -87.0611, 5.5281]] }[pais] ?? []
for (const [q, nome, x, y] of ATOIS) {
  const perto = caixas.filter(([a, b, c, d]) => Math.hypot(Math.max(0, a - x, x - c), Math.max(0, b - y, y - d)) * 111.2 < 20).sort((a, b) => lado(b) - lado(a))
  if (!perto.length || doMapa.some((o) => comum(o.b, perto[0]) > 0.1)) throw new Error(`${nome}: sem contorno, ou já está na lista`)
  doMapa.push({ id: q, q, nome, b: perto[0] })
}
// Turcas e Caicos: o cadastro de East Caicos inclui South Caicos e as Ambergris. Fica só o pedaço maior, e South Caicos (coordenada da Wikidata) vira ilha.
if (pais === 'TC') {
  const aneis = contornos.r4022028
  const sul = aneis.find((a) => dentroDe([-71.518, 21.509], a))
  const leste = aneis.toSorted((a, b) => lado(caixa([b])) - lado(caixa([a])))[0]
  Object.assign(contornos, { r4022028: [leste], Q1814473: [sul] })
  doMapa.find((o) => o.id === 'r4022028').b = caixa([leste])
  doMapa.push({ id: 'Q1814473', q: 'Q1814473', nome: 'South Caicos', b: caixa([sul]) })
}
// Singapura: o contorno de Pulau Tekong vem com o nome do quartel que há nela; o ponto n12229020526, da mesma fonte, traz o da ilha.
if (pais === 'SG') Object.assign(doMapa.find((o) => o.id === 'r2270216'), { nome: 'Pulau Tekong', en: undefined })
for (const o of doMapa.sort((a, b) => lado(b.b) - lado(a.b))) {
  if (FORA.has(o.id) || disputada(o.b)) continue
  const doWikidata = rotulos[o.q] ?? {}
  // Na Coreia, os nomes em inglês da fonte são antigos ou trocados ("Montressar Island" é Cheongsando).
  // Na Terra de Francisco José os nomes são ingleses e alemães escritos em russo: passar de volta pela regra daria errado.
  const doRusso = pais === 'RU' && !(o.b[1] > 79.7 && o.b[0] > 44 && o.b[0] < 66) ? romanizarRusso(o.nome) : undefined
  const base = limpo([pais === 'KR' && romanizar(o.nome), LOCAL_PRIMEIRO.has(pais) && nomeLocal(o.nome), o.en, o.lat, nomeLocal(o.nome), doWikidata.en, doWikidata.mul, doRusso].map((n) => (n && pais === 'RU' ? semOstrov(n) : n)).find((n) => n && latino(n)))
  if (!base && lado(o.b) >= 3) semNome.push(o.nome)
  if (!base || !latino(base) || /^(The )?(Island|Île)$/.test(base)) continue
  // Código repetido em duas ilhas: os nomes são de uma delas só. Nora, na Eritreia: em alguns idiomas, o nome é o da vizinha Nahaleg.
  const r = ((pais === 'KR' && repetidos.has(o.q)) || o.id === 'r9611011' ? undefined : rotulos[o.q]) ?? {}
  const nomes = {}
  for (const l of IDIOMAS) {
    const n = limpo(l === 'pt' ? (r['pt-br'] ?? r.pt ?? o.pt) : (r[l] ?? (l === 'fr' ? o.fr : undefined)))
    // "Arquipélago de Chonos" numa ilha só é o nome do conjunto, não o dela.
    if (n && n !== base && (GRUPO.test(base) || !GRUPO.test(n))) nomes[l] = n
  }
  delete nomes.en
  const l = LINGUA[pais]
  if (l && limpo(o.nome) !== base && (!latino(o.nome) || !nomes[l])) nomes[l] = limpo(o.nome)
  const grupo = GRUPO.test(base)
  const { v, i } = grupo ? { v: 0 } : melhor(o.b, caixas)
  // Ilha grande não tem outra do mesmo tamanho ao lado para confundir: basta metade (Great Abaco, 0,57).
  if (v >= (lado(o.b) >= 100 ? 0.5 : IGUAL) && !usados.has(i)) {
    usados.add(i)
    ilhas.push({ base, nomes, formas: inteira[i], c: caixas[i], estado: estados[melhor(caixas[i], caixasEstados).i]?.id })
  } else if (!contornos[o.id] && lado(o.b) >= 3) grandes.push(`${base} ${Math.round(lado(o.b))} km (${v.toFixed(2)})`)
  else if (contornos[o.id]) doOsm.push({ base, nomes, grupo, formas: contornos[o.id].map((anel) => [horario(anel)]), c: o.b })
}

// O que é terra firme do mapa: o continente e as ilhas que já entraram. Pedaço do Natural Earth sem nome não conta, porque pode ser a própria ilha.
// Pedaço de 300 km ou mais que não é ilha do quiz é outro continente (Guiana Francesa).
const firme = [...(maior < 0 ? [] : [maior]), ...usados, ...caixas.keys().filter((i) => i !== maior && !usados.has(i) && lado(caixas[i]) >= 300)]
const amostra = (v, n) => v.filter((_, k) => k % Math.ceil(v.length / n) === 0)
const parte = (v, f) => v.filter(f).length / v.length
const cantos = estados.map((e) => ({ id: e.id, anel: e.anel }))
function estadoDe([x, y]) {
  const cos = Math.cos(y * (Math.PI / 180))
  let m = { d: Infinity }
  for (const { id, anel } of cantos) for (const [a, b] of anel) { const d = ((a - x) * cos) ** 2 + (b - y) ** 2; if (d < m.d) m = { d, id } }
  return m.id
}
const novas = []
// Primeiro as ilhas, depois os grupos: do grupo saem as que têm nome próprio.
for (const x of doOsm.sort((p, q) => p.grupo - q.grupo || lado(q.c) - lado(p.c))) {
  const jaTem = (c) => [...novas, ...ilhas].some((y) => !y.grupo && comum(c, y.c) > IGUAL)
  if (x.grupo) x.formas = x.formas.filter((f) => lado(caixa(f)) >= MENOR_DO_GRUPO && !jaTem(caixa(f)))
  else if (jaTem(x.c)) continue
  if (!x.formas.length) continue
  if (parte(amostra(x.formas.flat(2), 40), (p) => firme.some((i) => naCaixa(p, caixas[i]) && dentroDe(p, terra[i][0]))) >= 0.3) continue
  // Duas metades do mesmo grupo, cadastradas em separado: um item só.
  const irmao = x.grupo && novas.find((y) => y.grupo && y.base === x.base && lado([Math.min(x.c[0], y.c[0]), Math.min(x.c[1], y.c[1]), Math.max(x.c[2], y.c[2]), Math.max(x.c[3], y.c[3])]) < 60)
  if (irmao) irmao.formas.push(...x.formas.filter((f) => !irmao.formas.some((g) => comum(caixa(f), caixa(g)) > IGUAL)))
  else novas.push(x)
}
for (const x of novas) {
  if (x.grupo && x.formas.length < 2) continue
  x.c = caixa([x.formas.flat(2)])
  ilhas.push({ ...x, estado: estadoDe(x.formas[0][0][0]) })
}
for (const x of ilhas) x.km = lado(x.c)
ilhas.sort((a, b) => b.km - a.km)

// Na primeira parte de cada lugar, as maiores; o resto vai por região, para o mapa abrir perto. O nome não se repete numa parte, em idioma nenhum.
const LARGURA_KM = 450
const ISOLADA_KM = 1200
const ponto = ({ c: quina }) => { const [a, b, c, d] = quina.map((v) => v * (Math.PI / 180)); const [x, y] = [(a + c) / 2, (b + d) / 2]; return [Math.cos(y) * Math.cos(x), Math.cos(y) * Math.sin(x), Math.sin(y)].map((v) => v * 6371) }
// Lugares do menu. País de até 30 ilhas: um só (menos Moçambique, Equador, Arábia Saudita, Iêmen e Micronésia, espalhados demais para um mapa). Nos outros, por estado; o que tem poucas ilhas para um quiz se junta ao mais perto.
const LONGE_KM = 1500
function lugaresPorEstado() {
  if (ilhas.length <= 30 && !['MZ', 'EC', 'SA', 'FM', 'YE'].includes(pais)) return [[pais]]
  const grupos = [...Map.groupBy(ilhas, (x) => x.estado)].map(([e, lista]) => ({ estados: [e], pontos: lista.map(ponto), n: lista.length }))
  const longe = (g, h) => Math.min(...g.pontos.flatMap((p) => h.pontos.map((q) => Math.hypot(...p.map((v, k) => v - q[k])))))
  for (;;) {
    const g = grupos.toSorted((a, b) => a.n - b.n)[0]
    if (g.n >= MENOR_PARTE || grupos.length < 2) break
    grupos.splice(grupos.indexOf(g), 1)
    // Longe demais de todos (São Pedro e Miquelão): fica só no mapa.
    const perto = grupos.reduce((m, h) => { const d = longe(g, h); return d < m.d ? { d, h } : m }, { d: LONGE_KM }).h
    if (!perto) continue
    // O estado com mais ilhas dá o nome primeiro (e a bandeira e o código do quiz).
    perto.estados = g.n > perto.n ? [...g.estados, ...perto.estados] : [...perto.estados, ...g.estados]
    perto.pontos.push(...g.pontos)
    perto.n += g.n
  }
  return grupos.sort((a, b) => b.n - a.n).map((g) => g.estados)
}
// Colada a Macau, mas é de Zhuhai, em Guangdong.
for (const x of ilhas) if (x.base === 'Hengqin Island') x.estado = 'CHN-1180'
const LUGARES = JUNTAS[pais] ?? lugaresPorEstado()
for (const x of ilhas) x.lugar = LUGARES.find((j) => j.includes(x.estado)) ?? (LUGARES[0][0] === pais ? LUGARES[0] : [x.estado])
const nomesDe = (y) => [y.base, ...Object.values(y.nomes)].map((n) => n.toLowerCase())
const repete = (parte, x) => { const meus = new Set(nomesDe(x)); return parte.some((y) => nomesDe(y).some((n) => meus.has(n))) }
// Junta sempre os dois grupos mais próximos (pela ilha mais longe de cada um), enquanto couberem numa parte.
function porRegiao(lista) {
  const pontos = lista.map(ponto)
  const grupos = lista.map((x) => [x])
  // Distâncias entre grupos; nome repetido nunca se junta.
  const D = lista.map((x, i) => lista.map((y, j) => (i === j || repete([x], y) ? Infinity : Math.hypot(...pontos[i].map((v, k) => v - pontos[j][k])))))
  const juntar = (limite, vale) => {
    for (;;) {
      let m = { d: limite }
      for (let i = 0; i < grupos.length; i++) for (let j = i + 1; j < grupos.length; j++) {
        if (D[i][j] < m.d && grupos[i].length + grupos[j].length <= POR_PARTE && vale(grupos[i], grupos[j])) m = { d: D[i][j], i, j }
      }
      if (m.i === undefined) return
      grupos[m.i].push(...grupos.splice(m.j, 1)[0])
      D[m.i] = D[m.i].map((v, k) => Math.max(v, D[m.j][k]))
      D.splice(m.j, 1)
      for (const [k, l] of D.entries()) {
        l.splice(m.j, 1)
        l[m.i] = D[m.i][k]
      }
    }
  }
  juntar(LARGURA_KM, () => true)
  // Grupo pequeno demais para um quiz entra no mais perto, até o dobro da distância.
  juntar(2 * LARGURA_KM, (p, q) => Math.min(p.length, q.length) < MENOR_PARTE)
  // Antártida: poucas ilhas, longe umas das outras.
  if (pais === 'AQ') juntar(2500, (p, q) => Math.min(p.length, q.length) < MENOR_PARTE)
  return grupos.filter((p) => p.length >= MENOR_PARTE)
}
// Dois montes de ilhas miúdas longe um do outro (delta do Lena e o do Indigirka) viram dois quizzes, cada um aberto mais perto.
const largura = (l) => Math.max(...l.flatMap((x) => l.map((y) => Math.hypot(...ponto(x).map((v, k) => v - ponto(y)[k])))))
function dividir(p) {
  // No celular em pé, 520 pixels para a largura toda: metade das ilhas com 9 ou mais já está bom.
  if (PUBLICADOS_ANTES.includes(pais) || p.length < 2 * MENOR_PARTE || (p.toSorted((a, b) => a.km - b.km)[p.length >> 1].km / largura(p)) * 520 > 9) return [p]
  let grupos = p.map((x) => [x])
  const vao = (g, h) => Math.min(...g.flatMap((x) => h.map((y) => Math.hypot(...ponto(x).map((v, k) => v - ponto(y)[k])))))
  while (grupos.length > 2) {
    let m = { d: Infinity }
    for (let i = 0; i < grupos.length; i++) for (let j = 0; j < i; j++) { const d = vao(grupos[i], grupos[j]); if (d < m.d) m = { d, i, j } }
    grupos = [...grupos.filter((_, k) => k !== m.i && k !== m.j), [...grupos[m.i], ...grupos[m.j]]]
  }
  return grupos.every((g) => g.length >= MENOR_PARTE) ? grupos.flatMap(dividir) : [p]
}
function emPartes(todas) {
  // Em volta do continente inteiro, as maiores não cabem num mapa que abra perto: só por região.
  if (pais === 'AQ') return porRegiao(todas).map((p) => p.sort((a, b) => b.km - a.km)).sort((p, q) => q.length - p.length)
  const primeira = []
  // Sobrando menos que um quiz, a primeira cede ilhas para a segunda.
  const cabem = todas.length > POR_PARTE ? Math.min(POR_PARTE, todas.length - MENOR_PARTE) : POR_PARTE
  const resto = []
  // Ilha isolada (Heard e Macquarie, perto da Antártida) faria o mapa das maiores abrir longe demais.
  const maiores = todas.slice(0, POR_PARTE).map((x) => ({ x, p: ponto(x) }))
  const isoladas = new Set(maiores.filter(({ x, p }) => maiores.every((o) => o.x === x || Math.hypot(...p.map((v, k) => v - o.p[k])) > ISOLADA_KM)).map(({ x }) => x))
  for (const x of todas) (!isoladas.has(x) && primeira.length < cabem && !repete(primeira, x) ? primeira : resto).push(x)
  return [primeira, ...porRegiao(resto).flatMap(dividir).map((p) => p.sort((a, b) => b.km - a.km)).sort((p, q) => q[0].km - p[0].km)]
}
const partes = []
const lugares = new Map(ilhas.map((x) => [x.lugar.join(), x.lugar]))
for (const [chave, estados] of lugares) {
  const doEstado = emPartes(ilhas.filter((y) => y.lugar.join() === chave))
  const boas = doEstado.filter((p) => p.length >= MENOR_PARTE)
  // Estado que ficou sem ilha nos quizzes não aparece no nome do lugar. Canadá: já publicado, não muda.
  const comIlha = pais === 'CA' || estados[0] === pais ? estados : estados.filter((e) => boas.flat().some((x) => x.estado === e))
  partes.push(...boas.map((itens, n) => ({ estados: comIlha, n: n + 1, de: boas.length, itens })))
}
// As que ficaram sem parte são só terra em volta.
const jogam = partes.flatMap((p) => p.itens)
const formasDoOsm = jogam.flatMap((x) => x.formas).filter((f) => !terra.includes(f)).map((f) => ({ anel: f[0], c: caixa(f) }))
// Sai do resto o que já é ilha do quiz, e o pedaço do Natural Earth que é a mesma terra, desenhada grosso, de uma ilha do OpenStreetMap.
// Desenhos deslocados da mesma ilha: caixas parecidas e um quarto de um dentro do outro (Peleliu, em Palau).
const mesmaIlha = (t, i) => i !== maior && formasDoOsm.some((o) => comum(caixas[i], o.c) > 0.3 && Math.max(parte(amostra(o.anel, 40), (p) => dentroDe(p, t[0])), parte(amostra(t[0], 40), (p) => dentroDe(p, o.anel))) >= 0.25)
const resto = terra.filter((t, i) => !jogam.some((x) => x.formas[0] === t) && !mesmaIlha(t, i) && (i === maior || parte(amostra(t[0], 40), (p) => formasDoOsm.some((o) => naCaixa(p, o.c) && dentroDe(p, o.anel))) < 0.4)
  // O mesmo quando o pedaço é maior que a ilha e a cobre (Corvo): sem isto, ela aparecia cercada de terra.
  && !formasDoOsm.some((o) => i !== maior && lado(caixas[i]) < 3 * lado(o.c) && comum(caixas[i], o.c) > 0.1 && parte(amostra(o.anel, 40), (p) => naCaixa(p, caixas[i]) && dentroDe(p, t[0])) >= 0.5))
const geo = (coordinates) => ({ type: 'Feature', properties: {}, geometry: { type: 'MultiPolygon', coordinates } })
const topo = topology({ i: { type: 'FeatureCollection', features: jogam.map((x) => geo(x.formas)) }, resto: { type: 'FeatureCollection', features: [geo(resto)] } }, 1e5)
const lugar = new Map(jogam.map((x, k) => [x, k]))
mkdirSync('src/data/ilhas', { recursive: true })
const saida = JSON.stringify({
  // Cada ilha: nome da fonte e os nomes que mudam de idioma para idioma. Na ordem dos contornos de `topo.objects.i`.
  ilhas: jogam.map((x) => JSON.stringify([x.base, x.nomes])),
  partes: partes.map((p) => p.itens.map((x) => lugar.get(x))),
  topo: JSON.stringify(topo),
})
const ARQUIVO = `src/data/ilhas/${pais}.json`
const INDICE = 'src/data/ilhasPartes.json'
const MAIORES = 'src/data/ilhasMaiores.json'
const antes = existsSync(ARQUIVO) && [ARQUIVO, INDICE, MAIORES].map((f) => [f, readFileSync(f)])
writeFileSync(ARQUIVO, `${saida}\n`)
// O índice, leve, vai com o app: menus, favoritos e estatísticas não abrem os contornos.
const indice = existsSync(INDICE) ? ler(INDICE) : {}
indice[pais] = partes.map((p) => ({ estados: p.estados, n: p.n, de: p.de, total: p.itens.length }))
writeFileSync(INDICE, `${JSON.stringify(indice)}\n`)
// A maior ilha de cada parte, para o menu dizer que pedaço do mapa é aquele.
const maiores = existsSync(MAIORES) ? ler(MAIORES) : {}
maiores[pais] = partes.map((p) => [p.itens[0].base, p.itens[0].nomes])
writeFileSync(MAIORES, `${JSON.stringify(maiores)}\n`)
console.log(pais, jogam.length, 'de', ilhas.length, 'ilhas em', partes.length, 'partes;', Math.round(saida.length / 1024), 'KB; sem casar:', resto.length, 'pedaços de terra;', jogam.filter((x) => x.grupo).length, 'grupos')
console.log('ilhas de 15 km ou mais que ficaram só no mapa:', resto.map((t) => caixa(t)).filter((c) => lado(c) >= 15 && lado(c) < 300).map((c) => `${Math.round(lado(c))} km em ${((c[1] + c[3]) / 2).toFixed(1)}, ${((c[0] + c[2]) / 2).toFixed(1)}`).slice(0, 12).join('; '))
console.log('sem nome em letras latinas:', semNome.length, semNome.slice(0, 15).join(', '), '| de 60 km ou mais, sem par no Natural Earth:', grandes.join(', '))
for (const p of partes) console.log(p.estados.join('+'), `${p.n}/${p.de}`, p.itens.length, `${Math.round(p.itens[0].km)}–${Math.round(p.itens.at(-1).km)} km`, p.itens.slice(0, 4).map((x) => x.nomes.pt ?? x.base).join(', '))
execFileSync(process.execPath, ['scripts/dados/ilhas-sem-agua.mjs', pais], { stdio: 'inherit' })
execFileSync(process.execPath, ['scripts/dados/ilhas-finas.mjs', pais], { stdio: 'inherit' })
execFileSync(process.execPath, ['scripts/dados/ilhas-quadros.mjs', pais], { stdio: 'inherit' })
execFileSync(process.execPath, ['scripts/dados/ilhas-nomes.mjs', pais], { stdio: 'inherit' })
// Parte já publicada guarda o progresso de quem jogou: as ilhas dela não mudam sem querer. Se mudariam, tudo volta como estava.
const porParte = (d) => d.partes.map((v) => v.map((k) => JSON.parse(d.ilhas[k])[0]).sort().join('; '))
if (antes && !process.argv.includes('--mudar')) {
  const [velhas, novas] = [porParte(JSON.parse(antes[0][1])), porParte(ler(ARQUIVO))]
  if (velhas.join('|') !== novas.join('|')) {
    for (const [f, conteudo] of antes) writeFileSync(f, conteudo)
    console.error(`${pais}: as ilhas de alguma parte mudariam; nada foi gravado. Se o país ainda não foi publicado, use --mudar.`)
    process.exit(1)
  }
}
