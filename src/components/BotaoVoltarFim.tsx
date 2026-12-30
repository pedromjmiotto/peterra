import { TEXTOS } from '../textos'
import './BotaoVoltarFim.css'

// Canto do fim de jogo: volta para a tela de começar o quiz (escolha do modo).
export function BotaoVoltarFim({ onVoltar }: { onVoltar: () => void }) {
  return (
    <button type="button" className="botao-voltar-fim" aria-label={TEXTOS.voltar} title={TEXTOS.voltar} onClick={onVoltar}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M15 5l-7 7 7 7" />
      </svg>
    </button>
  )
}
