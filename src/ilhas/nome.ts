import { IDIOMA } from '../textos'

// Onde o inglês não é a língua do lugar, "Krasin Island" é só a tradução da fonte: em português fica "Ilha Krasin".
const EM_INGLES = new Set(['AU', 'BS', 'BZ', 'CA', 'CK', 'FJ', 'FK', 'FM', 'GB', 'GS', 'IE', 'IN', 'KI', 'LK', 'MH', 'NG', 'NZ', 'PG', 'PH', 'PW', 'SB', 'SC', 'SG', 'TC', 'TO', 'TT', 'TZ', 'US', 'VC', 'VG', 'VU'])
// Só os idiomas em que a palavra vem antes do nome e não muda. O nome em si nunca é traduzido.
const ILHA: Partial<Record<string, [string, string]>> = { pt: ['Ilha', 'Ilhas'], es: ['Isla', 'Islas'], fr: ['Île', 'Îles'], it: ['Isola', 'Isole'], gl: ['Illa', 'Illas'], ca: ['Illa', 'Illes'] }
// Com uma palavra inglesa no nome ("Coal Mine Island", "South Pagai Island"), "Ilha" ficaria pela metade.
const INGLESA = /\b(Big|Small|Little|Great|Greater|Lesser|Lower|Upper|Minor|North|South|East|West|Cape|Castle|Coal|Chrysanthemum|Crooked|Deer|Destitute|Devil|Duke|High|Hunter|Meteorite|Mount|Pig|Pineapple|Pioneer|Possession|Princess|Rabbit|Royal|Society|St|Tooth|Transfiguration)\b/

// A fonte traz "île de la Tortue": no botão e na pergunta, o nome começa com maiúscula. O georgiano não usa maiúscula no começo.
const comMaiuscula = (nome: string, idioma: string) => (idioma === 'ka' ? nome : nome[0].toLocaleUpperCase(idioma) + nome.slice(1))

export function nomeDaIlha(pais: string, base: string, nomes: Record<string, string>, idioma: string = IDIOMA): string {
  const m = base.match(/^(.+) Island(s?)$/)
  const palavra = ILHA[idioma]
  if (nomes[idioma] || !m || !palavra || EM_INGLES.has(pais) || INGLESA.test(m[1])) return comMaiuscula(nomes[idioma] ?? base, idioma)
  return `${palavra[m[2] ? 1 : 0]} ${m[1]}`
}
