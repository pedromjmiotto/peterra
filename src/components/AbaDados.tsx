import type { ReactNode } from 'react'
import { CONTA_LIGADA, sessao } from '../conta/servico'
import { textosConta } from '../conta/Conta'
import { TEXTOS, IDIOMA } from '../textos'
import { ta } from './textosAjustes'

const ICONES = {
  estatisticas: 'M5 20V10M12 20V4M19 20v-7',
  salvar: 'M12 3v12M7 10l5 5 5-5M5 21h14',
  restaurar: 'M12 15V3M7 8l5-5 5 5M5 21h14',
  sobre: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7h.01',
  codigos: 'M9 7l-5 5 5 5M15 7l5 5-5 5',
  padrao: 'M4 12a8 8 0 1 0 3-6M7 2v4h4',
  zerar: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',
}

function Linha({ icone, nome, faz, onClick, perigo, children }: { icone: keyof typeof ICONES; nome: string; faz: string; onClick?: () => void; perigo?: boolean; children?: ReactNode }) {
  const dentro = (
    <>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONES[icone]} /></svg>
      <span className="dado-texto"><strong>{nome}</strong><span>{faz}</span></span>
      <span className="ajuste-valor" aria-hidden="true">›</span>
      {children}
    </>
  )
  const classe = perigo ? 'ajuste dado perigo' : 'ajuste dado'
  // Sem clique: é o campo de arquivo, que precisa ser um rótulo para abrir ao tocar.
  return onClick ? <button type="button" className={classe} onClick={onClick}>{dentro}</button> : <label className={classe}>{dentro}</label>
}

interface Props {
  ir: (tela: 'conta' | 'estatisticas' | 'zerar' | 'codigos' | 'sobre') => void
  salvar: () => void
  restaurar: (arquivo: File | undefined) => void
  voltarAoPadrao: () => void
}

export function AbaDados({ ir, salvar, restaurar, voltarAoPadrao }: Props) {
  const eu = CONTA_LIGADA ? sessao() : null
  return (
    <section className="ajustes-grupo">
      {CONTA_LIGADA && (
        <div className="cartao-conta">
          <strong>{ta(eu ? 'naNuvem' : 'semConta')}</strong>
          <span>{eu ? eu.email : ta('semContaDica')}</span>
          {eu?.visto && <span>{ta('salvoEm').replace('{0}', new Date(eu.visto).toLocaleString(IDIOMA, { dateStyle: 'short', timeStyle: 'short' }))}</span>}
          <button type="button" onClick={() => ir('conta')}>{eu ? textosConta().titulo : ta('entrar')}</button>
        </div>
      )}
      <h3>{ta('seuJogo')}</h3>
      <Linha icone="estatisticas" nome={TEXTOS.estatisticas} faz={ta('estatDesc')} onClick={() => ir('estatisticas')} />
      <h3>{ta('copia')}</h3>
      <Linha icone="salvar" nome={TEXTOS.exportar} faz={ta('salvarDesc')} onClick={salvar} />
      <Linha icone="restaurar" nome={TEXTOS.importar} faz={ta('restaurarDesc')}>
        <input type="file" accept="application/json,.json" className="ajuste-arquivo" onChange={(e) => { restaurar(e.target.files?.[0]); e.target.value = '' }} />
      </Linha>
      <h3>{TEXTOS.sobre}</h3>
      <Linha icone="sobre" nome={TEXTOS.sobre} faz={ta('sobreDesc')} onClick={() => ir('sobre')} />
      <Linha icone="codigos" nome={TEXTOS.codigos} faz={ta('codigosDesc')} onClick={() => ir('codigos')} />
      <h3>{ta('cuidado')}</h3>
      <Linha icone="padrao" nome={ta('padrao')} faz={ta('padraoDesc')} onClick={voltarAoPadrao} />
      <Linha icone="zerar" nome={TEXTOS.zerarQuiz} faz={TEXTOS.zerarExplica} onClick={() => ir('zerar')} perigo />
    </section>
  )
}
