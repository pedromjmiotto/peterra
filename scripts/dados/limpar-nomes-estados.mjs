// Tira de src/data/capitaisEstados.json e estadosAmericaNomes.json os nomes que a Wikidata traz errados. Sem o do idioma, o app usa o inglês.
// Rodar por último, depois de conferir-estados.mjs e dos build-nomes-*.mjs. Uso: node scripts/dados/limpar-nomes-estados.mjs
import { readFileSync, writeFileSync } from 'node:fs'

// Página de usuário, categoria ("Turkum:"), predefinição ("Andoza:") ou código no lugar do nome, em qualquer arquivo.
const NAO_E_NOME = /(Foydalanuvchi|Turkum|Andoza)\b|aholi punktlari$|^[A-Z]{2}-[A-Z]{2}$/
// Na lista de capitais, o nome da província, do distrito ou de um patrimônio com o nome da cidade.
const NAO_E_CIDADE = /^(Lalawigan ng|Wilaya ya|Mahali pa Urithi|Tashar) |(provinsiyasi|gubernatorligi|tumani)$/
// Conferidos um a um: massacre de Bria, país no lugar da capital, outro lugar.
const CAPITAIS = { 'CAF-866': 'ha', 'SWZ-534': 'az', 'TUR-2291': 'uz', 'BRA-594': 'uz', 'DEU-1580': 'ha' }
// "Os guardas de Lagos" (Los Lagos), "redondo" (Redonda), a capital no lugar do distrito (Exuma, Midlands) e a província vizinha, de Moçambique (Manicaland).
const ESTADOS = { 'CHL-2704': 'ha', 'ATG-5092': 'ha', 'BHS-5024': 'ro', 'ZWE-527': 'cs', 'ZWE-529': 'cs' }

const tirar = (arquivo, regras, porId, espacos, antes = (x) => x) => {
  const dados = antes(JSON.parse(readFileSync(arquivo, 'utf8')))
  for (const [id, nomes] of Object.entries(dados)) for (const [l, nome] of Object.entries(nomes))
    if (porId[id] === l || (!['pt', 'en'].includes(l) && regras.some((r) => r.test(nome)))) { console.log(id, nomes.pt, l, nome); delete nomes[l] }
  writeFileSync(arquivo, `${JSON.stringify(dados, null, espacos)}\n`)
}
// Em espanhol, a fonte traduz Yellowknife ao pé da letra ("Cuchillo amarillo").
tirar('src/data/capitaisEstados.json', [NAO_E_NOME, NAO_E_CIDADE], CAPITAIS, 2, (d) => { d['COG-3343'].en = 'Loango'; d['CAN-635'].es = 'Yellowknife'; return d })
// A fonte corta o nome inglês ("Kam") e escreve "Pprovincia".
tirar('src/data/estadosAmericaNomes.json', [NAO_E_NOME], ESTADOS, 0, (d) => { d['KHM-1787'].en = d['KHM-1787'].pt; d['AFG-1747'].ro = d['AFG-1747'].ro.replace('Pprov', 'Prov'); return d })
