import { quizzesJogados } from '../game/catalogo'
import { lerEstatisticas } from '../game/estatisticas'
import { quizzesDominados } from '../game/nivel'
import { TEXTOS } from '../textos'
import './Marca.css'

const Icone = ({ dominado }: { dominado: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {dominado ? <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L2.5 9.400l6.6-.9z" /> : <path d="m5 12.5 4.5 4.5L19 7.5" />}
  </svg>
)

// O que cada cor quer dizer.
export const LegendaMarcas = () => (
  <p className="legenda-marcas">
    <span className="marca-feito"><Icone dominado={false} />{TEXTOS.quizFeito}</span>
    <span className="marca-dominado"><Icone dominado />{TEXTOS.dominado}</span>
  </p>
)

// Marca no fim do botão de cada quiz: ✓ verde, jogado ao menos uma vez; estrela dourada, dominado (sem errar, ou digitando todos). Num grupo, quantos foram jogados. O botão ganha a mesma cor (Marca.css). Lê as estatísticas uma vez por tela.
export function marcas() {
  const stats = lerEstatisticas()
  const [feitos, dominados] = [quizzesJogados(stats), quizzesDominados(stats)]
  return (ids: string[]) => {
    const n = ids.filter((id) => feitos.has(id)).length
    if (!n && ids.length < 2) return null
    if (n < ids.length) return <span className="marca-quiz">{n}/{ids.length}</span>
    const dominado = ids.every((id) => dominados.has(id))
    return (
      <span className={dominado ? 'marca-quiz marca-dominado' : 'marca-quiz marca-feito'} role="img" aria-label={dominado ? TEXTOS.dominado : TEXTOS.quizFeito}>
        <Icone dominado={dominado} />
      </span>
    )
  }
}

// Onde o botão mostra porcentagem: a mesma cor das marcas.
export const classeDaParte = (parte: number) => (parte >= 1 ? 'parte-dominada' : parte > 0 ? 'parte-jogada' : '')
