import type { ReactNode } from 'react'
import { textoComCores } from '../daltonico'
import { IDIOMA, TEXTOS } from '../textos'
import { CabecalhoTela } from '../components/Cabecalho'
import { RotuloJogar } from '../components/Jogar'
import { BotaoEstudar } from '../components/BotaoEstudar'
import { Estrelas } from '../components/Estrelas'
import { LegendaMarcas } from '../components/Marca'
import { SeletorFronteira } from '../components/SeletorFronteira'
import { BANDEIRAS } from '../data/paises'
import { GUIA, GUIA_INTRO } from './guia'
import './Ajuda.css'

// Um desenho por seção: usa os mesmos componentes do jogo, então as cores e formas são as de verdade.
const DESENHOS: Record<string, () => ReactNode> = {
  inicio: () => (
    <div className="ajuda-lista">
      <button type="button">Modo treino</button>
      <button type="button">Desafio diário</button>
      <button type="button">Favoritos</button>
    </div>
  ),
  escolher: () => (
    <div className="ajuda-lista">
      <button type="button"><RotuloJogar rotulo={TEXTOS.modoClicar} /></button>
      <button type="button"><RotuloJogar rotulo={TEXTOS.modoDigitar} /></button>
      <BotaoEstudar onClick={() => {}} />
    </div>
  ),
  clicar: () => (
    <div className="ajuda-chips">
      <span className="ajuda-chip" style={{ background: '#fff', color: '#0b1a2e' }}>Brasil</span>
      <span className="ajuda-chip" style={{ background: '#f5b82e', color: '#0b1a2e' }}>Peru</span>
      <span className="ajuda-chip" style={{ background: '#c9333a', color: '#fff' }}>Chile</span>
    </div>
  ),
  relogio: () => <span className="ajuda-chip ajuda-chip-tempo">02:35 · meu recorde</span>,
  fronteiras: () => (
    <div className="ajuda-lista">
      <SeletorFronteira valor="fronteiras" onMudar={() => {}} />
      <SeletorFronteira valor="sem-fronteiras" onMudar={() => {}} />
    </div>
  ),
  cores: () => <LegendaMarcas />,
  estrelas: () => (
    <div className="ajuda-estrelas">
      <span>Europa <Estrelas ganhas={[true, false, false]} /></span>
      <span>África <Estrelas ganhas={[true, true, false]} /></span>
      <span>Oceania <Estrelas ganhas={[true, true, true]} /></span>
    </div>
  ),
  capitais: () => (
    <div className="ajuda-chips">
      <img src={BANDEIRAS.BR} alt="" className="ajuda-foto" />
      <span className="ajuda-chip">{TEXTOS.busca.modos['bandeira-pais']}</span>
      <span className="ajuda-chip">{TEXTOS.busca.modos['capital-pais']}</span>
    </div>
  ),
  pontos: () => <span className="ajuda-chip">+10 pontos por acerto</span>,
  mapa: () => <span className="ajuda-chip">Pinça: ampliar · Arrastar: mover</span>,
}

// Em português: guia ilustrado por seções. Nos outros idiomas: a lista de sempre, traduzida.
export function Ajuda({ onVoltar }: { onVoltar: () => void }) {
  const t = TEXTOS.ajuda
  if (IDIOMA !== 'pt') {
    return (
      <section className="sobre">
        <CabecalhoTela titulo={t.titulo} onVoltar={onVoltar} />
        <ul>
          {t.itens.map((item) => (
            <li key={item.titulo}>
              <strong>{item.titulo}</strong>: {textoComCores(item.texto)}
            </li>
          ))}
        </ul>
      </section>
    )
  }
  return (
    <section className="sobre ajuda">
      <CabecalhoTela titulo="Como jogar" onVoltar={onVoltar} />
      <p className="ajuda-intro">{GUIA_INTRO}</p>
      {GUIA.map((s, i) => (
        <article key={s.id} className="ajuda-secao">
          <h2>
            <span className="ajuda-numero">{i + 1}</span> {s.titulo}
          </h2>
          <div className="ajuda-desenho" role="img" aria-label={s.titulo}>
            {DESENHOS[s.id]?.()}
          </div>
          <ol>
            {s.passos.map((passo) => (
              <li key={passo}>{textoComCores(passo)}</li>
            ))}
          </ol>
        </article>
      ))}
    </section>
  )
}
