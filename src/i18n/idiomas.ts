// Idioma da interface. TEXTOS é uma ligação viva: ao trocar o idioma, quem renderiza de novo já lê o novo dicionário.
import { en } from './en'
import { montarTextos } from './montar'
import { pt, type Textos } from './pt'

// Nome de cada idioma na própria língua, para o seletor.
export const NOMES_IDIOMAS = {
  pt: 'Português', en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch', it: 'Italiano', nl: 'Nederlands', pl: 'Polski', ro: 'Română', cs: 'Čeština', sv: 'Svenska', hu: 'Magyar', id: 'Bahasa Indonesia', sw: 'Kiswahili', ha: 'Hausa', yo: 'Yorùbá', az: 'Azərbaycan', uz: "Oʻzbekcha", fil: 'Filipino',
}

export type Idioma = keyof typeof NOMES_IDIOMAS
// Ordem do seletor: alfabética, pelo nome que a pessoa lê.
export const IDIOMAS = (Object.keys(NOMES_IDIOMAS) as Idioma[]).sort((a, b) => NOMES_IDIOMAS[a].localeCompare(NOMES_IDIOMAS[b], 'pt'))

// Cada idioma é um arquivo à parte, trazido quando escolhido: todos juntos, atrasavam a abertura do app. O português e o inglês (reserva) vêm sempre.
const ARQUIVOS = import.meta.glob<Partial<Record<string, Textos>>>(['./*.ts', '!./*.test.ts', '!./idiomas.ts', '!./preparar-testes.ts', '!./montar.ts', '!./pt.ts', '!./en.ts'])
// Os idiomas de 2026-12-26 em diante são uma linha por frase (montar.ts).
const EM_LINHAS = import.meta.glob<string>(['./textos/*.txt', '!./textos/en.txt'], { query: '?raw', import: 'default' })
type Montado = Partial<Pick<ReturnType<typeof montarTextos>, 'cores' | 'divisoes'>>
const DICIONARIOS: Partial<Record<Idioma, Textos & Montado>> = { pt, en }
// O que não é texto de tela: as cores do modo daltonismo e os nomes das divisões dos países.
export const extrasDe = (idioma: Idioma): Montado => DICIONARIOS[idioma] ?? {}

// Chame antes de `definirIdioma`. Devolve nada quando o idioma já está pronto.
export function carregarIdioma(idioma: Idioma): Promise<void> | undefined {
  if (DICIONARIOS[idioma]) return
  const emLinhas = EM_LINHAS[`./textos/${idioma}.txt`]
  if (emLinhas) return emLinhas().then((t) => { DICIONARIOS[idioma] = montarTextos(idioma, t) })
  return ARQUIVOS[`./${idioma}.ts`]().then((m) => { DICIONARIOS[idioma] = m[idioma] })
}

export let IDIOMA: Idioma = 'pt'

// O navegador não traz a pontuação dos números destes idiomas. Cada um usa o formato igual ao seu no CLDR.
const NUMEROS_COMO: Partial<Record<Idioma, Idioma>> = { az: 'de', uz: 'cs', ha: 'en', yo: 'en' }
export let LOCALE_NUMEROS: Idioma = 'pt'
export let TEXTOS: Textos = pt

export function definirIdioma(idioma: Idioma): void {
  IDIOMA = idioma
  LOCALE_NUMEROS = NUMEROS_COMO[idioma] ?? idioma
  TEXTOS = DICIONARIOS[idioma] ?? en
}

// Escolhe o valor do idioma atual; sem valor próprio, usa o inglês e depois o português.
export function porIdioma<T>(valores: Partial<Record<Idioma, T>>, idioma: Idioma = IDIOMA): T | undefined {
  return valores[idioma] ?? valores.en ?? valores.pt
}

// Texto de um dado com um campo por idioma (ex.: { pt, en, es, fr }); sem o idioma, cai no inglês e no português.
export function textoDe(obj: object, idioma: Idioma = IDIOMA): string {
  const v = obj as Partial<Record<Idioma, string>>
  return v[idioma] ?? v.en ?? v.pt ?? ''
}

// O mesmo para dado com identificador em `id`, que é também o código do indonésio: nesse idioma o nome vem de `nomeId`.
export function textoDeItem(item: { id: string; nomeId?: string }): string {
  return textoDe({ ...item, id: item.nomeId })
}
