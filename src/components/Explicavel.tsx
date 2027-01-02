import { useId, useState, type ReactNode } from 'react'
import { explicar, type IdAjuste } from './explicacoes'

// Linha de ajuste em que o nome só abre a explicação; quem muda o ajuste é o controle ao lado.
export function Explicavel({ id, rotulo, children }: { id: IdAjuste; rotulo: string; children: ReactNode }) {
  const [aberto, setAberto] = useState(false)
  const caixa = useId()
  return (
    <>
      <div className="ajuste ajuste-dividido">
        <button type="button" className="ajuste-rotulo" aria-expanded={aberto} aria-controls={caixa} onClick={() => setAberto(!aberto)}>{rotulo}</button>
        {children}
      </div>
      {aberto && (
        <div id={caixa} className="ajuste-explica">
          <p><strong>{rotulo}</strong></p>
          {explicar(id).map(([opcao, faz]) => <p key={opcao}>{opcao && <><strong>{opcao}</strong> — </>}{faz}</p>)}
        </div>
      )}
    </>
  )
}
