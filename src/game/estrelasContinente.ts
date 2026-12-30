import type { Pais } from '../data/paises'
import { quizzesJogados } from './catalogo'
import { fracaoEstados } from './dominio'
import { lerEstatisticas } from './estatisticas'
import { progressoModo } from './itensContinente'
import { paisesDo } from '../dominio/paises'

const MODOS = ['pais-capital', 'capital-pais', 'bandeira-pais', 'pais-bandeira'] as const

// Três estrelas por continente: quizzes de país feitos (grupos incluídos), estados completos e capitais e bandeiras a 100% nos quatro modos.
export function estrelasDoContinente(nome: string, quizIds: string[], paises: Pais[]): boolean[] {
  const jogados = quizzesJogados(lerEstatisticas())
  const doContinente = new Set(paises.map((p) => p.alpha2))
  const comEstados = paisesDo('estados').filter((a) => doContinente.has(a))
  const comCapital = paises.filter((p) => p.capitais.length > 0).map((p) => p.alpha2)
  const todos = paises.map((p) => p.alpha2)
  return [
    quizIds.every((id) => jogados.has(id)),
    comEstados.length > 0 && comEstados.every((a) => fracaoEstados(a) >= 1),
    MODOS.every((m) => progressoModo(nome, m, m.includes('capital') ? comCapital : todos) >= 1),
  ]
}
