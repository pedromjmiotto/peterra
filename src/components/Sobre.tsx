import { TEXTOS } from '../textos'
import pacote from '../../package.json'
import { CabecalhoTela } from './Cabecalho'

// O ano das estimativas do Census em uso (cidadesEua.ts, conferido em sobre.test.ts): abrir as cidades só para lê-lo pesaria.
export const ANO_CIDADES_EUA = 2024

// Toda fonte aparece aqui, e não embaixo dos quizzes (pedido do usuário, 2026-12-28).
// Nomes e licenças não se traduzem; o que cada um fornece, sim.
export function Sobre({ onVoltar }: { onVoltar: () => void }) {
  const t = TEXTOS.creditos
  const fontes: [string, string, string][] = [
    ['Natural Earth', t.mapas, t.dominioPublico],
    ['world-atlas, us-atlas', t.mapas, 'ISC'],
    ['GeoNames', t.cidades, 'CC BY 4.0'],
    ['© OpenStreetMap contributors', `${TEXTOS.ilhasDoMundo}, ${t.cidades}`, 'ODbL'],
    ['United Nations, World Urbanization Prospects 2025', TEXTOS.maioresCidades, 'CC BY 3.0 IGO'],
    ['US Census Bureau', t.cidadesEua, t.dominioPublico],
    ['mledoze/countries', t.paises, 'ODbL'],
    ['lukes/ISO-3166 (UN M49)', t.regioes, t.semLicenca],
    ['Wikidata', t.nomes, 'CC0'],
    ['World Bank (2025)', TEXTOS.populacao, 'CC BY 4.0'],
    ['flag-icons', t.bandeiras, 'MIT'],
    ['i18n-iso-countries', t.nomes, 'MIT'],
    ['Fraunces, Atkinson Hyperlegible', t.letras, 'SIL OFL 1.1'],
    ['Smithsonian GVP (Live Atlas)', t.nomes, 'CC BY 4.0'],
  ]
  return (
    <section className="sobre">
      <CabecalhoTela titulo={TEXTOS.sobre} onVoltar={onVoltar} />
      <p>PeTerra v{pacote.version}</p>
      <ul>
        {fontes.map(([nome, uso, licenca]) => (
          <li key={nome}>
            <strong>{nome}</strong>: {uso} ({licenca})
          </li>
        ))}
      </ul>
      {[TEXTOS.fonteCidadesGeoNames, TEXTOS.fonteOsm, TEXTOS.fonteCidades(ANO_CIDADES_EUA), TEXTOS.fonteMaiores].map((f) => <p key={f}>{f}</p>)}
    </section>
  )
}
