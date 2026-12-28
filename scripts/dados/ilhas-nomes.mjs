// Limpa os nomes por idioma de src/data/ilhas/XX.json (e do menu, em ilhasMaiores.json). Não muda o nome da fonte (o primeiro) nem as partes.
// uso: node scripts/dados/ilhas-nomes.mjs XX   (build-ilhas-do-mundo.mjs chama no fim)
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { umaEscrita } from './umaEscrita.mjs'

// Todos os nomes por idioma saem, e vale o da fonte ("Isla Wollaston", em espanhol, fica). Suécia: traduzidos palavra por palavra (Öja virou "Olho"). Chile e Malásia: são os do arquipélago inteiro.
const SEM_NOMES = {
  SE: ['Öja', 'Fjärdlång'],
  CL: ['Isla Manuel Rodríguez', 'Isla Ramírez', 'Isla Juan Guillermos', 'Isla Pacheco', 'Isla Hermite', 'Wollaston Island', 'Isla Melchor', 'Benjamin Island', 'Isla James', 'Isla Cuptana'],
  MY: ['Lesser Perhentian Island'],
  // Em japonês, a fonte dá a Steeple o nome da Speedwell.
  FK: ['Steeple Island'],
}
// Nome de outro lugar ou descrição, conferidos um a um.
const DE_OUTRO = {
  IN: /Kanakapura|Magadi/, CA: /^Newfoundland Island, Labrador$/, GB: /^(Barajas|바라흐|বার্নাই)/, SE: /^(Hönö och Öckerö|Uşak)$/, US: /^Island of whales$/, TR: /諸島$/, JP: /[市村시]$/,
}
// O parque, o distrito, a província ou o vulcão, em vez da ilha: "Parque Nacional Coiba", "Gunung Berapi Tutuila", "frwiki".
const NAO_E_ILHA = /nationalpark|parque nacional|parc national|nationaal park|parco nazionale|park narodowy|rahvuspark|kansallispuisto|milli parkı|park nazzjonali|parke nazional|naturreservat|ecological station|национальный парк|національний парк|^(kecamatan|distri[ck]|provin[cs])|province$|^محافظة|^gunung berapi|vulkaan$|火山$|^\w{2,3}wiki$/i
// "Balut-Inseln" para uma ilha só.
const PLURAL = /adaları$|-inseln$|-szigetek$|-?saaret$|öarna$|^(îles|islas|ilhas|isole) /i
const UMA_SO = /\bIsland$|^(Isla|Pulau) /

// "Santiago, Cabo Verde" vira "Santiago": quem joga já está em Cabo Verde. Fica inteiro se, sem isso, duas perguntas do quiz ficariam iguais.
export function limparNomes(pais, d) {
  const lidas = d.ilhas.map((x) => JSON.parse(x))
  for (const [base, nomes] of lidas) for (const l of Object.keys(nomes)) {
    if ((SEM_NOMES[pais]?.includes(base) && !nomes[l].startsWith('Isla ')) || DE_OUTRO[pais]?.test(nomes[l]) || NAO_E_ILHA.test(nomes[l]) || (UMA_SO.test(base) && PLURAL.test(nomes[l]))) delete nomes[l]
    else nomes[l] = nomes[l].replace(/^(Frøya) i Sør-Trøndela$/, '$1')
  }
  // Letra de outra escrita no meio da palavra (Αμoργός) e tudo em maiúsculas (YXLAN).
  for (const [, nomes] of lidas) for (const l of Object.keys(nomes)) {
    const certo = umaEscrita(nomes[l], l)
    if (!certo || /^\p{Lu}{5,}$/u.test(certo)) delete nomes[l]
    else nomes[l] = certo
  }
  const curto = (n) => n.replace(/\s*[,،(（].*$/, '')
  for (const [k, [, nomes]] of lidas.entries()) for (const l of Object.keys(nomes)) {
    const novo = curto(nomes[l])
    if (novo.length < 2 || novo === nomes[l]) continue
    const igual = d.partes.some((p) => p.includes(k) && p.some((j) => j !== k && curto(lidas[j][1][l] ?? lidas[j][0]) === novo))
    if (!igual) nomes[l] = novo
  }
  return { ...d, ilhas: lidas.map((x) => JSON.stringify(x)) }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const pais = process.argv[2]
  const [ARQUIVO, MAIORES] = [`src/data/ilhas/${pais}.json`, 'src/data/ilhasMaiores.json']
  const antes = JSON.parse(readFileSync(ARQUIVO, 'utf8'))
  const depois = limparNomes(pais, antes)
  const mudou = new Map(antes.ilhas.map((x, k) => [x, depois.ilhas[k]]))
  const maiores = JSON.parse(readFileSync(MAIORES, 'utf8'))
  maiores[pais] = maiores[pais].map((m) => JSON.parse(mudou.get(JSON.stringify(m)) ?? JSON.stringify(m)))
  // O menu primeiro: se a gravação parar no meio, rodar de novo conserta.
  writeFileSync(MAIORES, `${JSON.stringify(maiores)}\n`)
  writeFileSync(ARQUIVO, `${JSON.stringify(depois)}\n`)
  console.log(pais, antes.ilhas.filter((x, k) => x !== depois.ilhas[k]).length, 'ilhas com nome corrigido')
}
