import { lerConfig } from './config'
import { IDIOMA } from './textos'
import { extrasDe, type Idioma } from './i18n/idiomas'

// No modo daltonismo o mapa troca verde por azul e vermelho por laranja (index.css): a ajuda, que cita o vermelho, acompanha.
export const TROCAS: Partial<Record<Idioma, [vermelho: string, laranja: string]>> = {
  pt: ['Vermelho:', 'Laranja:'],
  en: ['Red:', 'Orange:'],
  es: ['Rojo:', 'Naranja:'],
  fr: ['Rouge :', 'Orange :'],
  it: ['Rosso:', 'Arancione:'],
  de: ['Rot:', 'Orange:'],
  nl: ['Rood:', 'Oranje:'],
  sv: ['Rött:', 'Orange:'],
  pl: ['Czerwony:', 'Pomarańczowy:'],
  cs: ['Červená:', 'Oranžová:'],
  hu: ['Piros:', 'Narancssárga:'],
  ro: ['Roșu:', 'Portocaliu:'],
  id: ['Merah:', 'Oranye:'],
  fil: ['Pula:', 'Kahel:'],
  az: ['Qırmızı:', 'Narıncı:'],
  uz: ['Qizil:', 'To‘q sariq:'],
  sw: ['Nyekundu:', 'Rangi ya machungwa:'],
  ha: ['Ja:', 'Launin lemu:'],
  yo: ['Pupa:', 'Àwọ̀ ọsàn:'],
}

export const trocarCores = (texto: string, idioma: Idioma): string => {
  const cores = TROCAS[idioma] ?? extrasDe(idioma).cores
  return cores ? texto.replace(...cores) : texto
}

export const textoComCores = (texto: string): string => (lerConfig().daltonico ? trocarCores(texto, IDIOMA) : texto)
