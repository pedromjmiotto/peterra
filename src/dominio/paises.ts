import NOMES_PAISES from '../data/estadosAmericaPaises.json'
import MUNDO from '../data/world.json'
import { temQuizCapitais, temQuizEstados } from '../game/dominio'

export type Regiao = 'Américas' | 'Europa' | 'África' | 'Ásia' | 'Oceania'
// 'estados': quizzes de estados. 'cidades': só cidades, liberadas pelos estados. 'capitais': só as capitais dos estados.
export type Alcance = 'estados' | 'cidades' | 'capitais'

export const PAISES: Record<string, string> = { ...NOMES_PAISES, US: 'Estados Unidos' }
const DO_MUNDO = MUNDO.flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => p.alpha2)))

// Kiribati, Mônaco e Saara Ocidental têm uma região só: no modo Estados a tela deles abria sem nenhum quiz.
const TEM = { estados: temQuizEstados, capitais: temQuizCapitais, cidades: () => true }
export const paisesDo = (alcance: Alcance) => DO_MUNDO.filter((a) => a in PAISES && TEM[alcance](a))
