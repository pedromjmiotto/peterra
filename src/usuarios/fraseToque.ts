import { IDIOMA } from '../i18n/idiomas'
import { TEXTOS } from '../textos'

// "Toque na Polônia": o artigo de cada país. Quem não está em nenhuma lista leva "no".
const lista = (s: string) => new Set(s.split(' '))
const PT: [string, Set<string>][] = [
  ['em', lista('PT CU AO MZ CV TL ST SM SG MC AD MT MU MG TT AG KN VC LC GD BB HN LI LU NR TV TO WS VU KI PW IL CM SV CY BZ MM BN BF GH RW UG SZ BW ME TW BD OM FJ')],
  ['na', lista('AR BO CO GY VE CR DM GT JM NI DO AL DE AT BE BA VA HR DK SI ES EE FI FR GR NL IE IS IT LV LT MK NO RS SE CH BY BG SK HU MD PL RO RU CZ UA DZ CI GM GN GQ GW LR LY MR NG CF CD SL TN ZA ER ET NA SO TZ ZM CN KP KR MN IN ID MY TH SA AM GE JO PS SY TR AU FM NZ PG')],
  ['nos', lista('US AE')],
  ['nas', lista('PH BS MV MH SB KM SC')],
]
const EN_THE = lista('US GB AE NL PH DO CF CD CG BS GM MV MH SB KM SC VA')
const ES: [string, Set<string>][] = [['el ', lista('GB EH')], ['los ', lista('US AE NL')], ['la ', lista('DO CF CD VA IN')], ['las ', lista('BS MV MH SB KM SC')]]

// Nos outros idiomas o nome do país precisaria mudar de forma (declinação): fica a frase com dois-pontos.
export function fraseToque(id: string, nome: string): string {
  if (IDIOMA === 'pt') return `Toque ${PT.find(([, l]) => l.has(id))?.[0] ?? 'no'} ${nome}`
  if (IDIOMA === 'en') return `Tap ${EN_THE.has(id) ? 'the ' : ''}${nome}`
  if (IDIOMA === 'es') return `Toca en ${ES.find(([, l]) => l.has(id))?.[0] ?? ''}${nome}`
  return TEXTOS.boasVindas.toque(nome)
}
