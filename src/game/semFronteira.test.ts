import { beforeEach, expect, it } from 'vitest'
import { liberarSemFronteira, semFronteiraLiberado } from './recordes'
import { zerarQuiz } from './zerar'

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

it('sem fronteiras fica liberado por quiz e some quando o quiz é zerado', () => {
  expect(semFronteiraLiberado('europa')).toBe(false)
  liberarSemFronteira('europa')
  expect(semFronteiraLiberado('europa')).toBe(true)
  expect(semFronteiraLiberado('africa')).toBe(false)
  zerarQuiz('europa')
  expect(semFronteiraLiberado('europa')).toBe(false)
})
