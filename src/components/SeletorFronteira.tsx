import { TEXTOS } from '../textos'
import './SeletorFronteira.css'

// Ícones sem texto: um quadro dividido por fronteiras (com) e um quadro liso (sem).
const Com = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M12 3v18M3 12h18" />
  </svg>
)
const Sem = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="3" className="liso" />
  </svg>
)

// Escolhe entre com e sem fronteiras no quiz aberto. Só aparece depois de liberado (ver game/recordes.ts).
export function SeletorFronteira({ valor, onMudar }: { valor: string; onMudar: (d: 'fronteiras' | 'sem-fronteiras') => void }) {
  const opcoes = [
    { d: 'fronteiras' as const, Icone: Com },
    { d: 'sem-fronteiras' as const, Icone: Sem },
  ]
  // Ao lado dos ícones, o nome do modo marcado, depois de dois pontos.
  return (
    <div className="seletor-fronteira-linha">
      <div className="seletor-fronteira" role="group" aria-label={TEXTOS.dificuldade}>
        {opcoes.map(({ d, Icone }) => (
          <button key={d} type="button" title={TEXTOS.dificuldades[d]} aria-label={TEXTOS.dificuldades[d]} aria-pressed={valor === d} className={valor === d ? 'ativo' : ''} onClick={() => onMudar(d)}>
            <Icone />
          </button>
        ))}
      </div>
      <span className="seletor-fronteira-rotulo">{`: ${TEXTOS.dificuldades[valor as 'fronteiras' | 'sem-fronteiras']}`}</span>
    </div>
  )
}
