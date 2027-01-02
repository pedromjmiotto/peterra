import textos from './textosAjustes.txt?raw'
import { IDIOMA } from '../textos'

// Textos da aba Dados e dos ajustes novos. Uma linha por idioma, campos separados por "|", nesta ordem.
export const CAMPOS_AJUSTES = ['porRodada', 'todas', 'esconderTempo', 'confirmarSaida', 'telaLigada', 'traco', 'fina', 'grossa', 'volume', 'baixo', 'alto', 'padrao', 'padraoPergunta', 'semConta', 'semContaDica', 'entrar', 'naNuvem', 'salvoEm', 'seuJogo', 'copia', 'cuidado', 'estatDesc', 'salvarDesc', 'restaurarDesc', 'sobreDesc', 'codigosDesc', 'padraoDesc', 'expRodada', 'expTempo', 'expSaida', 'expTela', 'expTraco', 'expVolume'] as const
export type CampoAjuste = (typeof CAMPOS_AJUSTES)[number]

export const LINHAS_AJUSTES = new Map(textos.split(/\r?\n/).filter(Boolean).map((l) => { const [i, ...c] = l.split('|'); return [i, c] }))

export const ta = (c: CampoAjuste) => (LINHAS_AJUSTES.get(IDIOMA) ?? LINHAS_AJUSTES.get('en')!)[CAMPOS_AJUSTES.indexOf(c)]
