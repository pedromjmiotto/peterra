import type { Caixa } from './rotulos'

export const TAMANHO_SETA = 56

// 0° aponta para a direita; positivo desce.
export const angulo = (x: number, y: number, ateX: number, ateY: number) => (Math.atan2(ateY - y, ateX - x) * 180) / Math.PI

// Onde fica a seta quando o país pedido está fora da tela: presa na borda (no canto, se ele está na diagonal),
// apontando para ele. Caixas em pixels da tela. Sem seta se qualquer parte dele aparece.
export function rumo(alvo: [[number, number], [number, number]], ponto: [number, number], livre: Caixa): { x: number; y: number; graus: number } | null {
  const sobra = (a0: number, a1: number, b0: number, b1: number) => Math.min(a1, b1) - Math.max(a0, b0)
  const [[x0, y0], [x1, y1]] = alvo
  const dentro = ponto[0] >= livre.x && ponto[0] <= livre.x + livre.w && ponto[1] >= livre.y && ponto[1] <= livre.y + livre.h
  if (dentro || (sobra(x0, x1, livre.x, livre.x + livre.w) > 8 && sobra(y0, y1, livre.y, livre.y + livre.h) > 8)) return null
  const meio = TAMANHO_SETA / 2 + 4
  const prender = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
  const x = prender(ponto[0], livre.x + meio, livre.x + livre.w - meio)
  const y = prender(ponto[1], livre.y + meio, livre.y + livre.h - meio)
  return { x, y, graus: angulo(x, y, ...ponto) }
}
