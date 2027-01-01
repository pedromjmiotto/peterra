import { useEffect, useRef, useState } from 'react'
import { TEXTOS } from '../textos'
import './MenuPausa.css'

// Aparece uma vez por quiz, no primeiro 100% com fronteiras: convida a jogar o modo que acabou de abrir.
export function ConviteSemFronteiras({ onJogar, onFechar }: { onJogar: () => void; onFechar: () => void }) {
  const caixa = useRef<HTMLDialogElement>(null)
  // Um instante depois do último acerto, para a pessoa ver que fechou o quiz.
  const [aberto, setAberto] = useState(false)
  useEffect(() => { const t = setTimeout(() => setAberto(true), 900); return () => clearTimeout(t) }, [])
  useEffect(() => { if (aberto) caixa.current?.showModal?.() }, [aberto])
  if (!aberto) return null
  return (
    <dialog ref={caixa} className="menu-pausa" aria-labelledby="titulo-convite" onClose={onFechar}>
      <h2 id="titulo-convite">{TEXTOS.dificuldades['sem-fronteiras']}</h2>
      <p>{TEXTOS.convidaSemFronteiras}</p>
      <button type="button" className="principal" autoFocus onClick={onJogar}>{TEXTOS.jogar}</button>
      <button type="button" onClick={onFechar}>{TEXTOS.voltar}</button>
    </dialog>
  )
}
