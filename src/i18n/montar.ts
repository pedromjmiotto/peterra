import { en } from './en'
import type { Textos } from './pt'

type No = { [k: string]: unknown }
type Extras = { cores: [[string, string], [string, string]]; divisoes: string }

// O navegador do celular não traz a regra de plural destes idiomas: cada um usa a de um igual ao seu no CLDR.
const PLURAL_COMO: Record<string, string> = {
  be: 'uk', bs: 'hr', eu: 'en', gl: 'en', is: 'en', kk: 'en', ky: 'en', lb: 'en', mk: 'en', mn: 'en', ne: 'en', or: 'en', as: 'hi', pa: 'fr', so: 'en', sq: 'en', tk: 'en', xh: 'en', zu: 'hi', jv: 'id', my: 'id',
}

// Os textos dos idiomas novos são uma linha por frase, na ordem de en.ts, em blocos de até 20 que começam por "@".
// {0} e {1} são os valores; {0|uma|várias} escolhe pelo número, nas categorias de plural do idioma (one, few, many... e other).
export function montarTextos(idioma: string, arquivo: string): Textos & Extras {
  const linhas = arquivo.split(/\r?\n/).filter((l) => l && l[0] !== '@')
  const regra = new Intl.PluralRules(PLURAL_COMO[idioma] ?? idioma)
  const ordem = ['zero', 'one', 'two', 'few', 'many', 'other'].filter((c) => regra.resolvedOptions().pluralCategories.includes(c as Intl.LDMLPluralRule))
  const encaixar = (frase: string, valores: unknown[]) =>
    frase.replace(/\{(\d)((?:\|[^|}]*)*)\}/g, (_, i: string, formas: string) => {
      const v = valores[+i]
      if (!formas) return String(typeof v === 'object' && v ? (v as { varios: string }).varios : v)
      return formas.slice(1).split('|')[ordem.indexOf(regra.select(Number(v)))]
    })
  let n = 0
  const andar = (modelo: No): unknown => {
    const novo = Object.entries(modelo).map(([k, v]) => {
      if (k === 'titulo' && v === 'PeTerra') return [k, v]
      if (v && typeof v === 'object') return [k, andar(v as No)]
      const frase = linhas[n++] ?? ''
      if (typeof v !== 'function') return [k, frase]
      return [k, (...valores: unknown[]) => {
        const texto = encaixar(frase, valores)
        return k === 'quizEstados' ? texto[0].toUpperCase() + texto.slice(1) : texto
      }]
    })
    return Array.isArray(modelo) ? novo.map(([, v]) => v) : Object.fromEntries(novo)
  }
  const textos = andar(en as unknown as No) as Textos
  const [verde, azul, vermelho, laranja, divisoes] = linhas.slice(n)
  return { ...textos, cores: [[verde, azul], [vermelho, laranja]], divisoes }
}
