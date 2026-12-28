// Em que continente fica cada rio, lago e relevo, para os quizzes de natureza por continente.
// Contornos dos continentes: Natural Earth ne_10m_geography_regions_polys (FEATURECLA Continent), domínio público.
import { geoArea, geoContains } from 'd3-geo'
import { readFileSync, writeFileSync } from 'node:fs'

const ler = (f) => JSON.parse(readFileSync(f, 'utf8'))
const NOMES = { 'NORTH AMERICA': 'Américas', 'SOUTH AMERICA': 'Américas', EUROPE: 'Europa', AFRICA: 'África', ASIA: 'Ásia', AUSTRALIA: 'Oceania' }
const CONTINENTES = ler('data/fontes/ne_10m_geography_regions_polys.geojson').features
  .filter((f) => /continent/i.test(f.properties.FEATURECLA) && NOMES[f.properties.NAME])
  .map((f) => {
    // O d3 lê os anéis ao contrário do GeoJSON: polígono "maior que meio mundo" é virado.
    const polis = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates
    const virados = polis.map((p) => (geoArea({ type: 'Polygon', coordinates: p }) > 2 * Math.PI ? p.map((a) => [...a].reverse()) : p))
    return { nome: NOMES[f.properties.NAME], forma: { type: 'MultiPolygon', coordinates: virados } }
  })

const pontos = (c) => (typeof c[0] === 'number' ? [c] : c.flatMap(pontos))
const fisica = ler('src/data/fisica.json')
const ne = ler('src/data/lugares.json')
const listas = { rios: ler('src/data/rios.json'), montanhas: fisica.montanhas, desertos: fisica.desertos, lagos: ne.lagos, cordilheiras: ne.cordilheiras, penisulas: ne.penisulas }

const saida = {}
for (const [tipo, lista] of Object.entries(listas)) {
  for (const lugar of lista) {
    const todos = pontos(lugar.geometry.coordinates)
    const amostra = todos.filter((_, i) => i % Math.max(1, Math.floor(todos.length / 60)) === 0)
    // Entra em todo continente com um quinto do lugar: o Ural é da Europa e da Ásia.
    for (const c of CONTINENTES) {
      const dentro = amostra.filter((p) => geoContains(c.forma, p)).length
      if (dentro >= amostra.length / 5) {
        const ids = ((saida[c.nome] ??= {})[tipo] ??= [])
        if (!ids.includes(lugar.id)) ids.push(lugar.id)
      }
    }
  }
}
// Com menos de quatro não há três opções erradas do mesmo continente: fica sem o quiz.
for (const c of Object.values(saida)) for (const [t, ids] of Object.entries(c)) if (ids.length < 4) delete c[t]
writeFileSync('src/data/lugaresContinente.json', JSON.stringify(saida))
for (const [c, t] of Object.entries(saida)) console.log(c, Object.entries(t).map(([k, v]) => `${k} ${v.length}`).join(', '))
