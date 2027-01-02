import { useEffect, useId, useSyncExternalStore, type ReactNode } from 'react'
import { explicar, fotoDe, type IdAjuste } from './explicacoes'

export const DURACAO = 200 // o mesmo da transição em .ajuste-caixa

// Só uma explicação aberta por vez: a antiga termina de fechar antes de a nova crescer.
let aberta: string | null = null
let espera: ReturnType<typeof setTimeout> | undefined
const ouvintes = new Set<() => void>()
const definir = (v: string | null) => { aberta = v; ouvintes.forEach((f) => f()) }
const ouvir = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }

function alternar(caixa: string) {
  clearTimeout(espera)
  if (!aberta) return definir(caixa)
  const outra = aberta !== caixa
  definir(null)
  if (outra) espera = setTimeout(() => definir(caixa), DURACAO)
}

// Linha de ajuste em que o nome só abre a explicação; quem muda o ajuste é o controle ao lado.
export function Explicavel({ id, rotulo, children }: { id: IdAjuste; rotulo: string; children: ReactNode }) {
  const caixa = useId()
  const aberto = useSyncExternalStore(ouvir, () => aberta === caixa)
  // Ao sair da tela, nada fica aberto para a próxima visita.
  useEffect(() => () => { clearTimeout(espera); aberta = null }, [])
  return (
    <div>
      <div className="ajuste ajuste-dividido">
        <button type="button" className="ajuste-rotulo" aria-expanded={aberto} aria-controls={caixa} onClick={() => alternar(caixa)}>{rotulo}</button>
        {children}
      </div>
      <div id={caixa} className={aberto ? 'ajuste-caixa aberta' : 'ajuste-caixa'}>
        <div>
          <div className="ajuste-explica">
            {explicar(id).map(([opcao, faz], k) => (
              <p key={opcao}>
                {opcao && <><strong>{opcao}:</strong> </>}{faz}
                {fotoDe(id, k) && <img src={fotoDe(id, k)} alt="" loading="lazy" width="240" height="160" />}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
