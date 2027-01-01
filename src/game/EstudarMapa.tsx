import { lazy, Suspense, useCallback, useMemo, useState } from 'react'
import { geoCentroid } from 'd3-geo'
import { GeoMap, type Enquadramento, type Ponto } from '../components/GeoMap'
import { maiorParte } from '../components/mapaGeometria'
import type { Item } from '../data/geo'
import { nomesCapitais } from '../data/nomesPaises'
import { BANDEIRAS, PAISES } from '../data/paises'
import { IDIOMA, TEXTOS, virgula } from '../textos'
import './ClickGame.css'

const FichaDoPais = lazy(() => import('../estudo/Estudo').then((m) => ({ default: m.FichaDoPais })))

interface Props {
  features: Item[]
  enquadramento: Enquadramento
  centro?: [number, number]
  faixaLat?: [number, number]
  pontos?: Ponto[]
  contorno?: Item[]
  contexto?: Item[]
  onSair: () => void
  // Título só para o leitor de tela, como nos outros quizzes.
  tituloQuiz?: string
  // Os lugares do mapa são países: o cartão traz bandeira, capital e a ficha.
  paises?: boolean
  // Abre os cartões e o desafio do Modo estudo, quando o quiz tem.
  onCartoes?: () => void
}

const SEM_PONTOS: Ponto[] = []

// O mapa do quiz sem pergunta nem relógio: tocar mostra o nome. Não conta como partida.
export function EstudarMapa(props: Props) {
  // Fixados no início, como no quiz de clicar: listas novas refariam o mapa e o zoom.
  const [{ features, enquadramento, centro, faixaLat, pontos = SEM_PONTOS, contorno, contexto }] = useState(props)
  const [tocado, setTocado] = useState<string>()
  const [todos, setTodos] = useState(false)
  const [ficha, setFicha] = useState(false)
  const lugares = useMemo(() => new Map<string, string>([...features.map((f) => [f.id, f.properties.name] as const), ...pontos.map((p) => [p.id, p.nome] as const)]), [features, pontos])
  const emOrdem = useMemo(() => [...lugares].sort((a, b) => new Intl.Collator(IDIOMA).compare(a[1], b[1])), [lugares])
  const nomes = useMemo(
    () => todos ? [...features.map((f) => {
      const [lon, lat] = geoCentroid(maiorParte(f))
      return { lon, lat, nome: f.properties.name }
    }), ...pontos] : undefined,
    [todos, features, pontos],
  )
  const estados = useMemo(() => (tocado ? { [tocado]: 'correto' as const } : {}), [tocado])
  const tocarMapa = useCallback((id: string) => setTocado(id), [])
  const pais = props.paises ? PAISES.find((p) => p.alpha2 === tocado) : undefined

  return (
    <section className="clicar estudar">
      <button type="button" className="jogo-voltar" aria-label={TEXTOS.voltar} onClick={props.onSair}>←</button>
      {props.tituloQuiz && <h1 className="so-leitor">{props.tituloQuiz}</h1>}
      <div className="clicar-barra">
        <button type="button" aria-pressed={todos} className={todos ? 'ativo' : ''} onClick={() => setTodos(!todos)}>{TEXTOS.todosOsNomes}</button>
      </div>

      <GeoMap
        telaCheia
        features={features}
        enquadramento={enquadramento}
        centro={centro}
        faixaLat={faixaLat}
        pontos={pontos}
        contorno={contorno}
        contexto={contexto}
        estados={estados}
        nomes={nomes}
        mostrarNome={tocado}
        onClique={tocarMapa}
      />

      <div className="estudar-rodape">
        {pais ? (
          <button type="button" className="estudar-cartao" aria-live="polite" onClick={() => setFicha(true)}>
            <img src={BANDEIRAS[pais.alpha2]} alt="" />
            <span>{lugares.get(pais.alpha2)}<small>{nomesCapitais(pais).join(virgula()) || TEXTOS.semCapital}</small></span>
            <span aria-hidden="true">›</span>
          </button>
        ) : (
          <div className="estudar-cartao" aria-live="polite">{tocado && lugares.get(tocado)}</div>
        )}
        <details className="estudar-lista">
          <summary>{TEXTOS.verLista} ({emOrdem.length})</summary>
          <div className="lista-botoes">
            {emOrdem.map(([id, nome]) => (
              <button key={id} type="button" aria-pressed={id === tocado} className={id === tocado ? 'ativo' : ''} onClick={(e) => { setTocado(id); e.currentTarget.closest('details')!.open = false }}>{nome}</button>
            ))}
          </div>
        </details>
        {props.onCartoes && <button type="button" onClick={props.onCartoes}>{TEXTOS.descEstudo}</button>}
      </div>
      {ficha && tocado && <Suspense fallback={null}><FichaDoPais alpha2={tocado} onFechar={() => setFicha(false)} /></Suspense>}
    </section>
  )
}
