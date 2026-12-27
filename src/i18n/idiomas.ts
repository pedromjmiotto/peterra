// Idioma da interface. TEXTOS é uma ligação viva: ao trocar o idioma, quem renderiza de novo já lê o novo dicionário.
import { en } from './en'
import { montarTextos } from './montar'
import { pt, type Textos } from './pt'

// Nome de cada idioma na própria língua, para o seletor.
export const NOMES_IDIOMAS = {
  pt: 'Português', en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch', it: 'Italiano', nl: 'Nederlands', pl: 'Polski', ro: 'Română', cs: 'Čeština', sv: 'Svenska', hu: 'Magyar', id: 'Bahasa Indonesia', sw: 'Kiswahili', ha: 'Hausa', yo: 'Yorùbá', az: 'Azərbaycan', uz: "Oʻzbekcha", fil: 'Filipino',
  af: 'Afrikaans', am: 'አማርኛ', ar: 'العربية', as: 'অসমীয়া', be: 'Беларуская', bg: 'Български', bn: 'বাংলা', bs: 'Bosanski', ca: 'Català', cy: 'Cymraeg', da: 'Dansk', el: 'Ελληνικά', et: 'Eesti', eu: 'Euskara', fa: 'فارسی',
  fi: 'Suomi', ga: 'Gaeilge', gl: 'Galego', gu: 'ગુજરાતી', he: 'עברית', hi: 'हिन्दी', hr: 'Hrvatski', is: 'Íslenska', ja: '日本語', jv: 'Basa Jawa', kk: 'Қазақша', kn: 'ಕನ್ನಡ', ko: '한국어', ky: 'Кыргызча', lb: 'Lëtzebuergesch',
  lt: 'Lietuvių', lv: 'Latviešu', mk: 'Македонски', ml: 'മലയാളം', mn: 'Монгол', mr: 'मराठी', ms: 'Bahasa Melayu', mt: 'Malti', my: 'မြန်မာ', nb: 'Norsk bokmål', ne: 'नेपाली', or: 'ଓଡ଼ିଆ', pa: 'ਪੰਜਾਬੀ', ru: 'Русский', sk: 'Slovenčina',
  sl: 'Slovenščina', so: 'Soomaali', sq: 'Shqip', sr: 'Српски', ta: 'தமிழ்', te: 'తెలుగు', th: 'ไทย', tk: 'Türkmençe', tr: 'Türkçe', uk: 'Українська', ur: 'اردو', vi: 'Tiếng Việt', xh: 'IsiXhosa', zh: '中文', zu: 'IsiZulu',
}

export type Idioma = keyof typeof NOMES_IDIOMAS
// Ordem do seletor: alfabética, pelo nome que a pessoa lê.
export const IDIOMAS = (Object.keys(NOMES_IDIOMAS) as Idioma[]).sort((a, b) => NOMES_IDIOMAS[a].localeCompare(NOMES_IDIOMAS[b], 'pt'))

// Cada idioma é um arquivo à parte, trazido quando escolhido: todos juntos, atrasavam a abertura do app. O português e o inglês (reserva) vêm sempre.
const ARQUIVOS = import.meta.glob<Partial<Record<string, Textos>>>(['./*.ts', '!./*.test.ts', '!./idiomas.ts', '!./preparar-testes.ts', '!./montar.ts', '!./pt.ts', '!./en.ts'])
// Os idiomas de 2026-12-26 em diante são uma linha por frase (montar.ts).
const EM_LINHAS = import.meta.glob<string>(['./textos/*.txt', '!./textos/en.txt'], { query: '?raw', import: 'default' })
// Nomes de países, moedas, línguas e lugares nesses idiomas (scripts/dados/build-nomes-novos.mjs). `estados` e `capitais` pelo id do estado; `nomes`, do inglês para o idioma.
type Nomes = { paises: Record<string, string>; aceitos: Record<string, string>; datas?: { dias: string[]; meses: string[] }; estados: Record<string, string>; capitais: Record<string, string>; nomes: Record<string, string> }
const ARQUIVOS_NOMES = import.meta.glob<Nomes>('./nomes/*.json', { import: 'default' })
const NOMES: Partial<Record<Idioma, Nomes>> = {}
export const nomesDe = (idioma: Idioma = IDIOMA): Nomes | undefined => NOMES[idioma]
// Notas dos territórios em disputa: "Em disputa." na primeira linha e depois "nome|nota", na ordem de disputas.json. Sem o arquivo, vale o inglês.
const ARQUIVOS_DISPUTAS = import.meta.glob<string>('./disputas/*.txt', { query: '?raw', import: 'default' })
const DISPUTAS: Partial<Record<Idioma, string[]>> = {}
export const disputasDe = (): string[] | undefined => DISPUTAS[IDIOMA]
type Montado = Partial<Pick<ReturnType<typeof montarTextos>, 'cores' | 'divisoes'>>
const DICIONARIOS: Partial<Record<Idioma, Textos & Montado>> = { pt, en }
// O que não é texto de tela: as cores do modo daltonismo e os nomes das divisões dos países.
export const extrasDe = (idioma: Idioma): Montado => DICIONARIOS[idioma] ?? {}

// Chame antes de `definirIdioma`. Devolve nada quando o idioma já está pronto.
export function carregarIdioma(idioma: Idioma): Promise<void> | undefined {
  if (DICIONARIOS[idioma]) return
  const emLinhas = EM_LINHAS[`./textos/${idioma}.txt`]
  if (emLinhas) return Promise.all([emLinhas(), ARQUIVOS_NOMES[`./nomes/${idioma}.json`](), ARQUIVOS_DISPUTAS[`./disputas/${idioma}.txt`]?.()]).then(([t, n, d]) => {
    NOMES[idioma] = n
    DISPUTAS[idioma] = d?.trim().split(/\r?\n/)
    DICIONARIOS[idioma] = montarTextos(idioma, t)
  })
  return ARQUIVOS[`./${idioma}.ts`]().then((m) => { DICIONARIOS[idioma] = m[idioma] })
}

export let IDIOMA: Idioma = 'pt'

// O navegador não traz a pontuação dos números destes idiomas. Cada um usa o formato igual ao seu no CLDR.
// O xhosa não tem igual (1 234.5) e fica com o inglês. Os que têm algarismos próprios usam os comuns ("latn"), como no resto da tela.
const NUMEROS_COMO: Partial<Record<string, string>> = {
  az: 'de', uz: 'cs', ha: 'en', yo: 'en', be: 'bg', sq: 'bg', bs: 'hr', eu: 'de', gl: 'de', is: 'de', jv: 'id', lb: 'de', mk: 'de', kk: 'ru', ky: 'ru', tk: 'ru',
  cy: 'en', ga: 'en', mt: 'en', mn: 'en', so: 'en', xh: 'en', zu: 'en', my: 'en', as: 'hi', ne: 'hi', or: 'hi', pa: 'hi', bn: 'bn-u-nu-latn', mr: 'mr-u-nu-latn', fa: 'fa-u-nu-latn', ar: 'ar-u-nu-latn', ur: 'ur-u-nu-latn',
}
// Entre os nomes de uma lista.
export const virgula = () => (['ar', 'fa', 'ur'].includes(IDIOMA) ? '، ' : ['ja', 'zh'].includes(IDIOMA) ? '、' : ', ')

// Escritos da direita para a esquerda.
export const DA_DIREITA: string[] = ['ar', 'fa', 'he', 'ur']

export let LOCALE_NUMEROS: string = 'pt'
export let TEXTOS: Textos = pt

export function definirIdioma(idioma: Idioma): void {
  IDIOMA = idioma
  LOCALE_NUMEROS = NUMEROS_COMO[idioma] ?? idioma
  TEXTOS = DICIONARIOS[idioma] ?? en
}

// O valor do próprio idioma, sem reserva: o do dado ou, nos idiomas com arquivo de nomes, o nome em inglês traduzido (lista de nomes: um a um).
export function proprio<T>(valores: Partial<Record<Idioma, T>> | undefined, idioma: Idioma = IDIOMA): T | undefined {
  if (!valores || valores[idioma] !== undefined) return valores?.[idioma]
  const nomes = NOMES[idioma]?.nomes
  const { en } = valores
  if (!nomes || !en) return undefined
  return (Array.isArray(en) ? en.map((n) => nomes[n] ?? n) : nomes[en as string]) as T | undefined
}

// Escolhe o valor do idioma atual; sem valor próprio, usa o inglês e depois o português.
export function porIdioma<T>(valores: Partial<Record<Idioma, T>>, idioma: Idioma = IDIOMA): T | undefined {
  return proprio(valores, idioma) ?? valores.en ?? valores.pt
}

// Texto de um dado com um campo por idioma (ex.: { pt, en, es, fr }); sem o idioma, cai no inglês e no português.
export function textoDe(obj: object, idioma: Idioma = IDIOMA): string {
  return porIdioma(obj as Partial<Record<Idioma, string>>, idioma) ?? ''
}

// O mesmo para dado com identificador em `id`, que é também o código do indonésio: nesse idioma o nome vem de `nomeId`.
export function textoDeItem(item: { id: string; nomeId?: string }): string {
  return textoDe({ ...item, id: item.nomeId })
}
