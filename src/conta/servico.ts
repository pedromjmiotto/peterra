// Conta por e-mail no Supabase, pela API direta (sem biblioteca). Sem internet o jogo segue igual.
import { exportarProgresso, importarProgresso } from '../game/backup'
import { SUPABASE_CHAVE, SUPABASE_URL } from './chaves'
import { juntar } from './juntar'

export const CONTA_LIGADA = SUPABASE_URL !== '' && SUPABASE_CHAVE !== ''

// Fora do prefixo "seterra:": a sessão não vai para o arquivo exportado nem para a nuvem.
const CHAVE_SESSAO = 'conta:sessao'
interface Sessao { email: string; id: string; token: string; renovar: string; vence: number; visto?: string }

export const sessao = (): Sessao | null => {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_SESSAO) ?? 'null') as Sessao | null
  } catch {
    return null
  }
}
const guardar = (s: Sessao) => localStorage.setItem(CHAVE_SESSAO, JSON.stringify(s))
export const sair = () => localStorage.removeItem(CHAVE_SESSAO)

async function pedir(caminho: string, corpo?: unknown, token?: string, extra?: Record<string, string>) {
  const r = await fetch(SUPABASE_URL + caminho, {
    method: corpo ? 'POST' : 'GET',
    headers: { apikey: SUPABASE_CHAVE, 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }), ...extra },
    body: corpo ? JSON.stringify(corpo) : undefined,
  })
  const j = await r.json().catch(() => null)
  if (!r.ok) throw new Error(j?.error_code ?? j?.code ?? String(r.status))
  return j
}

interface Resposta { access_token?: string; refresh_token: string; expires_in: number; user: { id: string; email: string } }
const daResposta = (r: Resposta): Sessao => ({ email: r.user.email, id: r.user.id, token: r.access_token!, renovar: r.refresh_token, vence: Date.now() + r.expires_in * 1000 })

// Devolve falso quando a conta foi criada mas falta confirmar o e-mail.
export async function entrar(email: string, senha: string, criar: boolean): Promise<boolean> {
  const r = (await pedir(criar ? '/auth/v1/signup' : '/auth/v1/token?grant_type=password', { email, password: senha })) as Resposta
  if (!r.access_token) return false
  guardar(daResposta(r))
  return true
}

// Junta com a nuvem só quando ela mudou por outro aparelho (assim "zerar quiz" não volta) e envia o resultado.
// Devolve verdadeiro se o progresso do aparelho mudou.
export async function sincronizar(): Promise<boolean> {
  let s = sessao()
  if (!s) return false
  if (Date.now() > s.vence - 60_000) {
    s = { ...daResposta((await pedir('/auth/v1/token?grant_type=refresh_token', { refresh_token: s.renovar })) as Resposta), visto: s.visto }
    guardar(s)
  }
  const [linha] = (await pedir('/rest/v1/progresso?select=dados,atualizado_em', undefined, s.token)) as { dados: Record<string, string>; atualizado_em: string }[]
  const antes = exportarProgresso()
  let mudou = false
  if (linha && linha.atualizado_em !== s.visto) {
    const local = (JSON.parse(antes) as { dados: Record<string, string> }).dados
    const junto = juntar(local, linha.dados)
    mudou = JSON.stringify(junto) !== JSON.stringify(local)
    if (mudou && !importarProgresso(JSON.stringify({ app: 'peterra', dados: junto }))) throw new Error('progresso')
  }
  const dados = (JSON.parse(exportarProgresso()) as { dados: unknown }).dados
  const [gravada] = (await pedir('/rest/v1/progresso', { user_id: s.id, dados }, s.token, { Prefer: 'resolution=merge-duplicates,return=representation' })) as { atualizado_em: string }[]
  guardar({ ...s, visto: gravada.atualizado_em })
  return mudou
}

export function ligarSincronia() {
  if (!CONTA_LIGADA) return
  const tentar = () => sincronizar().catch(() => false)
  void tentar().then((mudou) => mudou && location.reload())
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') void tentar()
  })
}
