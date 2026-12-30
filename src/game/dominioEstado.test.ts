import { beforeEach, expect, it } from 'vitest'
import { dominioEstado, registrarProgresso, salvarNiveis } from './dominio'

let memoria: Map<string, string>

beforeEach(() => {
  memoria = new Map()
  globalThis.localStorage = {
    getItem: (k: string) => memoria.get(k) ?? null,
    setItem: (k: string, v: string) => void memoria.set(k, String(v)),
    removeItem: (k: string) => void memoria.delete(k),
    key: (i: number) => Array.from(memoria.keys())[i] ?? null,
    get length() {
      return memoria.size
    },
  } as unknown as Storage
})

it('100% no nível de 5 cidades, com 4 níveis, vale 25% do estado', () => {
  salvarNiveis('SP', 4)
  registrarProgresso('SP', 5, { acertos: 5, total: 5, tempoMs: 7000, completo: true })
  expect(dominioEstado('SP')).toBeCloseTo(0.25)
})

it('estado com um nível só: 100% nele vale 100% do estado', () => {
  salvarNiveis('XX', 1)
  registrarProgresso('XX', 5, { acertos: 7, total: 7, tempoMs: 7000, completo: true })
  expect(dominioEstado('XX')).toBe(1)
})

it('sem nível feito, o estado está em 0', () => {
  expect(dominioEstado('SP')).toBe(0)
})
