// Fuso horário de cada capital (nome IANA), da GeoNames. Sai em src/data/fusosCapitais.json. Uso: node scripts/dados/build-fusos-capitais.mjs
import { readFileSync, writeFileSync } from 'node:fs'
const cidades = readFileSync('data/fontes/geonames-cities500.txt', 'utf8').split('\n').map((l) => l.split('\t')).filter((c) => c.length > 17)
const saida = {}
for (const c of JSON.parse(readFileSync('src/data/world.json', 'utf8'))) for (const s of c.subregioes) for (const p of s.paises) {
  if (p.capitais.length !== 1) continue
  const [{ lat, lon }] = p.capitais
  const longe = (x) => Math.hypot(x[4] - lat, (x[5] - lon) * Math.cos((lat * Math.PI) / 180))
  const perto = cidades.filter((x) => x[8] === p.alpha2 && longe(x) < 0.5).sort((a, b) => (b[7] === 'PPLC') - (a[7] === 'PPLC') || longe(a) - longe(b))[0]
  if (perto) saida[p.alpha2] = perto[17]
  else console.log('sem fuso:', p.alpha2, p.nome)
}
writeFileSync('src/data/fusosCapitais.json', JSON.stringify(saida) + '\n')
console.log(Object.keys(saida).length, 'capitais')
