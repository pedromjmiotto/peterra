import { useState, type ReactNode } from 'react'
import { CabecalhoTela } from '../components/Cabecalho'
import { classeDaParte } from '../components/Marca'
import LUGARES from '../data/lugaresContinente.json'
import { nomeRegiao } from '../data/nomesRegioes'
import { CONTINENTES, GRUPOS_CONHECIDOS, QUIZZES_AMERICAS, type QuizMundo } from '../data/quizzesMundo'
import type { TipoPergunta } from '../game/perguntas'
import { PaisesDominio } from '../dominio/PaisesDominio'
import type { Alcance } from '../dominio/paises'
import { normalizar } from '../game/normalizar'
import { porcento } from '../game/dominio'
import { melhorFracao } from '../game/usuarios'
import type { Tipo } from '../extras/tipos'
import { TEXTOS } from '../textos'

export const PERGUNTAS_DO_CONTINENTE = ['pais-capital', 'capital-pais', 'bandeira-pais', 'pais-bandeira'] as const satisfies readonly TipoPergunta[]
const NATUREZA = ['rios', 'lagos', 'montanhas', 'cordilheiras', 'desertos', 'penisulas'] as const satisfies readonly Tipo[]

interface Props {
  nome: string
  icone: ReactNode
  tituloDe: (quizId: string) => string
  onQuiz: (quizId: string) => void
  onPerguntas: (tipo: (typeof PERGUNTAS_DO_CONTINENTE)[number], alvos: string[]) => void
  onNatureza: (tipo: (typeof NATUREZA)[number]) => void
  onPais: (pais: string, alcance: Alcance) => void
  onLiberar: (pais: string) => void
  // Natureza, estados e cidades são do Modo complexo: desligado, fica só a chave para ligar.
  complexo: boolean
  chaveComplexo: ReactNode
  onVoltar: () => void
}

// Todos os quizzes de um continente numa tela só, cada um com o melhor resultado de quem joga.
export function Continente({ nome, icone, tituloDe, onQuiz, onPerguntas, onNatureza, onPais, onLiberar, complexo, chaveComplexo, onVoltar }: Props) {
  const [busca, setBusca] = useState('')
  const t = normalizar(busca)
  const c = CONTINENTES.find((x) => x.nome === nome)!
  const tem = (rotulo: string) => normalizar(rotulo).includes(t)
  const botao = (chave: string, rotulo: string, aoClicar: () => void) => {
    if (!tem(rotulo)) return null
    const feito = melhorFracao(chave)
    return (
      <button key={chave} type="button" onClick={aoClicar}>
        {rotulo} <small className={`nivel-progresso ${classeDaParte(feito)}`}>{porcento(feito)}</small>
      </button>
    )
  }
  const bloco = (titulo: string, botoes: ReactNode[]) =>
    botoes.some(Boolean) && (
      <>
        <h3 className="grupo-titulo">{titulo}</h3>
        <div className="lista-botoes lista-quizzes">{botoes}</div>
      </>
    )
  const mapas: QuizMundo[] = [c.quiz, ...(c.subregioes.length > 1 ? c.subregioes : []), ...(nome === 'Américas' ? QUIZZES_AMERICAS : []), ...GRUPOS_CONHECIDOS.filter((g) => g.continente === nome)]
  const natureza = (LUGARES as Record<string, Record<string, string[]>>)[nome] ?? {}
  // Com texto na busca, as listas de países já abrem.
  const porPais = (alcance: 'estados' | 'cidades', titulo: string) => (
    <details className="continente-paises" open={t ? true : undefined}>
      <summary>{titulo}</summary>
      <PaisesDominio alcance={alcance} continente={nome} busca={busca} onEscolher={(p) => onPais(p, alcance)} onLiberar={onLiberar} />
    </details>
  )
  return (
    <section className="continente">
      <CabecalhoTela titulo={nomeRegiao(c.nome)} icone={icone} onVoltar={onVoltar} />
      <div className="busca">
        <input type="search" maxLength={60} value={busca} placeholder={TEXTOS.rotuloBusca} aria-label={TEXTOS.rotuloBusca} onChange={(e) => setBusca(e.target.value)} />
      </div>
      {bloco(TEXTOS.modoPaises, mapas.map((q) => botao(q.id, tituloDe(q.id), () => onQuiz(q.id))))}
      {bloco(`${TEXTOS.treinoCapitais} · ${TEXTOS.treinoBandeiras}`, PERGUNTAS_DO_CONTINENTE.map((p) => botao(`cont:${nome}:${p}`, TEXTOS.busca.modos[p], () => onPerguntas(p, c.quiz.itens))))}
      {complexo ? (
        <>
          {bloco(TEXTOS.extras.grupos.fisica, NATUREZA.filter((n) => natureza[n]).map((n) => botao(`extra:${n}:${nome}`, TEXTOS.extras.tipos[n], () => onNatureza(n))))}
          {porPais('estados', TEXTOS.modoEstados)}
          {porPais('cidades', TEXTOS.quizCidades)}
        </>
      ) : (
        chaveComplexo
      )}
    </section>
  )
}
