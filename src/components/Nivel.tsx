import { useEffect, useState } from 'react'
import { divisaoDe, medalhaDe, SUBIU } from '../game/nivel'
import { DA_DIREITA } from '../i18n/idiomas'
import { IDIOMA, TEXTOS } from '../textos'
import './Nivel.css'

// Isolado (\u2068…\u2069): em árabe e hebraico, o número que vem depois do "III" trocava de lugar com ele.
export const nomeDoNivel = (degrau: number) => {
  const nome = `${TEXTOS.niveis[medalhaDe(degrau)]} ${divisaoDe(degrau)}`
  return DA_DIREITA.includes(IDIOMA) ? `\u2068${nome}\u2069` : nome
}

// Medalha com o globo do jogo; as bolinhas embaixo são a divisão (uma: III; três: I).
export function Medalha({ degrau }: { degrau: number }) {
  const pontos = (degrau % 3) + 1
  return (
    <svg className={`medalha medalha-${medalhaDe(degrau)}`} viewBox="0 0 48 54" aria-hidden="true">
      <circle cx="24" cy="23" r="22" className="medalha-aro" />
      <circle cx="24" cy="23" r="16.5" className="medalha-fundo" />
      <path d="M7.5 23h33M24 6.5v33M10.5 14h27M10.5 32h27" className="medalha-linha" />
      <ellipse cx="24" cy="23" rx="8" ry="16.5" className="medalha-linha" />
      {Array.from({ length: pontos }, (_, i) => <circle key={i} cx={24 + (i - (pontos - 1) / 2) * 10} cy="47" r="4.5" className="medalha-ponto" />)}
    </svg>
  )
}

// Aviso de nível novo, por cima de qualquer tela. Some sozinho; tocar fecha antes.
export function SubiuNivel() {
  const [degrau, setDegrau] = useState<number | null>(null)
  useEffect(() => {
    const subiu = (e: Event) => setDegrau((e as CustomEvent<number>).detail)
    window.addEventListener(SUBIU, subiu)
    return () => window.removeEventListener(SUBIU, subiu)
  }, [])
  useEffect(() => {
    if (degrau === null) return
    const h = window.setTimeout(() => setDegrau(null), 6000)
    return () => clearTimeout(h)
  }, [degrau])
  return (
    <div role="status">
      {degrau !== null && (
        <button key={degrau} type="button" className="subiu-nivel" onClick={() => setDegrau(null)}>
          <Medalha degrau={degrau} />
          <span><small>{TEXTOS.nivelNovo}</small>{nomeDoNivel(degrau)}</span>
        </button>
      )}
    </div>
  )
}
