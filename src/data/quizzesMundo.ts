// Quizzes do mundo, gerados de world.json: um por sub-região, um por continente e um com o mundo inteiro.
// Centro de cada quiz vem de enquadramentos.json (scripts/dados/build-mapa.mjs).
import mundo from './world.json'
import enquadramentos from './enquadramentos.json'
import gruposRegiao from './gruposRegiao.json'
import quizPaises from './quizPaises.json'
import { TERRITORIOS } from './territorios'

export interface QuizMundo {
  id: string
  titulo: string
  itens: string[] // ids alpha-2
  centro: [number, number]
  // Faixa de latitude do zoom inicial (só quiz de continente que pede).
  faixaLat?: [number, number]
}

export interface Continente {
  nome: string
  quiz: QuizMundo
  subregioes: QuizMundo[]
}

// Ordem de estudo pedida. Ásia 1 a 5 montada por mim: Central, Oriental, do Sul, Sudeste, Ocidental.
const ORDEM_SUBREGIOES = [
  'América do Sul',
  'América Central (incl. Caribe)',
  'América do Norte',
  'Europa Ocidental',
  'Europa Oriental',
  'África Setentrional',
  'África Ocidental',
  'África Central',
  'África Oriental',
  'África Meridional',
  'Ásia Central',
  'Ásia Oriental',
  'Ásia do Sul',
  'Sudeste Asiático',
  'Ásia Ocidental',
  'Austrália e Nova Zelândia',
  'Melanésia',
  'Micronésia',
  'Polinésia',
]
const ORDEM_CONTINENTES = ['Américas', 'Europa', 'África', 'Ásia', 'Oceania']

interface Cont {
  continente: string
  subregioes: { nome: string; paises: { alpha2: string }[] }[]
}
const dados = mundo as Cont[]
const CENTROS = enquadramentos as Record<string, { centro: number[] }>

// Europa abre da ponta da Itália (Sicília) até o norte da Noruega (71°N); o resto a pessoa alcança com zoom.
export const FAIXA_LAT_EUROPA: [number, number] = [36, 90]
// Faixa de latitude de cada mapa (sul, norte), calculada das partes principais dos países (sem ilhas distantes, como a Terra Adélie da França). Sul abaixo de -50 vira polo sul.
const FAIXA_LAT: Record<string, [number, number]> = {
  'cont:Europa': FAIXA_LAT_EUROPA,
  'sub:Europa Ocidental': [25, 90],
  'sub:Europa Oriental': [39, 90],
  'sub:Ásia do Sul': [1, 90],
  'sub:Ásia Ocidental': [10, 90],
  'sub:Sudeste Asiático': [-13, 90],
  'sub:Ásia Oriental': [16, 90],
  'sub:Ásia Central': [33, 90],
  'sub:África Setentrional': [2, 45],
  'sub:África Ocidental': [-2, 40],
  'sub:África Central': [-18, 90],
  'sub:África Oriental': [-27, 90],
  'sub:África Meridional': [-35, 90],
  'sub:Austrália e Nova Zelândia': [-47, 90],
  'sub:Melanésia': [-40, 12],
  'sub:Micronésia': [-20, 30],
  'sub:Polinésia': [-36, 6],
  'sub:América do Sul': [-90, 90],
  'sub:América Central (incl. Caribe)': [5, 90],
  'sub:América do Norte': [22, 90],
  'cont:Ásia': [-13, 90],
  'cont:África': [-49, 90],
  'cont:Américas': [-90, 90],
  'grupo:norte-central': [5, 90],
  'grupo:sul-caribe': [-90, 90],
  'grupo:ue': FAIXA_LAT_EUROPA,
  'grupo:benelux': [45, 90],
  'grupo:escandinavia': [50, 90],
  'grupo:caribe': [5, 90],
  'cont:Oceania': [-90, 90],
}

const quiz = (id: string, titulo: string, chave: string, itens: string[]): QuizMundo => ({
  id,
  titulo,
  itens,
  centro: [CENTROS[chave].centro[0], CENTROS[chave].centro[1]],
  faixaLat: FAIXA_LAT[id],
})

export const QUIZ_MUNDO = quiz(
  'mundo',
  'Mundo inteiro',
  'Mundo inteiro',
  dados.flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((p) => p.alpha2))),
)

export const CONTINENTES: Continente[] = ORDEM_CONTINENTES.map((nome) => {
  const cont = dados.find((c) => c.continente === nome)!
  const subregioes = ORDEM_SUBREGIOES.flatMap((s) => {
    const sub = cont.subregioes.find((x) => x.nome === s)
    return sub ? [quiz(`sub:${s}`, s, s, sub.paises.map((p) => p.alpha2))] : []
  })
  return {
    nome,
    quiz: quiz(`cont:${nome}`, nome, nome, subregioes.flatMap((s) => s.itens)),
    subregioes,
  }
})

// Américas em dois quizzes de países, pelos grupos de gruposRegiao.json (1 = norte e centro; 2 e 3 = sul e Caribe).
const GRUPO_REGIAO = gruposRegiao as Record<string, number>
const doGrupos = (...g: number[]) => Object.keys(GRUPO_REGIAO).filter((a) => g.includes(GRUPO_REGIAO[a]))
export const QUIZZES_AMERICAS: QuizMundo[] = [
  quiz('grupo:norte-central', 'América do Norte e Central', 'Américas', doGrupos(1)),
  quiz('grupo:sul-caribe', 'América do Sul e Caribe', 'Américas', doGrupos(2, 3)),
]

// Grupos que as pessoas conhecem pelo nome. UE: os membros de quizPaises.json; Caribe: os países "Caribbean" da ONU (M49).
export const GRUPOS_CONHECIDOS: (QuizMundo & { continente: string })[] = ([
  ['grupo:ue', 'União Europeia', 'Europa', quizPaises.filter((p) => p.orgs.includes('ue')).map((p) => p.cca2)],
  ['grupo:benelux', 'Benelux', 'Europa', ['BE', 'NL', 'LU']],
  ['grupo:escandinavia', 'Escandinávia', 'Europa', ['DK', 'NO', 'SE']],
  ['grupo:caribe', 'Caribe', 'Américas', ['AG', 'BS', 'BB', 'CU', 'DM', 'DO', 'GD', 'HT', 'JM', 'KN', 'LC', 'TT', 'VC']],
] as [string, string, string, string[]][]).map(([id, titulo, continente, itens]) => ({ ...quiz(id, titulo, continente, itens), continente }))

// Continente inteiro mais os territórios em volta; o quiz normal e os recordes dele não mudam.
export const QUIZZES_TERRITORIOS: (QuizMundo & { continente: string })[] = CONTINENTES.map((c) => ({
  ...c.quiz,
  id: `terr:${c.nome}`,
  itens: [...c.quiz.itens, ...TERRITORIOS[c.nome]],
  continente: c.nome,
}))

export const QUIZZES_MUNDO: QuizMundo[] = [QUIZ_MUNDO, ...CONTINENTES.flatMap((c) => [c.quiz, ...c.subregioes]), ...QUIZZES_AMERICAS, ...GRUPOS_CONHECIDOS, ...QUIZZES_TERRITORIOS]
