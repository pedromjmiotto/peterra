import textos from './explicacoes.txt?raw'
import { IDIOMA, TEXTOS } from '../textos'
import { ta } from './textosAjustes'

// O que cada ajuste e cada opção fazem. explicacoes.txt: uma linha por idioma, campos separados por "|", nesta ordem.
export const CAMPOS = ['ligado', 'desligado', 'nada', 'comFronteiras', 'semPistas', 'idioma', 'lupa', 'nomeLocal', 'temaAuto', 'temaClaro', 'temaEscuro', 'textoNormal', 'textoGrande', 'contraste', 'daltonismo', 'fonteDislexia', 'reduzirMovimento', 'mostrarFps', 'mapaRealista', 'mapaEscuro', 'corPadrao', 'corBege', 'corCinza', 'mapaLimpo', 'tons', 'mostrarRios', 'mostrarDisputas', 'marcPequeno', 'marcMedio', 'marcGrande', 'onu', 'controle', 'vistaIdioma', 'som', 'vibracao'] as const
type Campo = (typeof CAMPOS)[number]

export const LINHAS = new Map(textos.split(/\r?\n/).filter(Boolean).map((l) => { const [i, ...c] = l.split('|'); return [i, c] }))

const CHAVES = ['lupa', 'nomeLocal', 'contraste', 'daltonismo', 'fonteDislexia', 'reduzirMovimento', 'mostrarFps', 'mapaRealista', 'mapaEscuro', 'mapaLimpo', 'tons', 'mostrarRios', 'mostrarDisputas', 'som', 'vibracao'] as const
export type IdAjuste = (typeof CHAVES)[number] | 'dificuldade' | 'idioma' | 'tema' | 'tamanhoTexto' | 'corMapa' | 'marcador' | 'vista' | 'porRodada' | 'esconderTempo' | 'telaLigada' | 'traco' | 'volume'

// Fotos reais do app (ferramentas/explicacoes-fotos.mjs), na ordem das opções.
const FOTOS = import.meta.glob<string>('../assets/explica/*.webp', { eager: true, query: '?url', import: 'default' })
export const fotoDe = (id: IdAjuste, opcao: number): string | undefined => FOTOS[`../assets/explica/${id}-${opcao}.webp`]

// [nome da opção, o que faz]. Nome vazio: explicação sem opção.
export function explicar(id: IdAjuste): [string, string][] {
  const linha = LINHAS.get(IDIOMA) ?? LINHAS.get('en')!
  const t = (c: Campo) => linha[CAMPOS.indexOf(c)]
  const maiuscula = (s: string) => s.charAt(0).toLocaleUpperCase(IDIOMA) + s.slice(1)
  switch (id) {
    case 'idioma': return [['', t('idioma')]]
    case 'dificuldade': return [[TEXTOS.dificuldades.fronteiras, t('comFronteiras')], [TEXTOS.dificuldades['sem-pistas'], t('semPistas')]]
    case 'tema': return [[maiuscula(TEXTOS.temaAutomatico), t('temaAuto')], [maiuscula(TEXTOS.temaClaro), t('temaClaro')], [maiuscula(TEXTOS.temaEscuro), t('temaEscuro')]]
    case 'tamanhoTexto': return [[TEXTOS.textoNormal, t('textoNormal')], [TEXTOS.textoGrande, t('textoGrande')]]
    case 'corMapa': return [[TEXTOS.coresMapa.padrao, t('corPadrao')], [TEXTOS.coresMapa.bege, t('corBege')], [TEXTOS.coresMapa.cinza, t('corCinza')]]
    case 'marcador': return [[TEXTOS.marcadores.pequeno, t('marcPequeno')], [TEXTOS.marcadores.medio, t('marcMedio')], [TEXTOS.marcadores.grande, t('marcGrande')]]
    case 'vista': return [[TEXTOS.vistas.onu, t('onu')], [TEXTOS.vistas.controle, t('controle')], [TEXTOS.vistas.idioma, t('vistaIdioma')]]
    case 'porRodada': return [['', ta('expRodada')]]
    case 'traco': return [['', ta('expTraco')]]
    case 'volume': return [['', ta('expVolume')]]
    case 'esconderTempo': return [[t('ligado'), ta('expTempo')], [t('desligado'), t('nada')]]
    case 'telaLigada': return [[t('ligado'), ta('expTela')], [t('desligado'), t('nada')]]
    default: return [[t('ligado'), t(id)], [t('desligado'), t('nada')]]
  }
}
