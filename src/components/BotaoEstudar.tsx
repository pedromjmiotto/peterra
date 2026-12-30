import { TEXTOS } from '../textos'
import './BotaoEstudar.css'

// Estudar não joga: livro no lugar do ▶, tracejado e separado dos botões de jogar.
export function BotaoEstudar({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="botao-estudar" onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 5.5C5 4.4 7.5 4.4 11 6v13c-3.5-1.6-6-1.6-8-.5zM21 5.5C19 4.4 16.5 4.4 13 6v13c3.5-1.6 6-1.6 8-.5z" />
      </svg>
      <span>{TEXTOS.estudar}</span>
    </button>
  )
}
