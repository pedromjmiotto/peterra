import nomesDatas from '../data/nomesDatas.json'
import { nomesDe } from '../i18n/idiomas'
import { IDIOMA } from '../textos'

// O persa e o tailandês têm outro calendário: vale sempre o comum.
export const localeData = () => `${({ pt: 'pt-BR', es: 'es-ES' } as Record<string, string>)[IDIOMA] ?? IDIOMA}-u-ca-gregory`

// Idiomas que o navegador não traz: nomes do CLDR guardados no projeto.
export const nomesDeData = () => (nomesDatas as Record<string, { dias: string[]; meses: string[] }>)[IDIOMA] ?? nomesDe()?.datas

// Nomes curtos dos dias, de domingo a sábado.
export const diasDaSemana = (): string[] => nomesDeData()?.dias ?? Array.from({ length: 7 }, (_, i) => new Date(2026, 0, 4 + i).toLocaleDateString(localeData(), { weekday: 'short' }))
