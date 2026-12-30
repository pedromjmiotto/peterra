import { nomeAtual } from './usuarios'

// Países de um continente que a pessoa já acertou em capitais ou bandeiras (uma vez basta).
const chave = (nome: string, modo: string) => `seterra:cont-itens:${nomeAtual()}:${nome}:${modo}`

export function lerItensAcertados(nome: string, modo: string): Set<string> {
  try {
    return new Set<string>(JSON.parse(localStorage.getItem(chave(nome, modo)) ?? '[]'))
  } catch {
    return new Set()
  }
}

export function marcarItemAcertado(nome: string, modo: string, alpha2: string): void {
  const acertados = lerItensAcertados(nome, modo)
  if (acertados.has(alpha2)) return
  acertados.add(alpha2)
  localStorage.setItem(chave(nome, modo), JSON.stringify([...acertados]))
}

// Porcentagem de um modo só (capitais ou bandeiras): quantos dos países do modo já foram acertados.
export function progressoModo(nome: string, modo: string, elegiveis: string[]): number {
  return elegiveis.length ? elegiveis.filter((id) => lerItensAcertados(nome, modo).has(id)).length / elegiveis.length : 0
}
