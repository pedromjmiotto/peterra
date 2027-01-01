import { useMemo, useState } from 'react'
import { AvisoBloqueio, useBloqueio } from '../components/Bloqueado'
import { ListaPaises } from '../components/ListaPaises'
import { classeDaParte } from '../components/Marca'
import { nomeDoPais } from '../data/nomesPaises'
import { CONTINENTES } from '../data/quizzesMundo'
import { normalizar } from '../game/normalizar'
import { faltamParaLiberar, fracaoCapitais, fracaoCidades, fracaoEstados, fracaoPais, paisLiberado, comItens, progressoEstados, totalEstados } from '../game/dominio'
import { IDIOMA, TEXTOS } from '../textos'
import { divisao } from './divisoes'
import PARTES from '../data/partesPaises.json'
import { PAISES, paisesDo, type Alcance } from './paises'

const FEITO = { estados: (a: string) => fracaoPais(a, false), capitais: fracaoCapitais, cidades: fracaoCidades }
const nome = (a: string) => nomeDoPais(a, PAISES[a])
// Quantas divisões o quiz do país pergunta. Há países com capital, ou com quiz de cidades, só em parte delas.
const quantos = (a: string, alcance: Alcance) => {
  const p = (PARTES as Record<string, { cidades: string[]; gruposCapitais?: number[] }>)[a]
  if (alcance === 'cidades' && p?.cidades.length) return p.cidades.length
  return (alcance === 'capitais' ? p?.gruposCapitais?.reduce((s, n) => s + n, 0) : undefined) ?? totalEstados(a)
}

// Componente à parte: a conta de cada país, que soma todos os quizzes dele, só roda quando o botão entra na tela.
function Feito({ parte, pais, barra, alcance }: { parte: (pais: string) => number; pais: string; barra: boolean; alcance: Alcance }) {
  const [feito] = useState(() => parte(pais))
  if (feito <= 0 && barra) return null
  return barra ? <span className="barra-desbloqueio" aria-hidden="true"><span style={{ width: `${feito * 100}%` }} /></span> : <small className={classeDaParte(feito)}>{comItens(feito, quantos(pais, alcance), divisao(pais, IDIOMA).varios)}</small>
}

// Escolha do país nos quizzes de estados, de capitais dos estados e de cidades. No de cidades, o país abre com 80% dos estados.
export function PaisesDominio({ alcance, onEscolher, onLiberar, continente, busca = '' }: { alcance: Alcance; onEscolher: (pais: string) => void; onLiberar?: (pais: string) => void; continente?: string; busca?: string }) {
  const [soFalta, setSoFalta] = useState(false)
  const bloqueio = useBloqueio()
  const paises = useMemo(() => paisesDo(alcance).filter((a) => !continente || CONTINENTES.find((c) => c.nome === continente)!.quiz.itens.includes(a)), [alcance, continente])
  const [presos] = useState(() => new Set(alcance === 'cidades' ? paises.filter((a) => !paisLiberado(a)) : []))
  // Os que já têm algo feito ficam no topo, do maior para o menor: no modo domínio (cidades) conta liberados e estados; na aba Estados, a porcentagem de estados. Contado uma vez, ao abrir.
  const [avancos] = useState(() => new Map(paises.map((a) => [a, alcance === 'cidades' ? (presos.has(a) ? fracaoEstados(a) : (progressoEstados(a) ? 1 : 0) + fracaoCidades(a)) : alcance === 'estados' ? fracaoPais(a, false) : 0] as const)))
  const [avanco] = useState(() => (a: string) => Math.floor((avancos.get(a) ?? 0) * 1000 + 1e-6))
  const visiveis = useMemo(() => paises.filter((a) => (!soFalta || FEITO[alcance](a) < 1) && normalizar(nome(a)).includes(normalizar(busca))), [soFalta, paises, alcance, busca])
  const ultimo = localStorage.getItem(`seterra:ultimoPais:${alcance}`)
  const escolher = (a: string) =>
    presos.has(a)
      ? bloqueio.tocar(a, `${TEXTOS.bloqueadoPais(nome(a))} ${TEXTOS.faltamAcertos(faltamParaLiberar(progressoEstados(a), totalEstados(a)))}`, onLiberar && { rotulo: TEXTOS.irQuiz, fazer: () => onLiberar(a) })
      : onEscolher(a)
  return (
    <section className="paises-dominio">
      {/* Sem isto, o cadeado não dizia como abrir até o primeiro toque. */}
      {presos.size > 0 && <p className="dominio-aviso">{TEXTOS.desbloqueioCidades(divisao('US', IDIOMA))}</p>}
      {ultimo && paises.includes(ultimo) && !presos.has(ultimo) && (
        <button type="button" onClick={() => onEscolher(ultimo)}>{TEXTOS.continuarPais(nome(ultimo))}</button>
      )}
      <label className="filtro-falta">
        <input type="checkbox" className="chave" checked={soFalta} onChange={(e) => setSoFalta(e.target.checked)} /> {TEXTOS.soFalta}
      </label>
      <ListaPaises
        paises={visiveis}
        avanco={avanco}
        // Dentro de um continente, o título dele já está no cabeçalho.
        semTitulos={!!continente}
        onEscolher={escolher}
        travado={(a) => presos.has(a)}
        piscando={bloqueio.piscando}
        detalhe={(a) => <Feito parte={presos.has(a) ? fracaoEstados : FEITO[alcance]} pais={a} barra={presos.has(a)} alcance={alcance} />}
      />
      {bloqueio.aviso && <AvisoBloqueio texto={bloqueio.aviso} acao={bloqueio.acao} onFechar={bloqueio.fechar} />}
    </section>
  )
}
