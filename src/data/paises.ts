// Países com capital (world.json, 198 de 198) e bandeiras offline (flag-icons, empacotadas pelo Vite).
import mundo from './world.json'

export interface Pais {
  alpha2: string
  nome: string
  capitais: string[]
  continente: string
  subregiao: string
  // Longitude e latitude da primeira capital.
  posicao?: [number, number]
}

interface PaisBruto {
  alpha2: string
  nome: string
  capitais: { nomePt: string; lat: number; lon: number }[]
  bandeira: string
}
interface SubBruta {
  nome: string
  paises: PaisBruto[]
}
interface ContBruto {
  continente: string
  subregioes: SubBruta[]
}

export const PAISES: Pais[] = (mundo as ContBruto[]).flatMap((c) =>
  c.subregioes.flatMap((s) =>
    s.paises.map((p) => ({ alpha2: p.alpha2, nome: p.nome, capitais: p.capitais.map((k) => k.nomePt), continente: c.continente, subregiao: s.nome, posicao: p.capitais[0] && [p.capitais[0].lon, p.capitais[0].lat] as [number, number] })),
  ),
)

// Territórios com quiz de ilhas próprio. Não são países: ficam fora de todos os outros quizzes.
export const TERRITORIOS_COM_ILHAS = [
  { alpha2: 'GL', nome: 'Groenlândia', continente: 'Américas' },
  { alpha2: 'TC', nome: 'Ilhas Turcas e Caicos', continente: 'Américas' },
  { alpha2: 'VG', nome: 'Ilhas Virgens Britânicas', continente: 'Américas' },
  { alpha2: 'FO', nome: 'Ilhas Faroé', continente: 'Europa' },
  { alpha2: 'CK', nome: 'Ilhas Cook', continente: 'Oceania' },
  { alpha2: 'FK', nome: 'Ilhas Malvinas', continente: 'Américas' },
  { alpha2: 'GS', nome: 'Geórgia do Sul e Sandwich do Sul', continente: 'Américas' },
  { alpha2: 'AQ', nome: 'Antártida', continente: 'Antártida' },
  // Vários países juntos, com código de uso livre (não é de país nenhum).
  { alpha2: 'XC', nome: 'Caribe', continente: 'Américas' },
  { alpha2: 'XT', nome: 'Caribe: países e territórios', continente: 'Américas' },
]

// Chave: alpha-2 em maiúsculas (como em world.json), a partir do nome do arquivo em minúsculas.
const arquivos = import.meta.glob('../../node_modules/flag-icons/flags/4x3/*.svg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
// Só os códigos de país (duas letras); bandeiras de regiões e de territórios com outro código ficam de fora.
export const BANDEIRAS: Record<string, string> = Object.fromEntries(
  Object.entries(arquivos).flatMap(([caminho, url]) => {
    const codigo = caminho.match(/\/([a-z]{2})\.svg$/)?.[1]
    return codigo ? [[codigo.toUpperCase(), url]] : []
  }),
)
