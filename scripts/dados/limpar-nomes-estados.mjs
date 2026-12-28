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

// Nome cortado, em russo, antigo, em inglês ou na forma de Portugal: vale o da Wikidata (CC0, consulta de 2026-12-28), do rótulo, do apelido ou do título do artigo.
// [pt, en, es]; sem o en ou o es, fica o que já estava. Quando o inglês muda, sai dos outros idiomas o nome igual ao inglês antigo.
const CERTOS = {
  'RUS-2364': ['Oblast de Moscou', 'Moscow Oblast', 'Óblast de Moscú'], 'RUS-2365': ['Moscou', 'Moscow', 'Moscú'],
  'DNK-3419': ['Região da Capital', 'Capital Region', 'Región Capital'], 'NRU-4973': ['Denigomodu'],
  'ETH-3129': ['Nações, Nacionalidades e Povos do Sul', "Southern Nations, Nationalities, and Peoples'", 'Naciones, Nacionalidades y Pueblos del Sur'],
  'BTN-2482': ['Sarpang', 'Sarpang', 'Sarpang'], 'DOM-1972': ['Elías Piña', 'Elías Piña', 'Elías Piña'], 'MDA-1626': ['Gagaúzia', 'Gagauzia', 'Gagaúzia'], 'VEN-42': ['La Guaira', 'La Guaira', 'La Guaira'],
  'NIC-657': ['Costa Caribe Norte', undefined, 'Costa Caribe Norte'], 'NIC-644': ['Costa Caribe Sul', undefined, 'Costa Caribe Sur'],
  'BIH-2226': ['Bósnia Central'], 'GRC-2884': ['Ática'], 'GRC-2885': ['Peloponeso'], 'GRC-2883': ['Ilhas Jônicas'], 'CAN-683': ['Quebec'], 'IRQ-3063': ['Bagdá'], 'MHL-4968': ['Cadeia Ralik'],
  'MEX-2706': ['Baixa Califórnia'], 'MEX-2707': ['Baixa Califórnia do Sul'], 'MEX-2737': ['Iucatã'], 'COD-1898': ['Kivu do Norte'], 'COD-1894': ['Kivu do Sul'], 'TGO-87': ['Marítimo'], 'TGO-89': ['Central'],
  'TCD-1486': ['Mayo-Kebbi Leste'], 'TCD-4858': ['Mayo-Kebbi Oeste'], 'SLE-790': ['Leste'], 'SLE-762': ['Norte'], 'SLE-761': ['Área do Oeste'], 'ZWE-530': ['Matabelelândia Sul'], 'BOL-1293': ['Beni'], 'KHM-1783': ['Pailin'],
  'PNG-1239': ['Sepik Oriental'], 'PNG-1243': ['Terras Altas Orientais'], 'PNG-1246': ['Terras Altas do Sul'], 'PNG-1247': ['Terras Altas Ocidentais'], 'PNG-1252': ['Baía Milne'],
  'TZA-3383': ['Unguja Norte'], 'TZA-3337': ['Unguja Sul'], 'TZA-3384': ['Unguja Ocidental'], 'COM-4935': ['Grande Comore'], 'CPV-5057': ['Ribeira Brava'],
  'ARG-5493': ['Cidade de Buenos Aires'], 'CHL-2698': ['Região Metropolitana de Santiago'],
  'PH-R-National Capital Region': ['Grande Manila'], 'PH-R-Northern Mindanao (Region X)': ['Mindanao Setentrional'], 'PH-R-Zamboanga Peninsula (Region IX)': ['Península de Zamboanga'],
  'PH-R-Cordillera Administrative Region (CAR)': ['Região Administrativa de Cordillera'], 'PH-R-Dinagat Islands (Region XIII)': ['Ilhas de Dinagat'],
  'MK-R-Eastern': ['Região Leste'], 'MK-R-Northeastern': ['Região Nordeste'], 'MK-R-Southeastern': ['Região Sudeste'],
}
const corrigir = (d) => {
  for (const [id, [pt, en, es]] of Object.entries(CERTOS)) {
    const antigo = d[id].en
    if (en && en !== antigo) for (const l of Object.keys(d[id])) if (d[id][l] === antigo) delete d[id][l]
    Object.assign(d[id], { pt, en: en ?? antigo, es: es ?? d[id].es })
  }
  return d
}

const tirar = (arquivo, regras, porId, espacos, antes = (x) => x) => {
  const dados = antes(JSON.parse(readFileSync(arquivo, 'utf8')))
  for (const [id, nomes] of Object.entries(dados)) for (const [l, nome] of Object.entries(nomes))
    if (porId[id] === l || (!['pt', 'en'].includes(l) && regras.some((r) => r.test(nome)))) { console.log(id, nomes.pt, l, nome); delete nomes[l] }
  writeFileSync(arquivo, `${JSON.stringify(dados, null, espacos)}\n`)
}
// Em espanhol, a fonte traduz Yellowknife ao pé da letra ("Cuchillo amarillo").
tirar('src/data/capitaisEstados.json', [NAO_E_NOME, NAO_E_CIDADE], CAPITAIS, 2, (d) => { d['COG-3343'].en = 'Loango'; d['CAN-635'].es = 'Yellowknife'; return d })
// A fonte corta o nome inglês ("Kam") e escreve "Pprovincia".
tirar('src/data/estadosAmericaNomes.json', [NAO_E_NOME], ESTADOS, 0, (d) => { d['KHM-1787'].en = d['KHM-1787'].pt; d['AFG-1747'].ro = d['AFG-1747'].ro.replace('Pprov', 'Prov'); return corrigir(d) })
