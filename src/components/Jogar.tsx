import './Jogar.css'

// Botão que começa um jogo: ▶ antes do nome, para não parecer filtro dos recordes.
export function RotuloJogar({ rotulo }: { rotulo: string }) {
  return (
    <>
      <svg className="icone-jogar" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 5.5v13l10-6.5z" />
      </svg>
      <span>{rotulo}</span>
    </>
  )
}
