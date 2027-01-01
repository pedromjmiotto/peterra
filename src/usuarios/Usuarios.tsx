import { useState } from 'react'
import { adicionarUsuario, lerHistorico, melhorPrimeiro, nomeValido, trocarUsuario, type Usuarios, MAX_HISTORICO, MAX_USUARIOS } from '../game/usuarios'
import { porcento } from '../game/dominio'
import { formatarTempo } from '../game/tempo'
import { CabecalhoTela } from '../components/Cabecalho'
import { IDIOMA, TEXTOS } from '../textos'
import './Usuarios.css'
import './FiltroModos.css'

// Primeira abertura: pede o nome de quem vai jogar. Sem nome, não entra no app.
export function PrimeiroNome({ onFeito }: { onFeito: () => void }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')
  const salvar = () => {
    if (!nomeValido(nome)) return setErro(TEXTOS.nomeInvalido)
    if (!adicionarUsuario(nome)) return setErro(TEXTOS.nomeRepetido)
    onFeito()
  }
  return (
    <section className="primeiro-nome">
      <h1>{TEXTOS.qualNome}</h1>
      <p>{TEXTOS.nomeDica}</p>
      <form onSubmit={(e) => { e.preventDefault(); salvar() }}>
        <input type="text" maxLength={30} value={nome} autoFocus onChange={(e) => { setNome(e.target.value); setErro('') }} aria-label={TEXTOS.qualNome} />
        {erro && <p role="alert" className="erro-nome">{erro}</p>}
        <button type="submit" className="botao-principal">{TEXTOS.salvar}</button>
      </form>
    </section>
  )
}

// Configurações → Usuários: troca quem está jogando e adiciona até 5 pessoas.
export function TelaUsuarios({ usuarios, onMudar, onVoltar }: { usuarios: Usuarios; onMudar: () => void; onVoltar: () => void }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')
  const cheio = usuarios.lista.length >= MAX_USUARIOS
  const adicionar = () => {
    if (!nomeValido(nome)) return setErro(TEXTOS.nomeInvalido)
    if (!adicionarUsuario(nome)) return setErro(TEXTOS.nomeRepetido)
    setNome('')
    setErro('')
    onMudar()
  }
  return (
    <>
      <CabecalhoTela titulo={TEXTOS.usuarios} onVoltar={onVoltar} />
      <div className="lista-botoes lista-usuarios">
        {usuarios.lista.map((n, i) => (
          <button key={n} type="button" aria-pressed={i === usuarios.atual} className={i === usuarios.atual ? 'ativo' : ''} onClick={() => { trocarUsuario(i); onMudar() }}>
            {n}
            {i === usuarios.atual && <small> — {TEXTOS.jogandoAgora}</small>}
          </button>
        ))}
      </div>
      {cheio ? (
        <p>{TEXTOS.limiteUsuarios}</p>
      ) : (
        <form className="adicionar-usuario" onSubmit={(e) => { e.preventDefault(); adicionar() }}>
          <input type="text" maxLength={30} value={nome} placeholder={TEXTOS.qualNome} aria-label={TEXTOS.adicionarUsuario} onChange={(e) => { setNome(e.target.value); setErro('') }} />
          <button type="submit">{TEXTOS.adicionarUsuario}</button>
          {erro && <p role="alert" className="erro-nome">{erro}</p>}
        </form>
      )}
    </>
  )
}

// Clicar e contagem regressiva têm os mesmos recordes (é clicar contra o tempo), então ficam juntos num grupo só.
const GRUPOS_HISTORICO = { clicar: ['clicar', 'relogio'], digitar: ['digitar'] } as const
type Grupo = keyof typeof GRUPOS_HISTORICO
const DIFICULDADES_HISTORICO = ['fronteiras', 'sem-fronteiras', 'sem-pistas'] as const

// Os 10 melhores resultados do quiz aberto, com e sem fronteiras (mais acerto; depois, menos tempo), com o nome de quem jogou. O ícone abre a escolha de modos; por padrão, todos.
export function Historico({ quizId, usuarios }: { quizId: string; usuarios: Usuarios }) {
  const [quem, setQuem] = useState('')
  const [aberto, setAberto] = useState(false)
  const [marcados, setMarcados] = useState<Set<Grupo>>(() => new Set<Grupo>(['clicar', 'digitar']))
  const alternar = (g: Grupo) => setMarcados((atual) => { const novo = new Set(atual); if (novo.has(g) && novo.size > 1) novo.delete(g); else novo.add(g); return novo })
  const lista = (Object.keys(GRUPOS_HISTORICO) as Grupo[]).filter((g) => marcados.has(g))
    .flatMap((g) => GRUPOS_HISTORICO[g].flatMap((m) => DIFICULDADES_HISTORICO.flatMap((d) => lerHistorico(quizId, m, d).map((r) => ({ ...r, modo: m, grupo: g })))))
    .sort(melhorPrimeiro)
    .filter((r) => !quem || r.usuario === quem)
    .slice(0, MAX_HISTORICO)
  return (
    <section className="historico">
      <div className="cabecalho-historico">
        <h2>{TEXTOS.melhoresResultados}</h2>
        <div className="filtro-wrap">
          <button type="button" className="botao-filtro" aria-label={TEXTOS.melhoresResultados} aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h12M20 17h0" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="16" cy="17" r="2" /></svg>
          </button>
          {aberto && (
            <div className="painel-filtro" role="group" aria-label={TEXTOS.melhoresResultados}>
              {(Object.keys(GRUPOS_HISTORICO) as Grupo[]).map((g) => (
                <label key={g} className="opcao-filtro">
                  <input type="checkbox" checked={marcados.has(g)} onChange={() => alternar(g)} />
                  <span>{TEXTOS.modoHistorico[g]}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
      {usuarios.lista.length > 1 && (
        <div className="lista-botoes">
          <button type="button" aria-pressed={!quem} className={!quem ? 'ativo' : ''} onClick={() => setQuem('')}>{TEXTOS.todos}</button>
          {usuarios.lista.map((n) => (
            <button key={n} type="button" aria-pressed={quem === n} className={quem === n ? 'ativo' : ''} onClick={() => setQuem(n)}>{n}</button>
          ))}
        </div>
      )}
      {lista.length === 0 ? (
        <p>{TEXTOS.semHistorico}</p>
      ) : (
        <table>
          <tbody>
            {lista.map((r, i) => (
              <tr key={`${r.grupo}-${r.data}-${i}`}>
                <td>{i + 1}.</td>
                <td><strong>{r.fracao !== undefined ? porcento(r.fracao) : r.modo === 'relogio' ? r.valor : formatarTempo(r.valor)}</strong></td>
                {/* Sem fração o tempo já está na coluna anterior. */}
                <td>{r.fracao !== undefined && formatarTempo(r.valor)}</td>
                <td>{r.usuario || TEXTOS.semNome}</td>
                <td><small>{new Date(r.data).toLocaleDateString(IDIOMA)}</small></td>
                <td>{TEXTOS.modoHistorico[r.grupo]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
