// Vizinhos dos países pequenos e médios com a costa detalhada: no 50m, a Malásia em volta de Singapura era uma linha reta.
// Fonte: world-atlas/countries-10m.json (Natural Earth 10m). Gera src/data/vizinhosPerto/XX.json: { país: geometria }, com o próprio país junto.
// `chao`: terra sem linha, por baixo dos países de FORA que só aparecem ao arrastar; a divisa deles, do 50m, não casa com a do 10m e deixaria frestas de mar.
// E ilhasXX.json: só os vizinhos, para os quizzes de ilhas, que abrem bem mais perto que o país; o detalhe segue o tamanho de cada parte (rodar depois de mudar src/data/ilhas).
// O detalhe cai com a distância do país do quiz. Os arcos são os da fonte, divididos entre os vizinhos: a fronteira continua igual dos dois lados.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { geoArea } from 'd3-geo'
import countries from 'i18n-iso-countries'
import { feature, merge } from 'topojson-client'

// O desenho destes segue uma escolha sobre território disputado (docs/dados): eles continuam os do mapa de sempre.
const FORA = ['CY', 'PS', 'IL', 'SY', 'EH', 'MA', 'UA', 'RU', 'IN', 'PK', 'CN']
const NOMES = { Kosovo: 'XK', Somaliland: 'SO' }
// Até este tamanho, em graus, a costa do 50m aparece reta na tela.
const MAIOR = 60
// Acima deste, metade do detalhe: ainda menos de um ponto na tela do celular ao abrir.
const MEDIO = 10
const LONGE = ['PT', 'NL', 'ES', 'FR', 'NO', 'EC', 'CL', 'ZA', 'JP']
const topo = JSON.parse(readFileSync('node_modules/world-atlas/countries-10m.json', 'utf8'))
const [sx, sy] = topo.transform.scale
const [tx, ty] = topo.transform.translate
const arcos = topo.arcs.map((a) => { let x = 0, y = 0; return a.map(([dx, dy]) => [(x += dx) * sx + tx, (y += dy) * sy + ty]) })
const porId = new Map()
for (const g of topo.objects.countries.geometries) {
  const id = NOMES[g.properties.name] ?? (g.id && countries.numericToAlpha2(String(g.id).padStart(3, '0')))
  if (id) porId.set(id, [...(porId.get(id) ?? []), g])
}
const partes = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates)
const caixa = (pontos) => pontos.reduce((c, [x, y]) => [Math.min(c[0], x), Math.min(c[1], y), Math.max(c[2], x), Math.max(c[3], y)], [Infinity, Infinity, -Infinity, -Infinity])
// Mais de meio mundo de largura: passa da linha de data (Fiji) e pareceria perto de todos.
const cruza = (a, b) => a[2] - a[0] < 180 && a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]
const inteiros = new Map([...porId].map(([id, gs]) => [id, partes(gs.length > 1 ? merge(topo, gs) : feature(topo, gs[0]).geometry).map((p) => caixa(p[0]))]))

mkdirSync('src/data/vizinhosPerto', { recursive: true })
let total = 0
// Com códigos no comando (… XC NG), só os mapas de ilhas deles.
const SO = process.argv.slice(2)
// Caribe: a terra destes países já vem no arquivo das ilhas (TERRITORIOS.XC em IlhasDoMundo.tsx).
const DO_CARIBE = ['FR', 'NL', 'CU', 'HT', 'DO', 'JM', 'PR', 'KY', 'VI', 'VG', 'AI', 'MF', 'SX', 'BL', 'KN', 'AG', 'MS', 'GP', 'DM', 'MQ', 'LC', 'BB', 'VC', 'GD', 'TT', 'AW', 'CW']
const medida = ([a, b, d, e]) => Math.max(d - a, e - b)
const distancia = (c, [x, y]) => Math.hypot(Math.max(c[0] - x, 0, x - c[2]), Math.max(c[1] - y, 0, y - c[3]))
const caindo = (c, lado, [x, y]) => Math.max(1, (4 * distancia(c, [x, y])) / lado)
// O que o jogador alcança arrastando fica dentro de três vezes o mapa, para cada lado.
const alcanceDe = (c, lado) => [c[0] - 3 * lado, c[1] - 3 * lado, c[2] + 3 * lado, c[3] + 3 * lado]
const noAlcance = (alcances) => [...inteiros].filter(([, l]) => l.some((p) => alcances.some((a) => cruza(p, a)))).map(([id]) => id)
function gravar(pais, arquivo, perto, alcances, tolerancia, casas) {
  const leve = (pontos) => {
    const fica = new Set([0, pontos.length - 1])
    const pilha = [[0, pontos.length - 1]]
    while (pilha.length) {
      const [a, b] = pilha.pop()
      const [x, y] = pontos[a]
      const [dx, dy] = [pontos[b][0] - x, pontos[b][1] - y]
      const d2 = dx * dx + dy * dy
      let [maior, qual] = [1, -1]
      for (let i = a + 1; i < b; i++) {
        const t = d2 ? Math.max(0, Math.min(1, ((pontos[i][0] - x) * dx + (pontos[i][1] - y) * dy) / d2)) : 0
        const d = Math.hypot(pontos[i][0] - x - t * dx, pontos[i][1] - y - t * dy) / tolerancia(pontos[i])
        if (d > maior) [maior, qual] = [d, i]
      }
      if (qual >= 0) { fica.add(qual); pilha.push([a, qual], [qual, b]) }
    }
    return pontos.filter((_, i) => fica.has(i)).map((p) => p.map((v) => +v.toFixed(casas)))
  }
  const topoPerto = { ...topo, transform: undefined, arcs: arcos.map(leve) }
  const saida = {}
  const chao = []
  for (const id of perto) {
    const gs = porId.get(id)
    const coordinates = partes(gs.length > 1 ? merge(topoPerto, gs) : feature(topoPerto, gs[0]).geometry)
      .filter((p) => p[0].length > 3 && alcances.some((a) => cruza(caixa(p[0]), a)))
      .map((p) => p.filter((r) => r.length > 3))
      .map((p) => (geoArea({ type: 'Polygon', coordinates: p }) > 2 * Math.PI ? p.map((r) => [...r].reverse()) : p))
    if (FORA.includes(id)) chao.push(...coordinates)
    else if (coordinates.length) saida[id] = { type: 'MultiPolygon', coordinates }
  }
  if (chao.length) saida.chao = { type: 'MultiPolygon', coordinates: chao }
  // Nas ilhas, a terra do país já vem no arquivo delas: aqui só o que encosta num vizinho, para fechar a fronteira.
  if (arquivo !== pais && saida[pais]) {
    const deFora = new Set(Object.entries(saida).filter(([id]) => id !== pais).flatMap(([, g]) => g.coordinates.flat(2)).map(String))
    saida[pais].coordinates = saida[pais].coordinates.filter((p) => p[0].some((q) => deFora.has(String(q))))
    if (!saida[pais].coordinates.length) delete saida[pais]
  }
  const texto = JSON.stringify(saida)
  total += texto.length
  writeFileSync(`src/data/vizinhosPerto/${arquivo}.json`, texto + '\n')
  console.log(arquivo, Object.keys(saida).join(' '), Math.round(texto.length / 1024) + ' KB')
}

// Territórios com quiz de ilhas próprio (TERRITORIOS_COM_ILHAS). A Groenlândia passa do limite de tamanho.
for (const pais of SO.length ? [] : [...readdirSync('src/data/estadosAmerica').map((f) => f.slice(0, 2)), 'CK', 'FK', 'FO', 'GS', 'TC', 'VG']) {
  if (!inteiros.has(pais) || FORA.includes(pais)) continue
  const todo = caixa(inteiros.get(pais).flatMap(([a, b, d, e]) => [[a, b], [d, e]]))
  // Portugal, Espanha, França e outros têm ilhas longe: conta a parte maior.
  const c = LONGE.includes(pais) ? inteiros.get(pais).reduce((m, p) => (medida(p) > medida(m) ? p : m)) : todo
  const lado = medida(c)
  if (lado > MAIOR) continue
  const alcances = [alcanceDe(c, lado)]
  const perto = noAlcance(alcances)
  if (perto.length < 2) continue
  // Os médios guardam o detalhe dos de 6 graus: nos mapas de cidades eles aparecem de perto.
  gravar(pais, pais, perto, alcances, (p) => ((lado > MEDIO ? Math.max(12, lado / 2) : Math.min(lado, 6)) / 600) * caindo(c, lado, p), Math.max(3, Math.ceil(-Math.log10(lado / 1000))))
}
for (const pais of readdirSync('src/data/ilhas').map((f) => f.slice(0, 2))) {
  if (FORA.includes(pais) || !(inteiros.has(pais) || pais === 'XC') || (SO.length && !SO.includes(pais))) continue
  const { topo: texto, partes: listas, quadros, gigantes } = JSON.parse(readFileSync(`src/data/ilhas/${pais}.json`, 'utf8'))
  const ilhas = JSON.parse(texto)
  const formas = feature(ilhas, ilhas.objects.i).features.map((f) => caixa(partes(f.geometry).flatMap((p) => p[0])))
  // O mapa abre sem as ilhas dos quadros e sem as gigantes.
  const mapas = listas.map((l, i) => {
    const fora = new Set([...(quadros?.[i] ?? []).flatMap(([ks]) => ks), ...(gigantes?.[i] ?? [])])
    const c = caixa(l.filter((k) => !fora.has(k)).flatMap((k) => [formas[k].slice(0, 2), formas[k].slice(2)]))
    return { c, lado: Math.max(medida(c), 0.2) }
  }).filter((m) => m.lado < 180)
  const alcances = mapas.map((m) => alcanceDe(m.c, m.lado))
  const perto = noAlcance(alcances).filter((id) => pais !== 'XC' || !DO_CARIBE.includes(id))
  if (perto.some((id) => id !== pais && !FORA.includes(id)))
    gravar(pais, `ilhas${pais}`, perto, alcances, (p) => Math.min(...mapas.map((m) => (m.lado / 600) * caindo(m.c, m.lado, p))), 4)
}
console.log('total', Math.round(total / 1024) + ' KB')
