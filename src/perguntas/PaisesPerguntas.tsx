import { CabecalhoTela } from '../components/Cabecalho'
import { IconeInicio } from '../components/IconesInicio'
import { nomeRegiao } from '../data/nomesRegioes'
import { nomeDoPais } from '../data/nomesPaises'
import { BANDEIRAS, type Pais } from '../data/paises'
import type { Item } from '../data/geo'
import { lerItensAcertados } from '../game/itensContinente'
import { Historico } from '../usuarios/Usuarios'
import type { Usuarios } from '../game/usuarios'
import { TEXTOS } from '../textos'
import type { TipoPergunta } from '../game/perguntas'
import { Contorno } from './Contorno'
import './PaisesPerguntas.css'

interface Props {
  nome: string
  modo: TipoPergunta
  // Só os países que entram neste modo (capitais: os que têm capital).
  paises: Pais[]
  formas: Map<string, Item>
  usuarios: Usuarios
  onJogar: () => void
  onVoltar: () => void
}

// Capitais ou bandeiras do continente, como a tela dos países com contorno: cada país com a sua forma ou bandeira; o verde é o que já foi acertado.
export function PaisesPerguntas({ nome, modo, paises, formas, usuarios, onJogar, onVoltar }: Props) {
  const acertados = lerItensAcertados(nome, modo)
  const ordem = [...paises].sort((a, b) => nomeDoPais(a.alpha2, a.nome).localeCompare(nomeDoPais(b.alpha2, b.nome)))
  const bandeira = modo === 'bandeira-pais' || modo === 'pais-bandeira'
  return (
    <section className="perg paises-perg">
      <CabecalhoTela titulo={`${nomeRegiao(nome)} · ${TEXTOS.busca.modos[modo]}`} icone={<IconeInicio nome={bandeira ? 'bandeira' : 'predio'} />} onVoltar={onVoltar} />
      <p className="paises-perg-placar">{acertados.size}/{paises.length}</p>
      <div className="lista-botoes">
        <button type="button" className="botao-principal" onClick={onJogar}>
          {TEXTOS.jogar}
        </button>
      </div>
      <ul className="paises-perg-grade">
        {ordem.map((p) => {
          const forma = formas.get(p.alpha2)
          return (
            <li key={p.alpha2} className={acertados.has(p.alpha2) ? 'certo' : ''}>
              <div className="paises-perg-forma">
                {bandeira ? <img src={BANDEIRAS[p.alpha2]} alt="" /> : forma && <Contorno forma={forma} />}
              </div>
              <span>{nomeDoPais(p.alpha2, p.nome)}</span>
            </li>
          )
        })}
      </ul>
      <Historico quizId={`cont:${nome}:${modo}`} usuarios={usuarios} />
    </section>
  )
}
