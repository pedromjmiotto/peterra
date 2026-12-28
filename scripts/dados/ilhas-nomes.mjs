// Limpa os nomes por idioma de src/data/ilhas/XX.json (e do menu, em ilhasMaiores.json). Não muda o nome da fonte (o primeiro) nem as partes.
// uso: node scripts/dados/ilhas-nomes.mjs XX   (build-ilhas-do-mundo.mjs chama no fim)
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

// Nomes traduzidos palavra por palavra na Wikidata: Öja virou "Olho" e Fjärdlång, "Quarto comprimento".
const TRADUZIDOS = { SE: ['Öja', 'Fjärdlång'] }
// Nome de outro lugar: aldeias de Karnataka nas ilhas Nicobar, em vietnamita; Terra Nova numa ilhota do Labrador, em holandês.
const DE_OUTRO = { IN: /Kanakapura|Magadi/, CA: /^Newfoundland Island, Labrador$/ }

// "Santiago, Cabo Verde" vira "Santiago": quem joga já está em Cabo Verde. Fica inteiro se, sem isso, duas perguntas do quiz ficariam iguais.
export function limparNomes(pais, d) {
  const lidas = d.ilhas.map((x) => JSON.parse(x))
  for (const [base, nomes] of lidas) for (const l of Object.keys(nomes)) {
    if (TRADUZIDOS[pais]?.includes(base) || DE_OUTRO[pais]?.test(nomes[l])) delete nomes[l]
    else nomes[l] = nomes[l].replace(/^(Frøya) i Sør-Trøndela$/, '$1')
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
  writeFileSync(ARQUIVO, `${JSON.stringify(depois)}\n`)
  writeFileSync(MAIORES, `${JSON.stringify(maiores)}\n`)
  console.log(pais, antes.ilhas.filter((x, k) => x !== depois.ilhas[k]).length, 'ilhas com nome corrigido')
}
