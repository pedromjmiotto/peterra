import { salvar } from './game/salvar'
// Preferências visuais e de idioma. Ficam no localStorage; o tema e o daltonismo viram atributos no <html>, lidos pelo CSS.
import type { Dificuldade } from './components/GeoMap'
import { DA_DIREITA, definirIdioma, IDIOMAS, type Idioma } from './i18n/idiomas'

export type Tema = 'automatico' | 'claro' | 'escuro'
export interface Config {
  tema: Tema
  daltonico: boolean
  realista: boolean
  lupa: boolean
  tamanhoTexto: 'normal' | 'grande'
  mapaEscuro: boolean
  vibracao: boolean
  reduzirMovimento: boolean
  contraste: boolean
  corMapa: 'padrao' | 'bege' | 'cinza'
  fonteDislexia: boolean
  mostrarRios: boolean
  // Avisos de territórios em disputa depois das respostas e nas fichas.
  mostrarDisputas: boolean
  // Vizinhos em tons diferentes da cor do mapa.
  tons: boolean
  marcador: 'pequeno' | 'medio' | 'grande'
  // Fronteiras em disputa: visão da ONU, de quem controla ou do país do idioma.
  vista: 'onu' | 'controle' | 'idioma'
  // Mapa sem nenhum nome escrito.
  mapaLimpo: boolean
  // Nome revelado também na língua do país: "Paraguai · República del Paraguay".
  nomeLocal: boolean
  idioma: Idioma
  som: boolean
  dificuldade: Dificuldade
  // Desligado (padrão): só países, continentes e bandeiras. Ligado: estados, ilhas, territórios e outros quizzes.
  modoComplexo: boolean // Sempre ligado: o modo complexo deixou de ser opção.
  // A opção de FPS só aparece depois de digitar "FPS" em Códigos.
  fpsLiberado: boolean
  mostrarFps: boolean
  porRodada: number // 0 = todas
  esconderTempo: boolean
  telaLigada: boolean
  traco: 'fina' | 'normal' | 'grossa'
  volume: 'baixo' | 'medio' | 'alto'
}

const CHAVE = 'seterra:config'
export const PADRAO: Config = { tema: 'automatico', daltonico: false, realista: false, lupa: true, tamanhoTexto: 'normal', mapaEscuro: false, vibracao: true, reduzirMovimento: false, contraste: false, corMapa: 'padrao', fonteDislexia: false, mostrarRios: false, mostrarDisputas: false, tons: true, marcador: 'medio', vista: 'onu', mapaLimpo: false, nomeLocal: false, idioma: 'pt', som: false, dificuldade: 'fronteiras', modoComplexo: true, fpsLiberado: false, mostrarFps: false, porRodada: 10, esconderTempo: false, telaLigada: true, traco: 'normal', volume: 'medio' }

// Primeira abertura: o idioma do aparelho, se o app tiver; se não, inglês.
function idiomaDoAparelho(): Idioma {
  for (const l of navigator.languages ?? []) {
    const i = l.toLowerCase().split('-')[0].replace(/^tl$/, 'fil').replace(/^no$/, 'nb').replace(/^iw$/, 'he') as Idioma
    if (IDIOMAS.includes(i)) return i
  }
  return 'en'
}

export function lerConfig(): Config {
  try {
    if (localStorage.getItem(CHAVE) === null && localStorage.getItem('seterra:usuarios') === null) return { ...PADRAO, idioma: idiomaDoAparelho() }
    // Valor de tipo errado ou idioma que não existe volta ao padrão, sem perder o resto.
    const salvos = Object.entries((JSON.parse(localStorage.getItem(CHAVE) ?? '{}') ?? {}) as Partial<Config>)
    const bons = salvos.filter(([k, v]) => typeof v === typeof PADRAO[k as keyof Config] && (k !== 'idioma' || IDIOMAS.includes(v as Idioma)))
    const lida = { ...PADRAO, ...Object.fromEntries(bons), modoComplexo: true }
    // "Sem pistas" saiu do jogo: quem tinha escolhido volta ao normal.
    return lida.dificuldade === 'sem-pistas' ? { ...lida, dificuldade: 'fronteiras' } : lida
  } catch {
    return PADRAO
  }
}

// Tema escuro efetivo: o escolhido, ou o do aparelho quando está no automático.
export function temaEscuro(c: Pick<Config, 'tema'>): boolean {
  return c.tema === 'escuro' || (c.tema === 'automatico' && matchMedia('(prefers-color-scheme: dark)').matches)
}

export function aplicarConfig(c: Config): void {
  const el = document.documentElement
  definirIdioma(c.idioma)
  el.lang = c.idioma
  el.dir = DA_DIREITA.includes(c.idioma) ? 'rtl' : 'ltr'
  if (c.tema === 'automatico') delete el.dataset.tema
  else el.dataset.tema = c.tema
  // Barra do topo do celular com a cor do fundo; no automático, cada meta vale no seu tema do aparelho.
  for (const m of document.querySelectorAll<HTMLMetaElement>('meta[name=theme-color]')) m.content = (c.tema === 'automatico' ? m.media.includes('dark') : c.tema === 'escuro') ? '#0c1c2b' : '#eef4f5'
  if (c.daltonico) el.dataset.daltonico = 'sim'
  else delete el.dataset.daltonico
  if (c.realista) el.dataset.realista = 'sim'
  else delete el.dataset.realista
  if (c.lupa) el.dataset.lupa = 'sim'
  else delete el.dataset.lupa
  if (c.tamanhoTexto === 'grande') el.dataset.texto = 'grande'
  else delete el.dataset.texto
  if (c.mapaEscuro) el.dataset.mapaEscuro = 'sim'
  else delete el.dataset.mapaEscuro
  if (c.reduzirMovimento) el.dataset.reduzirMovimento = 'sim'
  else delete el.dataset.reduzirMovimento
  if (c.contraste) el.dataset.contraste = 'sim'
  else delete el.dataset.contraste
  el.style.setProperty('--traco', String({ fina: 0.5, normal: 1, grossa: 2 }[c.traco] ?? 1))
  el.style.setProperty('--marcador', String({ pequeno: 0.75, medio: 1, grande: 1.5 }[c.marcador] ?? 1))
  if (c.mapaLimpo) el.dataset.mapaLimpo = 'sim'
  else delete el.dataset.mapaLimpo
  if (c.nomeLocal) el.dataset.nomeLocal = 'sim'
  else delete el.dataset.nomeLocal
  if (c.mostrarRios) el.dataset.rios = 'sim'
  else delete el.dataset.rios
  if (c.mostrarDisputas) el.dataset.disputas = 'sim'
  else delete el.dataset.disputas
  if (c.tons) delete el.dataset.tons
  else el.dataset.tons = 'nao'
  if (c.fonteDislexia) el.dataset.fonte = 'dislexia'
  else delete el.dataset.fonte
  if (c.corMapa === 'padrao') delete el.dataset.corMapa
  else el.dataset.corMapa = c.corMapa
}

export function salvarConfig(c: Config): void {
  try {
    salvar(CHAVE, JSON.stringify(c))
  } catch {
    // armazenamento indisponível: a preferência vale só nesta sessão
  }
}
