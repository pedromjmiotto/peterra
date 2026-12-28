// Ilhas longe das outras da mesma parte (Caribe holandês, Trindade, Kosrae) vão para quadros no mar, e o mapa abre perto: node scripts/dados/ilhas-quadros.mjs [NL …]
// Ilha gigante entre pequenas (Nova Guiné, Java) vai em `gigantes`: o mapa abre nas outras.
// Só o desenho muda: a lista de cada parte fica igual. Grava `quadros` no arquivo do país: por parte, [ilhas, longitude, latitude, escala]. O build de cada país já chama.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { feature } from 'topojson-client'
const ler = (f) => JSON.parse(readFileSync(f, 'utf8'))
const poligonos = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates)
const unir = (l) => l.reduce((a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])])
const caixa = (g) => unir(poligonos(g).flatMap((p) => p[0].map(([x, y]) => [x, y, x, y])))
const GRAU = 111.2
// Quilômetros por pixel no celular em pé: 370 por 520 para o mapa.
const longe = (c, cos) => Math.max(((c[2] - c[0]) * GRAU * cos) / 370, ((c[3] - c[1]) * GRAU) / 520)
const mundo = ler('data/fontes/ne_10m_admin_0_countries.geojson').features.flatMap((f) => poligonos(f.geometry)).map((p) => ({ p, c: unir(p[0].map(([x, y]) => [x, y, x, y])) }))
const MAX_QUADROS = 4
// Só ilha longe de verdade: na mesma costa, o lugar dela no mapa ensina mais do que o tamanho.
const LONGE_KM = 200
const MENOR_ESCALA = 0.3
// Pedaço de terra de 300 km ou mais: ilhas junto da mesma costa ficam juntas.
const costas = mundo.filter(({ c }) => Math.max((c[2] - c[0]) * Math.cos((c[1] * Math.PI) / 180), c[3] - c[1]) * GRAU > 300)
const costasDe = ({ c }, cos) => { const [fx, fy] = [80 / GRAU / cos, 80 / GRAU]; return costas.filter((t) => t.c[0] < c[2] + fx && t.c[2] > c[0] - fx && t.c[1] < c[3] + fy && t.c[3] > c[1] - fy && t.p[0].some(([x, y]) => x > c[0] - fx && x < c[2] + fx && y > c[1] - fy && y < c[3] + fy)) }

// Aruba, Curaçau e Bonaire, a 700 km das outras do sul do Caribe, deixavam uma fileira fina. Na Nigéria, Lagos afastava o delta do Níger, onde estão as outras. Até quantos pixels, em cada um, vale separar na mesma costa.
const MIUDAS = { XC: 12, NG: 14 }

function separar(ilhas, fator = 1, pais = '') {
  const tudo = unir(ilhas.map((x) => x.c))
  const cos = Math.cos(((tudo[1] + tudo[3]) / 2) * (Math.PI / 180))
  const total = longe(tudo, cos)
  const km = ilhas.map(({ c }) => Math.max((c[2] - c[0]) * GRAU * cos, (c[3] - c[1]) * GRAU)).sort((a, b) => a - b)
  // Metade das ilhas já passa de 9 pixels: o mapa está bom assim.
  if (km[km.length >> 1] / total > Math.max(9, MIUDAS[pais] ?? 5)) return
  const vao = ({ c: p }, { c: q }) => Math.hypot(Math.max(0, p[0] - q[2], q[0] - p[2]) * GRAU * cos, Math.max(0, p[1] - q[3], q[1] - p[3]) * GRAU)
  // Junta as que estão a menos de 200 km e, depois, sempre os dois grupos mais perto.
  const d = ilhas.map((x) => ilhas.map((y) => vao(x, y)))
  const entre = (g, h) => Math.min(...g.flatMap((x) => h.map((y) => d[ilhas.indexOf(x)][ilhas.indexOf(y)])))
  const costa = new Map(ilhas.map((x) => [x, costasDe(x, cos)]))
  // Com metade das ilhas abaixo de 5 pixels não dá para jogar: aí vale separar até na mesma costa (Coreia do Norte).
  const miudas = km[km.length >> 1] / total < (MIUDAS[pais] ?? 5)
  // E a distância que separa acompanha o tamanho do mapa: num arquipélago de 300 km, 60 já é longe.
  if (!miudas && fator < 1) return
  const junto = miudas ? Math.min(LONGE_KM, total * 520 * 0.15) * fator : LONGE_KM
  let grupos = []
  for (const x of ilhas) { const perto = grupos.filter((g) => entre([x], g) < junto || (!miudas && g.some((y) => costa.get(y).some((t) => costa.get(x).includes(t))))); grupos = [...grupos.filter((g) => !perto.includes(g)), [x, ...perto.flat()]] }
  const candidatas = []
  while (grupos.length > 1) {
    const [principal, ...outros] = grupos.toSorted((a, b) => b.length - a.length)
    if (outros.length <= MAX_QUADROS && principal.length >= Math.max(3, ilhas.length * 0.4)) {
      const ganho = longe(unir(principal.map((x) => x.c)), cos) / total
      const nota = ganho + outros.length * 0.05
      if (ganho < 0.6) candidatas.push({ nota, principal, outros, cos })
    }
    let m = { d: Infinity }
    for (let i = 0; i < grupos.length; i++) for (let j = 0; j < i; j++) { const v = entre(grupos[i], grupos[j]); if (v < m.d) m = { d: v, i, j } }
    grupos = [...grupos.filter((_, k) => k !== m.i && k !== m.j), [...grupos[m.i], ...grupos[m.j]]]
  }
  return candidatas.sort((a, b) => a.nota - b.nota)
}

// O lugar: em volta do grupo principal, sem cobrir terra nem outro quadro, crescendo pouco a tela e na direção verdadeira.
function colocar({ principal, outros, cos }, terra) {
  const base = unir(principal.map((x) => x.c))
  // Um grupo quase em linha reta não pode dar um quadro fino: a tela conta pelo menos meio lado.
  const lado = Math.max((base[2] - base[0]) * cos, base[3] - base[1])
  const [mx, my] = [(base[0] + base[2]) / 2, (base[1] + base[3]) / 2]
  let tela = base
  // Onde há terra em volta, numa grade: preenchida linha a linha, com as ilhotas marcadas pelos pontos.
  const N = 160
  const meio = 1.5 * lado
  const grade = new Uint8Array(N * N)
  const [ox, oy, sx, sy] = [mx - meio / cos, my - meio, (2 * meio) / cos / N, (2 * meio) / N]
  for (const { p, c } of terra) {
    if (c[0] > ox + N * sx || c[2] < ox || c[1] > oy + N * sy || c[3] < oy) continue
    const cortes = Array.from({ length: N }, () => [])
    p[0].forEach(([a, b], i) => {
      const [u, v] = [Math.floor((a - ox) / sx), Math.floor((b - oy) / sy)]
      if (u >= 0 && u < N && v >= 0 && v < N) grade[v * N + u] = 1
      if (!i) return
      const [q, w] = p[0][i - 1]
      for (let l = Math.max(0, Math.ceil((Math.min(b, w) - oy) / sy - 0.5)); l < N && oy + (l + 0.5) * sy < Math.max(b, w); l++) cortes[l].push(a + ((oy + (l + 0.5) * sy - b) * (q - a)) / (w - b))
    })
    cortes.forEach((xs, l) => { xs.sort((a, b) => a - b); for (let k = 0; k + 1 < xs.length; k += 2) for (let u = Math.max(0, Math.ceil((xs[k] - ox) / sx - 0.5)); u < N && ox + (u + 0.5) * sx < xs[k + 1]; u++) grade[l * N + u] = 1 })
  }
  const postos = []
  for (const g of outros.sort((a, b) => b.length - a.length)) {
    const c = unir(g.map((x) => x.c))
    const [gx, gy] = [(c[0] + c[2]) / 2, (c[1] + c[3]) / 2]
    const cosG = Math.cos(gy * (Math.PI / 180))
    const [w0, h0] = [(c[2] - c[0]) * cosG, c[3] - c[1]]
    // Entre um décimo e um terço do mapa.
    const maior = Math.max(w0, h0)
    const escala = Math.min(6, Math.max(1, (lado * 0.1) / maior)) * Math.min(1, (lado * 0.34) / maior)
    if (escala < MENOR_ESCALA) return
    const [w, h] = [((w0 * escala) + lado * 0.05) / cos, h0 * escala + lado * 0.05]
    const rumo = Math.atan2(gy - my, (gx - mx) * cos)
    let m
    for (let i = -14; i <= 14; i++) for (let j = -14; j <= 14; j++) {
      const [x, y] = [mx + (i / 14) * lado / cos, my + (j / 14) * lado]
      const r = [x - w / 2, y - h / 2, x + w / 2, y + h / 2]
      const f = 0.02 * lado
      const bate = (q) => q[0] < r[2] + f / cos && q[2] > r[0] - f / cos && q[1] < r[3] + f && q[3] > r[1] - f
      if (principal.some((p) => bate(p.c)) || postos.some((p) => bate(p.r))) continue
      let [seco, casas] = [0, 0]
      for (let v = Math.max(0, Math.floor((r[1] - oy) / sy)); v < N && oy + v * sy < r[3]; v++) for (let u = Math.max(0, Math.floor((r[0] - ox) / sx)); u < N && ox + u * sx < r[2]; u++) { casas++; seco += grade[v * N + u] }
      const angulo = Math.abs(Math.atan2(Math.sin(Math.atan2(y - my, (x - mx) * cos) - rumo), Math.cos(Math.atan2(y - my, (x - mx) * cos) - rumo))) / Math.PI
      const nota = (seco / (casas || 1)) * 3 + longe(unir([tela, r]), cos) / longe(tela, cos) + angulo * 0.35
      if (!m || nota < m.nota) m = { nota, r, x, y }
    }
    if (!m) return
    tela = unir([tela, m.r])
    postos.push({ r: m.r, dado: [g.map((x) => x.k), +m.x.toFixed(3), +m.y.toFixed(3), +escala.toFixed(2)] })
  }
  return { quadros: postos.map((p) => p.dado), tela }
}

// Grande demais: com ela inteira na tela, metade das outras fica com menos de 10 pixels, e sem ela o mapa abre 3 vezes mais perto. Com menos ganho, vale mais ver a ilha inteira (Islândia). Um pedaço dela tem de continuar à vista.
function gigantesDe(ilhas) {
  const tudo = unir(ilhas.map((x) => x.c))
  const cos = Math.cos(((tudo[1] + tudo[3]) / 2) * (Math.PI / 180))
  const km = ({ c }) => Math.max((c[2] - c[0]) * GRAU * cos, (c[3] - c[1]) * GRAU)
  const ordem = ilhas.toSorted((a, b) => km(b) - km(a))
  for (const n of [1, 2]) {
    const [g, resto] = [ordem.slice(0, n), ordem.slice(n)]
    if (resto.length < 3) return
    const v = unir(resto.map((x) => x.c))
    const aVista = ({ c }) => (Math.max(0, Math.min(c[2], v[2]) - Math.max(c[0], v[0])) * Math.max(0, Math.min(c[3], v[3]) - Math.max(c[1], v[1]))) / ((v[2] - v[0]) * (v[3] - v[1]))
    // Com nove outras ou mais abaixo de 5 pixels, 2 vezes já vale (Bornéu, Nova Zelândia). Com metade das outras abaixo de 3 pixels, 2,5 vezes já vale (Madagascar, em que elas ficam quase todas no norte).
    const pontinhos = km(resto[resto.length >> 1]) / longe(tudo, cos)
    if (longe(tudo, cos) >= (pontinhos < 3 ? 2.5 : pontinhos < 5 && resto.length >= 9 ? 2 : 2.95) * longe(v, cos) && pontinhos < 10 && g.every((x) => aVista(x) > 0.2)) return { g, ganho: longe(tudo, cos) / longe(v, cos) }
  }
}

function tentar(ilhas, fator, pais) {
  const candidatas = separar(ilhas, fator, pais) ?? []
  if (!candidatas.length) return
  const { cos } = candidatas[0]
  const antigo = longe(unir(ilhas.map((x) => x.c)), cos)
  // Só vale se o mapa abrir umas duas vezes mais perto: nas Maldivas, uma corrente só, o quadro atrapalhava.
  // E se as ilhas dos quadros não encolherem: as do Golfo Pérsico viravam pontinhos.
  const r = candidatas.map((c) => colocar(c, mundo)).find((x) => x && longe(x.tela, cos) <= antigo * (fator < 1 ? 0.4 : 0.51) && x.quadros.every(([, , , e]) => (e * antigo) / longe(x.tela, cos) >= 0.97))
  return r && { ...r, ganho: antigo / longe(r.tela, cos) }
}

const pedidos = process.argv.slice(2)
for (const pais of pedidos.length ? pedidos : readdirSync('src/data/ilhas').map((f) => f.slice(0, 2))) {
  const arquivo = `src/data/ilhas/${pais}.json`
  const inteiro = ler(arquivo)
  const { quadros: _, gigantes: __, ...dado } = inteiro
  const topo = JSON.parse(dado.topo)
  const formas = feature(topo, topo.objects.i).features.map((f) => f.geometry)
  const quadros = {}
  const gigantes = {}
  dado.partes.forEach((parte, i) => {
    const ilhas = parte.map((k) => ({ k, c: caixa(formas[k]) }))
    const grande = gigantesDe(ilhas)
    if (grande) {
      gigantes[i] = grande.g.map((x) => x.k)
      console.log(pais, `parte ${i + 1}: ${grande.ganho.toFixed(1)}x mais perto; abre nas pequenas, sem`, grande.g.map((x) => JSON.parse(dado.ilhas[x.k])[0]).join(' e '))
      return
    }
    // Sem lugar para os quadros, grupos menores: Goold e Fantome (Austrália) juntas não cabiam. Nas Maldivas, uma corrente só, os quadros confundiam.
    const r = tentar(ilhas, 1, pais) ?? (pais === 'MV' ? undefined : tentar(ilhas, 0.3, pais))
    if (!r) return
    quadros[i] = r.quadros
    console.log(pais, `parte ${i + 1}: ${r.ganho.toFixed(1)}x mais perto;`, r.quadros.map(([ks, , , e]) => `${ks.map((k) => JSON.parse(dado.ilhas[k])[0]).slice(0, 4).join(', ')}${ks.length > 4 ? '…' : ''} (${e}x)`).join(' | '))
  })
  const novo = { ...dado, ...(Object.keys(quadros).length && { quadros }), ...(Object.keys(gigantes).length && { gigantes }) }
  if (JSON.stringify(inteiro) !== JSON.stringify(novo)) writeFileSync(arquivo, `${JSON.stringify(novo)}\n`)
}
