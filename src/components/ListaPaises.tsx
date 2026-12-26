import type { ReactNode } from 'react'
import { BANDEIRAS, PAISES } from '../data/paises'
import { nomeDoPais } from '../data/nomesPaises'
import { nomeRegiao } from '../data/nomesRegioes'
import { IDIOMA } from '../textos'
import { AosPoucos } from './AosPoucos'
import { IconeContinente } from './IconeContinente'
import { IconeInicio } from './IconesInicio'

interface BotaoProps {
  nome: string
  // null: guarda o lugar, para os nomes ficarem alinhados com os que têm bandeira.
  bandeira?: string | null
  detalhe?: ReactNode
  travado?: boolean
  piscar?: boolean
  onClick: () => void
}

export const BotaoBandeira = ({ nome, bandeira, detalhe, travado, piscar, onClick }: BotaoProps) => (
  <button type="button" className={travado ? (piscar ? 'bloqueado piscar' : 'bloqueado') : undefined} onClick={onClick}>
    {bandeira !== undefined && <span className="bandeirinha">{bandeira && <img src={bandeira} alt="" loading="lazy" decoding="async" />}</span>}
    <span className="bandeira-nome">
      {/[^\s-]{11}/.test(nome) ? <span className="nome-longo">{nome}</span> : nome}
      {detalhe}
    </span>
    {travado && <IconeInicio nome="cadeado" />}
  </button>
)

const ORDEM = ['Américas', 'Europa', 'África', 'Ásia', 'Oceania']

// Países com a bandeira, separados por continente. Os travados vão para o fim do continente deles.
export function ListaPaises({ paises, onEscolher, detalhe, travado = () => false, piscando }: { paises: string[]; onEscolher: (pais: string) => void; detalhe?: (pais: string) => ReactNode; travado?: (pais: string) => boolean; piscando?: string | null }) {
  const aqui = new Set(paises)
  const { compare } = new Intl.Collator(IDIOMA)
  const lista = PAISES.filter((p) => aqui.has(p.alpha2)).map((p) => ({ a: p.alpha2, continente: p.continente, nome: nomeDoPais(p.alpha2, p.nome), preso: travado(p.alpha2) }))
  return (
    <div className="grade-opcoes grade-paises">
      <AosPoucos porVez={3}>
        {ORDEM.filter((c) => lista.some((p) => p.continente === c)).flatMap((c) => [
          <h2 key={c}><IconeContinente nome={c} />{nomeRegiao(c)}</h2>,
          ...lista
            .filter((p) => p.continente === c)
            .sort((x, y) => Number(x.preso) - Number(y.preso) || compare(x.nome, y.nome))
            .map((p) => <BotaoBandeira key={p.a} nome={p.nome} bandeira={BANDEIRAS[p.a] ?? null} travado={p.preso} piscar={piscando === p.a} detalhe={detalhe?.(p.a)} onClick={() => onEscolher(p.a)} />),
        ])}
      </AosPoucos>
    </div>
  )
}
