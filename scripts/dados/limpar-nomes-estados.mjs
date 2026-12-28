// Tira de src/data/capitaisEstados.json e estadosAmericaNomes.json os nomes que a Wikidata traz errados. Sem o do idioma, o app usa o inglês.
// Rodar por último, depois de conferir-estados.mjs e dos build-nomes-*.mjs. Uso: node scripts/dados/limpar-nomes-estados.mjs
import { readFileSync, writeFileSync } from 'node:fs'

// Página de usuário, categoria ("Turkum:"), predefinição ("Andoza:") ou código no lugar do nome, em qualquer arquivo.
const NAO_E_NOME = /(Foydalanuvchi|Turkum|Andoza)\b|aholi punktlari$|^[A-Z]{2}-[A-Z]{2}$/
// Na lista de capitais, o nome da província, do distrito ou de um patrimônio com o nome da cidade.
const NAO_E_CIDADE = /^(Lalawigan ng|Wilaya ya|Mahali pa Urithi|Tashar) |(provinsiyasi|gubernatorligi|tumani)$/
// Conferidos um a um: massacre de Bria, país no lugar da capital, outro lugar.
const CAPITAIS = { 'CAF-866': 'ha', 'SWZ-534': 'az', 'TUR-2291': 'uz', 'TUR-2267': 'cs', 'VNM-470': 'cs', 'SAU-862': 'nl', 'BRA-594': 'uz', 'DEU-1580': 'ha' }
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
  'TCD-1486': ['Mayo-Kebbi Leste'], 'TCD-4858': ['Mayo-Kebbi Oeste'], 'SLE-790': ['Leste'], 'SLE-762': ['Norte'], 'SLE-761': ['Área do Oeste'], 'ZWE-530': ['Matabelelândia Sul'], 'BOL-1293': ['Beni'],
  'PNG-1239': ['Sepik Oriental'], 'PNG-1243': ['Terras Altas Orientais'], 'PNG-1246': ['Terras Altas do Sul'], 'PNG-1247': ['Terras Altas Ocidentais'], 'PNG-1252': ['Baía Milne'],
  'TZA-3383': ['Unguja Norte'], 'TZA-3337': ['Unguja Sul'], 'TZA-3384': ['Unguja Ocidental'], 'CPV-5057': ['Ribeira Brava'],
  'ARG-5493': ['Cidade de Buenos Aires'], 'CHL-2698': ['Região Metropolitana de Santiago'],
  'PH-R-National Capital Region': ['Grande Manila'], 'PH-R-Northern Mindanao (Region X)': ['Mindanao Setentrional'], 'PH-R-Zamboanga Peninsula (Region IX)': ['Península de Zamboanga'],
  'PH-R-Cordillera Administrative Region (CAR)': ['Região Administrativa de Cordillera'], 'PH-R-Dinagat Islands (Region XIII)': ['Ilhas de Dinagat'],
  'PAN-1958': ['Bocas del Toro', 'Bocas del Toro', 'Bocas del Toro'], 'MLI-2794': ['Sikasso', 'Sikasso', 'Sikasso'], 'SDN-5858': ['Darfur Ocidental', 'West Darfur', 'Darfur del Oeste'],
  'COM-4935': ['Grande Comore', 'Grande Comore', 'Gran Comora'], 'BGR-2243': ['Província da Cidade de Sófia', 'Sofia City'], 'HRV-1589': ['Cidade de Zagreb', 'City of Zagreb', 'Ciudad de Zagreb'], 'HRV-1586': ['Litoral-Serrano', 'Primorje-Gorski Kotar', 'Primorje-Gorski Kotar'],
  'RUS-2399': ['Krai de Altai', 'Altai Krai', 'Krai de Altái'], 'RUS-2400': ['Altai', 'Altai Republic', 'Altái'], 'RUS-2389': ['Chuváchia', 'Chuvashia'], 'RUS-2387': ['Udmúrtia', 'Udmurtia'],
  'GRC-3001': ['Macedônia Oriental e Trácia', 'Eastern Macedonia and Thrace'], 'GRC-2892': ['Macedônia Ocidental', 'Western Macedonia'], 'GRC-2991': ['Macedônia Central', 'Central Macedonia'],
  'KAZ-3251': ['Turquestão', 'Turkistan', 'Turkestán'], 'LKA-2448': ['Cândia', 'Kandy', 'Kandy'], 'KHM-1783': ['Pailin', 'Pailin'], 'TCD-4857': ['Jamena', "N'Djamena"], 'PER-571': ['Cusco', 'Cusco'], 'TTO-61': ['Tunapuna-Piarco', 'Tunapuna-Piarco'],
  'OMN-2404': ['Ad Dakhiliyah', 'Ad Dakhiliyah', 'Ad Dajilía'], 'IDN-540': ['Yogyakarta', 'Yogyakarta', 'Yogyakarta'],
  'MK-R-Eastern': ['Região Leste'], 'MK-R-Northeastern': ['Região Nordeste'], 'MK-R-Southeastern': ['Região Sudeste'],
}
// Aqui o inglês antigo é o nome certo em outros idiomas ("Tombouctou" em francês, "Kiev" em italiano): muda só o inglês, e o português de Tombuctu.
const SO_INGLES = { 'UKR-321': 'Kyiv', 'UKR-4826': 'Kyiv City', 'MLI-2688': 'Timbuktu', 'DZA-2189': 'Tamanrasset', 'GRC-2900': 'Thessaly' }
const corrigir = (d) => {
  for (const [id, en] of Object.entries(SO_INGLES)) d[id].en = en
  d['MLI-2688'].pt = 'Tombuctu'
  for (const [id, [pt, en, es]] of Object.entries(CERTOS)) {
    const antigo = d[id].en
    if (en && en !== antigo) for (const l of Object.keys(d[id])) if (!['pt', 'en', 'es'].includes(l) && d[id][l] === antigo) delete d[id][l]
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
tirar('src/data/capitaisEstados.json', [NAO_E_NOME, NAO_E_CIDADE], CAPITAIS, 2, (d) => { d['COG-3343'].en = 'Loango'; d['SEN-766'].en = 'Louga'; d['CAN-635'].es = 'Yellowknife'; return d })
// A fonte corta o nome inglês ("Kam") e escreve "Pprovincia".
tirar('src/data/estadosAmericaNomes.json', [NAO_E_NOME], ESTADOS, 0, (d) => { d['KHM-1787'].en = d['KHM-1787'].pt; d['AFG-1747'].ro = d['AFG-1747'].ro.replace('Pprov', 'Prov'); return corrigir(d) })

// Em português, a fonte escreve o estado e a capital de mesmo nome de dois jeitos ("Kayseri" e "Caiseri"). Fica um só, sempre um dos dois que a fonte traz.
const estados = JSON.parse(readFileSync('src/data/estadosAmericaNomes.json', 'utf8'))
const capitais = JSON.parse(readFileSync('src/data/capitaisEstados.json', 'utf8'))
// Vale a forma do estado: estas e todas as da Turquia.
const DO_ESTADO = ['AFG-1757', 'ARE-348', 'BGD-2488', 'BGD-2432', 'BGD-3255', 'BTN-2483', 'DZA-2215', 'LKA-2453', 'LKA-2458', 'LKA-2462', 'KWT-3506', 'MDA-1649', 'MDA-1632', 'MDA-1633', 'MDA-1647', 'MMR-3268', 'MMR-3276', 'MNG-3317', 'NER-800', 'PER-586', 'PER-567', 'PLW-5250', 'RUS-2354', 'SAU-1096', 'SEN-764', 'SYR-139', 'SYR-134', 'TZA-3335', 'UZB-354', 'UZB-363', 'UZB-370', 'UKR-328', 'UKR-290', 'UKR-325', 'ZWE-531']
// Vale a forma da capital.
const DA_CAPITAL = ['BGD-1806', 'BIH-2890', 'CYP-3465', 'DZA-2189', 'EGY-1544', 'IRN-3211', 'IRQ-3046', 'JOR-853', 'LBY-2970', 'LBY-2985', 'LKA-2448', 'LKA-2452', 'LKA-2455', 'LKA-2470', 'MNE-1514', 'MNE-1515', 'OMN-2426', 'SAU-1097', 'SRB-844', 'SYR-146', 'TUN-105']
for (const id of Object.keys(capitais)) if (DO_ESTADO.includes(id) || (id.startsWith('TUR-') && estados[id]?.en === capitais[id].en)) capitais[id].pt = estados[id].pt
for (const id of DA_CAPITAL) estados[id].pt = capitais[id].pt
// "Krai de Krasnodar" e "Crasnodar": o estado leva o tipo junto.
for (const id of ['RUS-2371', 'RUS-2603']) capitais[id].pt = estados[id].pt.replace('Krai de ', '')
// Capital do estado que é também a do país: a mesma forma do quiz das capitais ("Mbabane", e não "Mebabane"). Victoria, em Granada e na Malásia, é outra cidade.
const doPais = new Map(JSON.stringify(JSON.parse(readFileSync('src/data/world.json', 'utf8'))).matchAll(/"nome":"([^"]+)","nomePt":"([^"]+)","lat"/g).map((m) => [m[1], m[2]]))
for (const c of Object.values(capitais)) if (c.en !== 'Victoria' && doPais.has(c.en)) c.pt = doPais.get(c.en)
// Nos outros idiomas, só estas quatro. Uma regra geral pelo nome mistura cidades (Trípoli da Grécia com a da Líbia).
for (const c of Object.values(capitais)) for (const [l, errado, certo] of [['es', 'Guitega', 'Gitega'], ['es', 'Abu Dhabi', 'Abu Dabi'], ['es', 'Andorra la Vieja', 'Andorra la Vella'], ['de', 'Free Town', 'Freetown']]) if (c[l] === errado) c[l] = certo
writeFileSync('src/data/estadosAmericaNomes.json', `${JSON.stringify(estados)}\n`)
writeFileSync('src/data/capitaisEstados.json', `${JSON.stringify(capitais, null, 2)}\n`)
