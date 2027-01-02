import { Explicavel } from './Explicavel'
import type { IdAjuste } from './explicacoes'

export function Chave({ id, rotulo, marcado, onChange }: { id: IdAjuste; rotulo: string; marcado: boolean; onChange: (v: boolean) => void }) {
  return (
    <Explicavel id={id} rotulo={rotulo}>
      {/* A folga em volta aumenta a área de toque do interruptor. */}
      <label className="ajuste-toque">
        <input type="checkbox" role="switch" className="chave" aria-label={rotulo} checked={marcado} onChange={(e) => onChange(e.target.checked)} />
      </label>
    </Explicavel>
  )
}
