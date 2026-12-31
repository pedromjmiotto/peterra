import { useMemo, type ReactNode } from 'react'
import { BANDEIRAS, PAISES, TERRITORIOS_COM_ILHAS } from '../data/paises'
import { nomeDoPais } from '../data/nomesPaises'
import { nomeRegiao } from '../data/nomesRegioes'
import SIGLAS from '../data/siglasPaises.json'
import { IDIOMA } from '../textos'
import { AosPoucos } from './AosPoucos'
import { IconeContinente } from './IconeContinente'
import { IconeInicio } from './IconesInicio'
import { useDuasColunas } from './useDuasColunas'

interface BotaoProps {
  nome: string
  // null: guarda o lugar, para os nomes ficarem alinhados com os que têm bandeira.
  bandeira?: string | null
  // No lugar da bandeira, para o que não é de um país só (Caribe).
  icone?: ReactNode
  detalhe?: ReactNode
  travado?: boolean
  piscar?: boolean
  // Quanto a letra do nome encolhe para a maior palavra caber inteira.
  escala?: number
  onClick: () => void
}

export const BotaoBandeira = ({ nome, bandeira, icone, detalhe, travado, piscar, escala = 1, onClick }: BotaoProps) => (
  <button type="button" className={travado ? (piscar ? 'bloqueado piscar' : 'bloqueado') : undefined} onClick={onClick}>
    {bandeira !== undefined && <span className="bandeirinha">{icone ?? (bandeira && <img src={bandeira} alt="" loading="lazy" decoding="async" />)}</span>}
    <span className="bandeira-nome">
      {escala < 1 ? <span style={{ fontSize: `${escala}em` }}>{nome}</span> : nome}
      {detalhe}
    </span>
    {travado && <IconeInicio nome="cadeado" />}
  </button>
)

const ORDEM = ['Américas', 'Europa', 'África', 'Ásia', 'Oceania', 'Antártida']

const sigla = (a: string): string | undefined => (SIGLAS as Record<string, Record<string, string>>)[IDIOMA]?.[a]

// Países com a bandeira, separados por continente. Os travados vão para o fim do continente deles.
// avanco: os que já têm algum vêm antes de todos, do maior para o menor, sem separar por continente.
export function ListaPaises({ paises, onEscolher, detalhe, avanco, travado = () => false, piscando, semTitulos }: { paises: string[]; avanco?: (pais: string) => number; onEscolher: (pais: string) => void; detalhe?: (pais: string) => ReactNode; travado?: (pais: string) => boolean; piscando?: string | null; semTitulos?: boolean }) {
  const lista = useMemo(() => {
    const aqui = new Set(paises)
    const { compare } = new Intl.Collator(IDIOMA)
    return [...PAISES, ...TERRITORIOS_COM_ILHAS].filter((p) => aqui.has(p.alpha2))
      .map((p) => ({ a: p.alpha2, continente: p.continente, nome: nomeDoPais(p.alpha2, p.nome), feito: avanco?.(p.alpha2) ?? 0 }))
      .sort((x, y) => y.feito - x.feito || compare(x.nome, y.nome))
  }, [paises, avanco])
  const { grade, umaColuna, escala } = useDuasColunas(lista.map((p) => sigla(p.a) ?? p.nome))
  const botao = (p: (typeof lista)[number]) => {
    const nome = (!umaColuna && sigla(p.a)) || p.nome
    return <BotaoBandeira key={p.a} nome={nome} escala={escala(nome)} bandeira={BANDEIRAS[p.a] ?? null} icone={p.a === 'XC' || p.a === 'XT' ? <IconeContinente nome="América" sub="Caribe" /> : undefined} travado={travado(p.a)} piscar={piscando === p.a} detalhe={detalhe?.(p.a)} onClick={() => onEscolher(p.a)} />
  }
  const resto = lista.filter((p) => !p.feito).sort((x, y) => Number(travado(x.a)) - Number(travado(y.a)))
  return (
    <div ref={grade} className={umaColuna ? 'grade-opcoes grade-paises uma-coluna' : 'grade-opcoes grade-paises'}>
      <AosPoucos porVez={3}>
        {[
          ...lista.filter((p) => p.feito).map(botao),
          ...ORDEM.filter((c) => resto.some((p) => p.continente === c)).flatMap((c) => [
            ...(semTitulos ? [] : [<h2 key={c}><IconeContinente nome={c} />{nomeRegiao(c)}</h2>]),
            ...resto.filter((p) => p.continente === c).map(botao),
          ]),
        ]}
      </AosPoucos>
    </div>
  )
}
