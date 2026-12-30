import { salvar } from './salvar'
// Recorde = menor tempo (ms) para concluir um quiz num modo. Falha de armazenamento só não grava o recorde.
export type Modo = 'clicar' | 'digitar'

// Cada dificuldade tem o seu recorde; "fronteiras" mantém a chave antiga.
const chave = (quizId: string, modo: Modo, dificuldade: string) => `seterra:recorde:${quizId}:${modo}${dificuldade === 'fronteiras' ? '' : `:${dificuldade}`}`

// Limite da contagem regressiva: o recorde de clicar da dificuldade; sem fronteiras ainda sem recorde, o do quiz com fronteiras (o 100% que liberou o modo).
export function limiteDoRelogio(quizId: string, dificuldade: string): number | null {
  return lerRecorde(quizId, 'clicar', dificuldade) ?? lerRecorde(quizId, 'clicar', 'fronteiras')
}
export function lerRecorde(quizId: string, modo: Modo, dificuldade = 'fronteiras'): number | null {
  try {
    const bruto = localStorage.getItem(chave(quizId, modo, dificuldade))
    const n = bruto === null ? NaN : Number(bruto)
    return Number.isFinite(n) && n > 0 ? n : null
  } catch {
    return null
  }
}

// Modo sem fronteira de cada quiz: liberado na primeira vez que a pessoa fecha o quiz com 100% no modo com fronteira.
export const chaveSemFronteira = (quizId: string) => `seterra:sem-fronteira:${quizId}`

export function semFronteiraLiberado(quizId: string): boolean {
  try {
    return localStorage.getItem(chaveSemFronteira(quizId)) !== null
  } catch {
    return false
  }
}

export function liberarSemFronteira(quizId: string): void {
  try {
    salvar(chaveSemFronteira(quizId), '1')
  } catch {
    // armazenamento indisponível: fica para a próxima vez
  }
}

export function registrarRecorde(quizId: string, modo: Modo, tempoMs: number, dificuldade = 'fronteiras'): void {
  try {
    const atual = lerRecorde(quizId, modo, dificuldade)
    if (atual === null || tempoMs < atual) salvar(chave(quizId, modo, dificuldade), String(tempoMs))
  } catch {
    // armazenamento indisponível: segue sem gravar
  }
}
