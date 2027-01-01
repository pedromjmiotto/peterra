import nomesDatas from '../data/nomesDatas.json'
import { nomesDe } from '../i18n/idiomas'
import { IDIOMA } from '../textos'

// O persa e o tailandês têm outro calendário: vale sempre o comum.
export const localeData = () => `${({ pt: 'pt-BR', es: 'es-ES' } as Record<string, string>)[IDIOMA] ?? IDIOMA}-u-ca-gregory`

// Idiomas que o navegador não traz: nomes do CLDR guardados no projeto.
export const nomesDeData = () => (nomesDatas as Record<string, { dias: string[]; meses: string[] }>)[IDIOMA] ?? nomesDe()?.datas

const doNavegador = (weekday: 'short' | 'narrow') => Array.from({ length: 7 }, (_, i) => new Date(2026, 0, 4 + i).toLocaleDateString(localeData(), { weekday }))

// Nomes curtos dos dias, de domingo a sábado. Em hebraico e vietnamita todos começam com a palavra "dia", e em tâmil, télugo,
// canarês e malaiala o curto não cabe na coluna do celular: vale o mais curto.
export const diasDaSemana = (): string[] => nomesDeData()?.dias ?? doNavegador(['he', 'vi', 'ta', 'te', 'kn', 'ml'].includes(IDIOMA) ? 'narrow' : 'short')

// Até três letras, para caber sete lado a lado. Quando cortar deixa dias iguais ("Jum" cinco vezes em suaíli) ou parte uma letra
// (árabe, hindi), vale a inicial que o próprio idioma usa.
export const diasCurtos = (): string[] => {
  const dias = diasDaSemana()
  const cortados = dias.map((d) => [...new Intl.Segmenter(IDIOMA).segment(d)].slice(0, 3).map((x) => x.segment).join(''))
  const ruim = new Set(cortados).size < 7 || cortados.some((d, i) => d !== dias[i] && !/[\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}]/u.test(d))
  return ruim && !(IDIOMA in nomesDatas) && !nomesDe()?.datas ? doNavegador('narrow') : cortados
}
