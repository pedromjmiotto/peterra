import { useState, type ReactNode } from 'react'
import { CabecalhoTela } from '../components/Cabecalho'
import { classeDaParte } from '../components/Marca'
import LUGARES from '../data/lugaresContinente.json'
import QUANTOS from '../data/quantosLugares.json'
import { nomeRegiao } from '../data/nomesRegioes'
import { CONTINENTES, GRUPOS_CONHECIDOS, QUIZZES_AMERICAS, QUIZZES_TERRITORIOS, QUIZ_MUNDO, type Continente as ContinenteDados, type QuizMundo } from '../data/quizzesMundo'
import type { TipoPergunta } from '../game/perguntas'
import { PaisesDominio } from '../dominio/PaisesDominio'
import type { Alcance } from '../dominio/paises'
import { normalizar } from '../game/normalizar'
import { comItens } from '../game/dominio'
import { progressoModo } from '../game/itensContinente'
import { PAISES } from '../data/paises'
import { melhorFracao } from '../game/usuarios'
import type { Tipo } from '../extras/tipos'
import { TEXTOS } from '../textos'

export const PERGUNTAS_DO_CONTINENTE = ['pais-capital', 'capital-pais', 'bandeira-pais', 'pais-bandeira'] as const satisfies readonly TipoPergunta[]
const NATUREZA = ['rios', 'lagos', 'montanhas', 'cordilheiras', 'desertos', 'penisulas'] as const satisfies readonly Tipo[]

// Mundo inteiro: a mesma tela dos continentes, com os continentes como Países.
const MUNDO: ContinenteDados = { nome: 'Mundo', quiz: QUIZ_MUNDO, subregioes: [] }

export type Aba = 'paises' | 'estados' | 'dominio' | 'outros'

// Atalhos extras da aba Outros (só o Mundo tem): capitais e bandeiras por região e de estados, e os quizzes extras.
export interface Atalho { rotulo: string; aoClicar: () => void; soNaBusca?: boolean }

interface Props {
  nome: string
  icone: ReactNode
  tituloDe: (quizId: string) => string
  onQuiz: (quizId: string) => void
  onPerguntas: (tipo: (typeof PERGUNTAS_DO_CONTINENTE)[number]) => void
  onNatureza: (tipo: (typeof NATUREZA)[number]) => void
  onPais: (pais: string, alcance: Alcance) => void
  onLiberar: (pais: string) => void
  onVoltar: () => void
  // Só no Mundo: abre um continente pela lista de Países.
  onContinente?: (nome: string) => void
  maisQuizzes?: Atalho[]
  // A lista de países de bandeiras e capitais por estado, dentro de um grupo recolhido.
  porEstado?: { bandeiras: ReactNode; capitais: ReactNode }
  // A aba fica na tela, para voltar de um quiz à mesma aba.
  aba: Aba
  onAba: (aba: Aba) => void
}

// Todos os quizzes de um continente numa tela só: abas Países, Estados, Domínio e Outros (capitais, bandeiras, geografia física).
export function Continente({ nome, icone, tituloDe, onQuiz, onPerguntas, onNatureza, onPais, onLiberar, onVoltar, onContinente, maisQuizzes = [], porEstado, aba, onAba }: Props) {
  const [busca, setBusca] = useState('')
  // Os países por estado só são montados ao abrir o grupo: a lista carrega sob demanda.
  const [estadosAbertos, setEstadosAbertos] = useState({ bandeiras: false, capitais: false })
  const t = normalizar(busca)
  const mundo = nome === 'Mundo'
  const c = mundo ? MUNDO : CONTINENTES.find((x) => x.nome === nome)!
  const tem = (rotulo: string) => normalizar(rotulo).includes(t)
  const botao = (chave: string, rotulo: string, aoClicar: () => void, n: number, palavra: string = TEXTOS.modoPaises) => {
    if (!tem(rotulo)) return null
    const feito = melhorFracao(chave)
    return (
      <button key={chave} type="button" onClick={aoClicar}>
        {rotulo} <small className={`nivel-progresso ${classeDaParte(feito)}`}>{comItens(feito, n, palavra)}</small>
      </button>
    )
  }
  // Grupo recolhido (fechado de início); com texto na busca, abre sozinho.
  const recolhido = (titulo: string, botoes: ReactNode[]) =>
    botoes.some(Boolean) && (
      <details className="continente-paises" open={t ? true : undefined}>
        <summary>{titulo}</summary>
        <div className="lista-botoes lista-quizzes">{botoes}</div>
      </details>
    )
  const pergunta = (p: (typeof PERGUNTAS_DO_CONTINENTE)[number]) => {
    if (!tem(TEXTOS.busca.modos[p])) return null
    const elegiveis = PAISES.filter((x) => c.quiz.itens.includes(x.alpha2) && (!p.includes('capital') || x.capitais.length > 0)).map((x) => x.alpha2)
    const feito = progressoModo(nome, p, elegiveis)
    return (
      <button key={p} type="button" onClick={() => onPerguntas(p)}>
        {TEXTOS.busca.modos[p]} <small className={`nivel-progresso ${classeDaParte(feito)}`}>{comItens(feito, elegiveis.length, TEXTOS.modoPaises)}</small>
      </button>
    )
  }
  const mapas: QuizMundo[] = [c.quiz, ...QUIZZES_TERRITORIOS.filter((q) => q.continente === nome), ...(c.subregioes.length > 1 ? c.subregioes : []), ...(nome === 'Américas' ? QUIZZES_AMERICAS : []), ...GRUPOS_CONHECIDOS.filter((g) => g.continente === nome)]
  const natureza = (LUGARES as Record<string, Record<string, string[]>>)[nome] ?? {}
  const abas: [Aba, string][] = [['paises', TEXTOS.modoPaises], ['estados', TEXTOS.modoEstados], ['dominio', TEXTOS.modoDominio], ['outros', TEXTOS.outros]]
  return (
    <section className="continente">
      <CabecalhoTela titulo={mundo ? TEXTOS.mundoInteiro : nomeRegiao(c.nome)} icone={icone} onVoltar={onVoltar} ajuda />
      <div className="seletor-modo">
        {abas.map(([id, rotulo]) => (
          <button key={id} type="button" aria-pressed={aba === id} className={aba === id ? 'ativo' : ''} onClick={() => onAba(id)}>
            {rotulo}
          </button>
        ))}
      </div>
      <div className="busca">
        <input type="search" maxLength={60} value={busca} placeholder={TEXTOS.rotuloBusca} aria-label={TEXTOS.rotuloBusca} onChange={(e) => setBusca(e.target.value)} />
      </div>
      {aba === 'paises' && (
        <div className="lista-botoes lista-quizzes">
          {mapas.map((q) => botao(q.id, tituloDe(q.id), () => onQuiz(q.id), q.itens.length))}
          {mundo && CONTINENTES.map((x) => botao(x.quiz.id, nomeRegiao(x.nome), () => onContinente?.(x.nome), x.quiz.itens.length))}
        </div>
      )}
      {aba === 'estados' && <PaisesDominio alcance="estados" continente={mundo ? undefined : nome} busca={busca} onEscolher={(p) => onPais(p, 'estados')} onLiberar={onLiberar} />}
      {aba === 'dominio' && <PaisesDominio alcance="cidades" continente={mundo ? undefined : nome} busca={busca} onEscolher={(p) => onPais(p, 'cidades')} onLiberar={onLiberar} />}
      {aba === 'outros' && (
        <>
          {/* O título diz também que a lista são países. */}
          {recolhido(`${TEXTOS.treinoCapitais} · ${TEXTOS.modoPaises}`, PERGUNTAS_DO_CONTINENTE.filter((p) => p.includes('capital')).map(pergunta))}
          {recolhido(`${TEXTOS.treinoBandeiras} · ${TEXTOS.modoPaises}`, PERGUNTAS_DO_CONTINENTE.filter((p) => !p.includes('capital')).map(pergunta))}
          {porEstado && !t && (
            <>
              <details className="continente-paises" onToggle={(e) => { const aberto = e.currentTarget.open; setEstadosAbertos((s) => ({ ...s, bandeiras: aberto })) }}>
                <summary>{`${TEXTOS.treinoBandeiras} · ${TEXTOS.modoEstados}`}</summary>
                {estadosAbertos.bandeiras && porEstado.bandeiras}
              </details>
              <details className="continente-paises" onToggle={(e) => { const aberto = e.currentTarget.open; setEstadosAbertos((s) => ({ ...s, capitais: aberto })) }}>
                <summary>{`${TEXTOS.treinoCapitais} · ${TEXTOS.modoEstados}`}</summary>
                {estadosAbertos.capitais && porEstado.capitais}
              </details>
            </>
          )}
          {recolhido(TEXTOS.extras.grupos.fisica, NATUREZA.filter((n) => natureza[n]).map((n) => botao(`extra:${n}:${nome}`, TEXTOS.extras.tipos[n], () => onNatureza(n), (QUANTOS as Record<string, Record<string, number>>)[nome][n], TEXTOS.extras.tipos[n])))}
          {maisQuizzes.some((a) => (t || !a.soNaBusca) && tem(a.rotulo)) && (
            <div className="lista-botoes lista-quizzes">
              {maisQuizzes.filter((a) => (t || !a.soNaBusca) && tem(a.rotulo)).map((a) => <button key={a.rotulo} type="button" onClick={a.aoClicar}>{a.rotulo}</button>)}
            </div>
          )}
        </>
      )}
    </section>
  )
}
