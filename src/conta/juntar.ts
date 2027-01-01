// Junta o progresso da nuvem ao do aparelho sem perder nada do aparelho.
type Dados = Record<string, string>

function unir(local: unknown, nuvem: unknown, maior: boolean): unknown {
  if (local === undefined) return nuvem
  if (Array.isArray(local) && Array.isArray(nuvem)) {
    const vistos = new Set(local.map((x) => JSON.stringify(x)))
    return [...local, ...nuvem.filter((x) => !vistos.has(JSON.stringify(x)))]
  }
  if (local && nuvem && typeof local === 'object' && typeof nuvem === 'object') {
    const [a, b] = [local as Record<string, unknown>, nuvem as Record<string, unknown>]
    return Object.fromEntries([...new Set([...Object.keys(a), ...Object.keys(b)])].map((k) => [k, unir(a[k], b[k], maior)]))
  }
  return maior && typeof local === 'number' && typeof nuvem === 'number' ? Math.max(local, nuvem) : local
}

export function juntar(local: Dados, nuvem: Dados): Dados {
  const saida: Dados = { ...nuvem, ...local }
  for (const k of Object.keys(local)) {
    if (!(k in nuvem) || k === 'seterra:config') continue
    try {
      // Nas estatísticas os números são contagens: vale a maior. No resto, empate é do aparelho.
      const v = unir(JSON.parse(local[k]), JSON.parse(nuvem[k]), k === 'seterra:estatisticas') as { lista?: unknown[] }
      // Mais de 5 nomes faria a lista de jogadores ser descartada.
      if (k === 'seterra:usuarios') v.lista = v.lista?.slice(0, 5)
      saida[k] = JSON.stringify(v)
    } catch {
      // Texto simples (não JSON): fica o do aparelho.
    }
  }
  return saida
}
