import { CabecalhoTela } from '../components/Cabecalho'
import { IconeInicio } from '../components/IconesInicio'
import { ListaItens } from '../components/ListaItens'
import { nomeRegiao } from '../data/nomesRegioes'
import { nomeDoPais } from '../data/nomesPaises'
import type { Pais } from '../data/paises'
import { lerItensAcertados } from '../game/itensContinente'
import { Historico } from '../usuarios/Usuarios'
import type { Usuarios } from '../game/usuarios'
import { TEXTOS } from '../textos'
import type { TipoPergunta } from '../game/perguntas'

interface Props {
  nome: string
  modo: TipoPergunta
  // Só os países que entram neste modo (capitais: os que têm capital).
  paises: Pais[]
  usuarios: Usuarios
  onJogar: () => void
  onVoltar: () => void
}

// Capitais ou bandeiras do continente: placar, Jogar e a mesma lista de nomes dos outros quizzes.
export function PaisesPerguntas({ nome, modo, paises, usuarios, onJogar, onVoltar }: Props) {
  const acertados = lerItensAcertados(nome, modo)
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
      <ListaItens nomes={paises.map((p) => nomeDoPais(p.alpha2, p.nome))} />
      <Historico quizId={`cont:${nome}:${modo}`} usuarios={usuarios} />
    </section>
  )
}
