// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { entrar, sessao, sincronizar } from './servico'

afterEach(() => { vi.unstubAllGlobals(); localStorage.clear() })

describe('conta', () => {
  it('junta na primeira vez e depois não traz de volta o que foi apagado', async () => {
    let nuvem = { dados: { 'seterra:favoritos': '["nuvem"]', 'seterra:diario': '{"d":1}' } as Record<string, string>, atualizado_em: '1' }
    let vez = 1
    vi.stubGlobal('fetch', vi.fn(async (url: string, o: RequestInit) => {
      const corpo = o.body ? JSON.parse(o.body as string) : undefined
      if (url.includes('/auth/')) return Response.json({ access_token: 't', refresh_token: 'r', expires_in: 3600, user: { id: 'u', email: 'a@exemplo.invalid' } })
      if (corpo) nuvem = { dados: corpo.dados, atualizado_em: String(++vez) }
      return Response.json([nuvem])
    }))
    localStorage.setItem('seterra:favoritos', '["aparelho"]')
    expect(await entrar('a@exemplo.invalid', 'segredo1', false)).toBe(true)
    expect(await sincronizar()).toBe(true)
    expect(JSON.parse(localStorage.getItem('seterra:favoritos')!)).toEqual(['aparelho', 'nuvem'])
    expect(nuvem.dados['seterra:diario']).toBe('{"d":1}')
    expect(nuvem.dados['conta:sessao']).toBeUndefined()
    localStorage.removeItem('seterra:diario')
    expect(await sincronizar()).toBe(false)
    expect(localStorage.getItem('seterra:diario')).toBeNull()
    expect(nuvem.dados['seterra:diario']).toBeUndefined()
    expect(sessao()?.visto).toBe(String(vez))
  })
})
