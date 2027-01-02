import { Explicavel } from './Explicavel'
import type { IdAjuste } from './explicacoes'
import { useState } from 'react'
import { IDIOMAS, NOMES_IDIOMAS, type Idioma } from '../i18n/idiomas'
import './SeletorIdioma.css'

// Idioma com a cara do app: a linha mostra o atual; ao tocar, abre a lista das línguas dentro da própria tela.
export function SeletorIdioma({ explica, rotulo, valor, onMudar }: { explica?: IdAjuste; rotulo: string; valor: Idioma; onMudar: (i: Idioma) => void }) {
  const [aberto, setAberto] = useState(false)
  return (
    <div className="seletor-idioma">
      {explica ? (
        <Explicavel id={explica} rotulo={rotulo}>
          <button type="button" className="seletor-idioma-valor seletor-idioma-linha" aria-label={`${rotulo}: ${NOMES_IDIOMAS[valor]}`} aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
            {NOMES_IDIOMAS[valor]}
            <svg className={aberto ? 'girada' : ''} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 10l5 5 5-5z" />
            </svg>
          </button>
        </Explicavel>
      ) : (
        <button type="button" className="ajuste seletor-idioma-linha" aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
          <span className="ajuste-rotulo">{rotulo}</span>
          <span className="seletor-idioma-valor">
            {NOMES_IDIOMAS[valor]}
            <svg className={aberto ? 'girada' : ''} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 10l5 5 5-5z" />
            </svg>
          </span>
        </button>
      )}
      {aberto && (
        <ul className="seletor-idioma-lista" role="listbox" aria-label={rotulo}>
          {IDIOMAS.map((i) => (
            <li key={i}>
              <button
                type="button"
                role="option"
                // Cada nome está na própria língua: assim o leitor de tela usa a voz certa.
                lang={i}
                aria-selected={i === valor}
                className={i === valor ? 'marcado' : ''}
                onClick={() => {
                  onMudar(i)
                  setAberto(false)
                }}
              >
                {NOMES_IDIOMAS[i]}
                {i === valor && (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 16.2l-3.5-3.5L4 14.2l5 5 11-11-1.5-1.5z" />
                  </svg>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
