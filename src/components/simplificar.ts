// Contornos leves para o mapa afastado (Douglas-Peucker). Simplifica os arcos do TopoJSON, que os vizinhos dividem:
// a divisa continua igual dos dois lados, sem buraco entre eles.
import { feature, transform as transformar } from 'topojson-client'
import type { Geometry } from 'geojson'
import type { GeometryCollection, GeometryObject, Topology } from 'topojson-specification'

type P = number[]

function simplificarArco(pontos: P[], tolerancia: number): P[] {
  const fica = new Set([0, pontos.length - 1])
  const pilha: [number, number][] = [[0, pontos.length - 1]]
  while (pilha.length) {
    const [a, b] = pilha.pop()!
    const [x, y] = pontos[a]
    const dx = pontos[b][0] - x
    const dy = pontos[b][1] - y
    const d2 = dx * dx + dy * dy
    let maior = tolerancia * tolerancia
    let qual = -1
    for (let i = a + 1; i < b; i++) {
      // Distância até o segmento; em arco fechado (ilha), até o ponto de partida.
      const t = d2 ? Math.max(0, Math.min(1, ((pontos[i][0] - x) * dx + (pontos[i][1] - y) * dy) / d2)) : 0
      const d = (pontos[i][0] - x - t * dx) ** 2 + (pontos[i][1] - y - t * dy) ** 2
      if (d > maior) [maior, qual] = [d, i]
    }
    if (qual < 0) continue
    fica.add(qual)
    pilha.push([a, qual], [qual, b])
  }
  return pontos.filter((_, i) => fica.has(i))
}

// Coordenadas absolutas (desfaz a quantização).
function arcos({ arcs, transform }: Topology): P[][] {
  if (!transform) return arcs as P[][]
  // A conversão da biblioteca guarda os dois números juntos; com `[x, y]` escrito aqui, o navegador guardava cada um como um objeto solto (rodada 586).
  const emGrausDe = transformar(transform)
  return arcs.map((arco) => arco.map((p, i) => emGrausDe(p, i > 0)))
}

// O mesmo mapa com os arcos já em graus: `feature` e `merge` passam a reaproveitar cada ponto, e dois vizinhos dividem os da fronteira em vez de ter uma cópia cada.
// `inteiros`: arcos de onde estes foram simplificados; o ponto que já existe lá também é reaproveitado. São 37% menos objetos nos contornos dos países.
export function emGraus(topo: Topology, inteiros?: P[][]): Topology & { arcs: P[][] } {
  const arcs = arcos(topo)
  if (inteiros)
    arcs.forEach((arco, i) => {
      let j = 0
      arco.forEach(([x, y], k) => {
        let n = j
        while (n < inteiros[i].length && (inteiros[i][n][0] !== x || inteiros[i][n][1] !== y)) n++
        if (n === inteiros[i].length) return
        arco[k] = inteiros[i][n]
        j = n
      })
    })
  return { type: 'Topology', objects: topo.objects, arcs }
}

// Área de um anel com sinal, em conta plana de mesma área (longitude x seno da latitude). O geoArea, no globo, era metade do preparo dos países.
function areaDoAnel(anel: P[]): number {
  let soma = 0
  let [x0, y0] = [anel[0][0], Math.sin((anel[0][1] * Math.PI) / 180)]
  for (let i = 1; i < anel.length; i++) {
    const x = anel[i][0]
    const y = Math.sin((anel[i][1] * Math.PI) / 180)
    const dx = x - x0
    // Passou da linha de data: conta o caminho curto.
    soma += (dx > 180 ? dx - 360 : dx < -180 ? dx + 360 : dx) * (y + y0)
    ;[x0, y0] = [x, y]
  }
  return soma
}
const aneis = (g: Geometry | GeometryObject): unknown[] => ('arcs' in g ? g.arcs : 'coordinates' in g ? g.coordinates : []).flat(g.type === 'MultiPolygon' ? 1 : 0)

// Arcos do TopoJSON já simplificados, em graus.
export function arcosLeves(topo: Topology, objeto: string, tolerancia: number): P[][] {
  const passos = simplificarAosPoucos(topo, objeto, tolerancia)
  let passo = passos.next()
  while (!passo.done) passo = passos.next()
  return passo.value
}
// Cada `yield` é um lugar onde dá para parar: num celular lento, os contornos da Rússia levam 0,04 s.
export function* simplificarAosPoucos(topo: Topology, objeto: string, tolerancia: number): Generator<void, P[][]> {
  const originais = arcos(topo)
  yield
  // Ilha que sumiria (menos de 4 pontos num anel fechado) fica como está.
  const leves: P[][] = []
  for (const a of originais) {
    const s = simplificarArco(a, tolerancia)
    const fechado = a[0][0] === a[a.length - 1][0] && a[0][1] === a[a.length - 1][1]
    leves.push((fechado && s.length < 4) || s.length < 2 ? a : s)
    yield
  }
  const antes = formas(topo, objeto, originais)
  yield
  const depois = formas(topo, objeto, leves)
  // Anel que mudou muito de área volta ao contorno original: uma ilhota estreita vira do avesso ao simplificar e cobriria o globo.
  for (const [i, g] of (topo.objects[objeto] as GeometryCollection).geometries.entries()) {
    yield
    if (!antes[i].geometry) continue
    const certos = aneis(antes[i].geometry) as P[][]
    const novos = aneis(depois[i].geometry) as P[][]
    ;(aneis(g) as number[][]).forEach((anel, k) => {
      const certa = areaDoAnel(certos[k])
      if (!(Math.abs(areaDoAnel(novos[k]) - certa) <= Math.abs(certa) * 0.2)) for (const j of anel) leves[j < 0 ? ~j : j] = originais[j < 0 ? ~j : j]
    })
  }
  return leves
}

export const formas = (topo: Topology, objeto: string, arcs: P[][]) =>
  feature({ type: 'Topology', arcs, objects: topo.objects } as Topology, topo.objects[objeto] as GeometryCollection).features

// Uma geometria leve por item do objeto, na mesma ordem. null: item sem forma.
export function geometriasSimples(topo: Topology, objeto: string, tolerancia: number): (Geometry | null)[] {
  return formas(topo, objeto, arcosLeves(topo, objeto, tolerancia)).map((f) => f.geometry)
}

// Lado maior das geometrias, em graus: diz quanto dá para simplificar um país. As ilhas em quadros à parte ficam de fora de quem chama:
// com elas, Maurício (60 km) contava como tendo 1.100 km e perdia a costa.
export function tamanhoEmGraus(geometrias: Geometry[]): number {
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity]
  for (const g of geometrias)
    for (const anel of aneis(g) as P[][])
      for (const [x, y] of anel) {
        if (x < x0) x0 = x
        if (x > x1) x1 = x
        if (y < y0) y0 = y
        if (y > y1) y1 = y
      }
  return Math.max(x1 - x0, y1 - y0)
}
