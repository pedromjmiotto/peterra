import { useState } from 'react'
import { IDIOMA, TEXTOS, virgula } from '../textos'
import './ListaItens.css'

// O que cai no quiz: três nomes e reticências; ao tocar, a lista inteira.
export function ListaItens({ nomes }: { nomes: string[] }) {
  const [aberta, setAberta] = useState(false)
  const emOrdem = [...nomes].sort(new Intl.Collator(IDIOMA).compare)
  if (!aberta && nomes.length > 3)
    return (
      <button type="button" className="lista-itens" aria-expanded="false" aria-label={`${TEXTOS.verLista} (${nomes.length})`} onClick={() => setAberta(true)}>
        <span>{emOrdem.slice(0, 3).join(virgula())}</span>
        <b aria-hidden="true">•••</b>
      </button>
    )
  return (
    <button type="button" className="lista-itens aberta" aria-expanded="true" onClick={() => setAberta(false)}>
      {emOrdem.join(virgula())}
    </button>
  )
}
