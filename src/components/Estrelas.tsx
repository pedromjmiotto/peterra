import './Estrelas.css'

const ESTRELA = 'm12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z'

// Três estrelas do continente: dourada quando conquistada, branca enquanto falta.
export function Estrelas({ ganhas }: { ganhas: boolean[] }) {
  const n = ganhas.filter(Boolean).length
  return (
    <span className="estrelas-continente" role="img" aria-label={`${n} de ${ganhas.length} estrelas`}>
      {ganhas.map((g, i) => (
        <svg key={i} viewBox="0 0 24 24" className={g ? 'estrela ganha' : 'estrela'} aria-hidden="true">
          <path d={ESTRELA} />
        </svg>
      ))}
    </span>
  )
}
