import { IconeInicio } from './IconesInicio'
import DISPUTAS from '../data/disputas.json'
import { disputasDe } from '../i18n/idiomas'
import { IDIOMA, virgula } from '../textos'

// Campo da disputa no idioma atual (ex.: nomeFr, notaDe); sem ele, cai no inglês e no português.
export function campoDisputa(d: object, campo: 'nome' | 'nota'): string {
  const novas = disputasDe()
  if (novas) {
    const [nome, nota] = novas[1 + DISPUTAS.indexOf(d as (typeof DISPUTAS)[number])].split('|')
    // As reivindicações na Antártida estão suspensas: a nota não começa com "Em disputa".
    return campo === 'nome' ? nome : d === DISPUTAS.find((x) => x.nome.startsWith('Antártida')) ? nota : `${novas[0]} ${nota}`
  }
  const sufixo = IDIOMA === 'pt' ? '' : IDIOMA.charAt(0).toUpperCase() + IDIOMA.slice(1)
  const v = d as Record<string, string>
  return v[campo + sufixo] ?? v[campo + 'En'] ?? v[campo]
}

// Só com o ajuste "Disputas entre países" ligado; vem desligado (pedido do usuário, 2026-12-27).
const ligadas = () => document.documentElement.dataset.disputas === 'sim'

// Notas dos territórios em disputa em que algum dos países aparece, no idioma atual.
export function NotasDisputa({ paises }: { paises: string[] }) {
  if (!ligadas()) return null
  return (
    <>
      {DISPUTAS.filter((d) => d.paises.some((a) => paises.includes(a))).map((d) => (
        <p key={d.nome} className="ficha-disputa">
          <strong>{campoDisputa(d, 'nome')}.</strong> {campoDisputa(d, 'nota')}
        </p>
      ))}
    </>
  )
}

// No quiz de mapa não há pausa entre as respostas: só os nomes das disputas do último país; tocar abre as notas.
export function DisputaNoMapa({ alpha2, nome }: { alpha2: string; nome: string }) {
  const disputas = DISPUTAS.filter((d) => d.paises.includes(alpha2))
  if (disputas.length === 0 || !ligadas()) return null
  return (
    <details className="disputa-mapa">
      <summary><IconeInicio nome="aviso" /> {nome}: {disputas.map((d) => campoDisputa(d, 'nome')).join(virgula())}</summary>
      <NotasDisputa paises={[alpha2]} />
    </details>
  )
}
