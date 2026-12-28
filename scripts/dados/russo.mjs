// Nome russo em letras latinas, pela regra BGN/PCGN na forma comum (sem apóstrofos, e "-y" no fim dos adjetivos): остров Большой Олений → Bolshoy Oleny.
// Conferida com os pares da própria fonte (nome em russo e em inglês): node scripts/dados/russo.mjs
import { readFileSync } from 'node:fs'
const LETRAS = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' }
export const semOstrov = (n) => n.replace(/(^|\s)(остров|о\.)(?=\s|$)/gi, ' ').replace(/^Ostrov |\s+ostrov$/i, '').trim()
export function romanizarRusso(texto) {
  const n = semOstrov(texto)
  // Um conjunto ("острова") não é uma ilha, e "sem nome", "do meio" ou só o adjetivo não dizem qual é.
  // Só maiúsculas é sigla (ГУСМП).
  if (!/^[а-яё\s-]+$/i.test(n) || n === n.toUpperCase() || /(^|\s)(острова|полуостров|коса|отмель|озеро|река|дельта)(\s|$)|^(безым[яе]нн|без названия)/i.test(n)) return undefined
  return n.replace(/[а-яё]+/gi, (p) => {
    const m = p.toLowerCase().replace(/(ый|ий)$/, 'ы')
    const saida = [...m].map((l, i) => (l === 'е' && (i === 0 || 'аеёиоуыэюяъь'.includes(m[i - 1])) ? 'ye' : LETRAS[l])).join('')
    return p[0] === p[0].toLowerCase() ? saida : saida[0].toUpperCase() + saida.slice(1)
  }).replace(/^./, (l) => l.toUpperCase())
}
if (process.argv[1]?.endsWith('russo.mjs')) {
  const igual = (n) => n.toLowerCase().replace(/\b(island|ostrov|islet)\b/g, '').replace(/['’`ʹ\s-]/g, '').replace(/(iy|yy|ii|yi|y|i)$/, 'y').replace(/ë/g, 'yo')
  const pares = JSON.parse(readFileSync('data/fontes/ilhas/osm-RU.json', 'utf8')).filter((o) => o.en && romanizarRusso(o.nome))
  const fora = pares.filter((o) => igual(o.en) !== igual(romanizarRusso(o.nome)))
  console.log(`${pares.length - fora.length} de ${pares.length} iguais ao inglês da fonte`)
  console.log(fora.slice(0, 70).map((o) => `${o.nome} = ${o.en} / ${romanizarRusso(o.nome)}`).join('; '))
}
