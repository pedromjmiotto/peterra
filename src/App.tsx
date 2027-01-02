import { temProgresso, zerarQuiz } from './game/zerar'
import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useState, Fragment, type ReactNode } from 'react'
import { LegendaMarcas, marcas } from './components/Marca'
import { marcarItemAcertado } from './game/itensContinente'
import { estrelasDoContinente } from './game/estrelasContinente'
import { Estrelas } from './components/Estrelas'
import { PaisesPerguntas } from './perguntas/PaisesPerguntas'
import { MedidorFps } from './components/MedidorFps'
import { Medalha, nomeDoNivel, SubiuNivel } from './components/Nivel'
import { telaAdiada } from './components/telaAdiada'
import { useNumeros } from './components/useNumeros'
import { useVoltaAndroid } from './components/voltaAndroid'
import { AvisoBloqueio, useBloqueio } from './components/Bloqueado'
import { carregarContornos, carregarEstadosLonLat, carregarPaises, type Item } from './data/geo'
import { QUIZZES } from './data/quizzes'
import { CONTINENTES, GRUPOS_CONHECIDOS, FAIXA_LAT_EUROPA, QUIZZES_AMERICAS, QUIZZES_MUNDO } from './data/quizzesMundo'
// Ferramenta de desenvolvimento: não entra no app publicado.
const PaginaDev = import.meta.env.DEV ? lazy(() => import('./dev/PaginaDev')) : null
// Telas pesadas (dados de cidades e de estudo) carregam só quando abertas.
import { PaisesDominio } from './dominio/PaisesDominio'
import type { Alcance, Regiao } from './dominio/paises'
import type { Tela as TelaDominio } from './dominio/DominioAmerica'
const DominioAmerica = telaAdiada(() => import('./dominio/DominioAmerica').then((m) => m.DominioAmerica))
const MaioresCidades = telaAdiada(() => import('./maiores/MaioresCidades').then((m) => m.MaioresCidades))
const IlhasDoMundo = telaAdiada(() => import('./ilhas/IlhasDoMundo').then((m) => m.IlhasDoMundo))
const Perguntas = telaAdiada(() => import('./perguntas/Perguntas').then((m) => m.Perguntas))
// Os dados que mais demoram vêm antes, um arquivo por vez: tudo junto parava a tela por 40 ms num celular fraco.
const trazerExtras = async () => {
  await import('./data/lugares.json')
  await import('./data/fisica.json')
  await import('./data/rios.json')
  await import('./data/nomesVias.json')
  await import('./data/nomesLugares.json')
  await import('./data/centrosLugares.json')
  return import('./extras/Extras')
}
const Extras = telaAdiada(() => trazerExtras().then((m) => m.Extras))
const BandeirasEstados = telaAdiada(() => trazerExtras().then((m) => m.BandeirasEstados))
import { EstudarMapa } from './game/EstudarMapa'
import type { Tela as TelaEstudo } from './estudo/Estudo'
const Continente = telaAdiada(() => import('./continente/Continente').then((m) => m.Continente))
import type { Aba } from './continente/Continente'
const Estudo = telaAdiada(() => import('./estudo/Estudo').then((m) => m.Estudo))
const Diario = telaAdiada(() => import('./diario/Diario').then((m) => m.Diario))
const Sobre = telaAdiada(() => import('./components/Sobre').then((m) => m.Sobre))
const Ajuda = telaAdiada(() => import('./ajuda/Ajuda').then((m) => m.Ajuda))
const Codigos = telaAdiada(() => import('./components/Codigos').then((m) => m.Codigos))
const PainelLado = telaAdiada(() => import('./components/PainelLado').then((m) => m.PainelLado))
const Estatisticas = telaAdiada(() => import('./estatisticas/Estatisticas').then((m) => m.Estatisticas))
import { Pesquisa, FILTROS_INICIAIS, type Filtros } from './pesquisa/Pesquisa'
import { buscar } from './pesquisa/buscar'
import { PAISES } from './data/paises'
import MUNDO from './data/world.json'
import { ClickGame } from './game/ClickGame'
import { TypeGame } from './game/TypeGame'
import { liberarSemFronteira, limiteDoRelogio, registrarRecorde, semFronteiraLiberado, type Modo } from './game/recordes'
import { SeletorFronteira } from './components/SeletorFronteira'
import { ConviteSemFronteiras } from './components/ConviteSemFronteiras'
import { RotuloJogar } from './components/Jogar'
import { BotaoEstudar } from './components/BotaoEstudar'
import { SeletorIdioma } from './components/SeletorIdioma'
import { lerUsuarios, registrarHistorico, trocarUsuario, type Usuarios } from './game/usuarios'
import { Historico, TelaUsuarios } from './usuarios/Usuarios'
import { BoasVindas } from './usuarios/BoasVindas'
import { lerRegistros, registrarResposta, vencidos } from './game/leitner'
import { chaveDia, diasFeitos, sequenciaAtual } from './game/diario'
import { exportarProgresso, importarProgresso } from './game/backup'
import { Conta } from './conta/Conta'
import { ESTADOS_EN, nomeEstado } from './data/geo'
import { APELIDOS_EUA } from './data/siglasEua'
import { nomeDoPais, nomesCapitais, outrosNomesCapitais } from './data/nomesPaises'
import { nomeRegiao } from './data/nomesRegioes'
import NOMES_AMERICA from './data/estadosAmericaPaises.json'
import CIDADES_GRANDES from './data/cidadesGrandes.json'
import { divisao } from './dominio/divisoes'
import { fracao, temQuizEstados } from './game/dominio'
import { AbaDados } from './components/AbaDados'
import { ta } from './components/textosAjustes'
import { Chave } from './components/Chave'
import { Explicavel } from './components/Explicavel'
import type { IdAjuste } from './components/explicacoes'
import { Ajustes } from './components/usePausa'
import { TelaComPausa } from './components/TelaComPausa'
import { Abas } from './components/Abas'
import { ListaItens } from './components/ListaItens'
import { lerFavoritos } from './game/favoritos'
import { lerRecentes } from './game/recentes'
import { useLargo } from './components/useLargo'
import { CATALOGO, CATEGORIAS } from './game/catalogo'
import { paisDaCidade } from './game/dominio'
import { registrarRodada } from './game/rodada'
import { anotarTela, telaGuardada } from './game/guardada'
import { lerEstatisticas, registrarPartida } from './game/estatisticas'
import { degrauDe, pontosDeNivel } from './game/nivel'
import { CabecalhoTela } from './components/Cabecalho'
import { AbrirAjudaContext } from './components/AbrirAjuda'
import { GruposRegiao, paisesDoGrupo } from './perguntas/GruposRegiao'
import { GloboDecorativo } from './components/GloboDecorativo'
import { IconeInicio } from './components/IconesInicio'
import { iconeQuiz } from './components/icones'
import { adiantarMapa, adiantarMapas, adiantarPaises, type Dificuldade, type Enquadramento } from './components/GeoMap'
import { TEXTOS } from './textos'
import { aplicarConfig, lerConfig, PADRAO, salvarConfig, temaEscuro, type Config, type Tema } from './config'
import { aliasesDe } from './data/aliases'
import { letrasDoIdioma, prepararLetras } from './fontes/letras'
import { carregarIdioma, TEXTOS as T, type Idioma } from './i18n/idiomas'
import pacote from '../package.json'
import type { TipoPergunta, TipoSessao } from './game/perguntas'
import type { Tipo as TipoExtra } from './extras/Extras'


const TIPOS_BANDEIRA: TipoSessao[] = ['bandeira-pais', 'pais-bandeira']
const TIPOS_CAPITAL: TipoSessao[] = ['capital-pais', 'pais-capital']

// Países: quizzes de mapa. Estados: quiz de estados por país. Domínio: cidades, liberadas pelos estados.
// Bandeiras e capitais: países (grupos de região) ou estados, províncias e regiões.
const seletorEstados = (tipo: 'bandeiras' | 'capitais', ativo: 'paises' | 'estados', mudar: (t: Tela) => void) => (
  <div className="seletor-modo">
    <button type="button" aria-pressed={ativo === 'paises'} className={ativo === 'paises' ? 'ativo' : ''} onClick={() => mudar({ tipo })}>
      {TEXTOS.modoPaises}
    </button>
    <button type="button" aria-pressed={ativo === 'estados'} className={ativo === 'estados' ? 'ativo' : ''} onClick={() => mudar({ tipo: `${tipo}Estados` })}>
      {TEXTOS.modoEstados}
    </button>
  </div>
)

const PROXIMO_TEMA: Record<Tema, Tema> = { automatico: 'claro', claro: 'escuro', escuro: 'automatico' }

type Tela =
  | { tipo: 'inicio' }
  | { tipo: 'pesquisa' }
  | { tipo: 'favoritos' }
  | { tipo: 'maiores'; pai: Tela }
  | { tipo: 'ilhas'; direto?: string; pai: Tela }
  | { tipo: 'ajuda'; pai?: Tela }
  | { tipo: 'perguntaDireta'; continente?: string; pai?: Tela; modo: TipoPergunta; alvos: string[]; resposta: Modo }
  | { tipo: 'contPaises'; continente: string; modo: TipoPergunta; pai?: Tela }
  | { tipo: 'dominioAmerica'; regiao: Regiao; modo: Alcance; pai?: Tela; inicial: TelaDominio }
  | { tipo: 'capitaisEstados' }
  | { tipo: 'perguntas' }
  | { tipo: 'mapas' }
  | { tipo: 'treino' }
  | { tipo: 'configuracoes' }
  | { tipo: 'zerar' }
  | { tipo: 'usuarios' }
  | { tipo: 'bandeiras' | 'capitais'; grupo?: number; pai?: Tela }
  | { tipo: 'bandeirasEstados'; pais?: string; pai?: Tela }
  | { tipo: 'estudo'; inicial: TelaEstudo; pai?: Tela }
  | { tipo: 'diario' }
  | { tipo: 'estatisticas'; doInicio?: boolean }
  | { tipo: 'sobre' }
  | { tipo: 'conta' }
  | { tipo: 'codigos' }
  | { tipo: 'extras'; direto?: TipoExtra; continente?: string; pai?: Tela } // direto: aberto pela pesquisa, sem passar pela lista
  | { tipo: 'continente'; nome: string; pai: Tela; aba?: Aba }
  | { tipo: 'modo'; quizId: string; pai: Tela; ultimo?: Modo | 'relogio' }
  | { tipo: 'jogo'; quizId: string; modo: Modo | 'relogio' | 'estudar'; pai: Tela }

// Nas configurações, sem fronteiras não aparece: ele é escolhido em cada quiz, depois de liberado (SeletorFronteira).
const DIFICULDADES: Dificuldade[] = ['fronteiras', 'sem-pistas']


const modos = (): { modo: Modo; rotulo: string }[] => [
  { modo: 'clicar', rotulo: TEXTOS.modoClicar },
  { modo: 'digitar', rotulo: TEXTOS.modoDigitar },
]

// Dados geográficos por tela: cada um vem do pacote local só quando a tela precisa.
type Dados = { paises?: Item[]; estadosLonLat?: Item[]; contornos?: Item[] }
const CARGA: Record<keyof Dados, (idioma: Idioma, vista: Config['vista']) => Promise<Item[]>> = {
  paises: carregarPaises,
  estadosLonLat: carregarEstadosLonLat,
  contornos: carregarContornos,
}

// Nomes dos estados em 20 idiomas (1,3 MB): só a busca e as estatísticas usam. No arquivo principal, atrasavam a abertura do app.
type NomesEstados = typeof import('./data/nomesEstadosAmerica')
const trazerNomesEstados = () => import('./data/nomesEstadosAmerica')

function necessarios(t: Tela): (keyof Dados)[] {
  if (t.tipo === 'jogo') return infoQuiz(t.quizId).estados ? ['estadosLonLat', 'paises'] : ['paises']
  if (t.tipo === 'perguntaDireta' && t.modo === 'contorno') return ['paises', 'contornos']
  if (['mundo', 'continente', 'modo', 'estudo', 'dominioAmerica', 'perguntaDireta', 'contPaises', 'extras', 'maiores', 'ilhas'].includes(t.tipo)) return ['paises']
  return []
}


// Dados de um quiz, do quiz base (estados/países da Parte 1) ou de um quiz do mundo.
function infoQuiz(quizId: string): { titulo: string; itens: string[]; estados: boolean; centro?: [number, number]; faixaLat?: [number, number] } {
  const base = QUIZZES.find((q) => q.id === quizId)
  if (base) return { titulo: T.quizzes[quizId], itens: base.itens, estados: quizId === 'estados-eua', faixaLat: quizId === 'europa' ? FAIXA_LAT_EUROPA : undefined }
  const m = QUIZZES_MUNDO.find((q) => q.id === quizId)!
  // Títulos de continente e do mundo são montados aqui, no idioma atual.
  const titulo = m.id === 'mundo' ? T.mundoInteiro : m.id.startsWith('cont:') ? `${nomeRegiao(m.titulo)} · ${T.continenteInteiro}` : nomeRegiao(m.titulo)
  return { titulo, itens: m.itens, estados: false, centro: m.centro, faixaLat: m.faixaLat }
}

// Nome nas estatísticas: os modos Domínio usam ids "dom:<tipo>:<lugar>".
const existeQuiz = (id: string) => CATEGORIAS.some((c) => CATALOGO[c].includes(id))
// Menus que, no computador, têm o painel ao lado. As telas de jogo usam a largura toda.
const COM_PAINEL = new Set<Tela['tipo']>(['inicio', 'treino', 'mapas', 'continente', 'modo', 'favoritos', 'bandeiras', 'capitais', 'bandeirasEstados', 'capitaisEstados', 'extras', 'estudo', 'diario', 'configuracoes', 'ajuda', 'usuarios'])

function tituloEstatistica(id: string, idioma: Idioma, nomes?: NomesEstados): string {
  // Progresso importado de outra versão pode trazer um quiz que esta não tem: fica o nome guardado no id.
  const [familia, qual, grupo] = id.split(':')
  if (id === 'cidades:mundo') return TEXTOS.maioresCidades
  if (familia === 'ilhas') return `${TEXTOS.ilhasDoMundo} · ${qual.length === 2 ? nomeDoPais(qual, PAISES.find((p) => p.alpha2 === qual)?.nome ?? qual, idioma) : nomes ? nomes.nomeEstadoAmerica(qual, idioma) : qual} · ${grupo}`
  if (familia === 'extra') return (TEXTOS.extras.tipos as Record<string, string>)[qual] ?? qual
  if (familia === 'bandeiras') return `${TEXTOS.treinoBandeiras} · ${nomeDoPais(qual, PAISES.find((p) => p.alpha2 === qual)?.nome ?? qual, idioma)}`
  if (familia === 'perg') return `${qual === 'bandeiras' ? TEXTOS.treinoBandeiras : TEXTOS.treinoCapitais} · ${TEXTOS.gruposRegiao[Number(grupo) - 1] ?? grupo}`
  if (!id.startsWith('dom:')) return [...QUIZZES, ...QUIZZES_MUNDO].some((q) => q.id === id) ? infoQuiz(id).titulo : nomeRegiao(id.slice(id.indexOf(':') + 1))
  const [, tipo, lugar, g] = id.split(':')
  if (tipo === 'eua') return `${TEXTOS.dominioEua} · ${lugar in ESTADOS_EN ? nomeEstado(lugar, idioma) : lugar}`
  if (tipo === 'am') {
    if (!nomes) return TEXTOS.modoDominio
    const a2 = nomes.paisDoEstado(lugar)
    const estado = lugar.endsWith('-pequenas') ? TEXTOS.regioesPequenas : nomes.nomeEstadoAmerica(lugar, idioma)
    const pais = a2 && (NOMES_AMERICA as Record<string, string>)[a2]
    return pais ? `${nomeDoPais(a2, pais, idioma)} · ${estado}` : `${TEXTOS.modoDominio} · ${estado}`
  }
  const d = divisao(lugar, idioma)
  return `${tipo === 'capitais' ? TEXTOS.quizCapitais(d) : TEXTOS.quizEstados(d)} · ${nomeDoPais(lugar, lugar === 'US' ? 'Estados Unidos' : ((NOMES_AMERICA as Record<string, string>)[lugar] ?? lugar), idioma)}${g ? ` · ${TEXTOS.grupo(Number(g.slice(1)))}` : ''}`
}

const regiaoDe = (a: string) => MUNDO.find((c) => c.subregioes.some((s) => s.paises.some((p) => p.alpha2 === a)))!.continente as Regiao

const CORES_MAPA: Config['corMapa'][] = ['padrao', 'bege', 'cinza']
// No APK o Android pergunta onde salvar; no navegador, baixa.
function salvarJson(nome: string, texto: string) {
  const app = (window as unknown as { PeTerraApp?: { salvar: (nome: string, texto: string) => void } }).PeTerraApp
  if (app) return app.salvar(nome, texto)
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([texto], { type: 'application/json' }))
  a.download = nome
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000)
}

function baixarProgresso() {
  salvarJson(`peterra-progresso-${chaveDia()}.json`, exportarProgresso())
}

async function restaurarProgresso(arquivo: File | undefined) {
  if (!arquivo || !window.confirm(TEXTOS.confirmarImportar)) return
  // Arquivo que sumiu ou não abre cai no mesmo aviso de arquivo inválido.
  if (importarProgresso(await arquivo.text().catch(() => ''))) location.reload()
  else window.alert(TEXTOS.arquivoInvalido)
}

// O mapa que o quiz abre.
function mapaDoQuiz(quizId: string, dados: Dados) {
  const info = infoQuiz(quizId)
  const features = ((info.estados ? dados.estadosLonLat : dados.paises) ?? []).filter((f) => info.itens.includes(f.id))
  const enquadramento: Enquadramento = info.estados ? 'eua' : quizId === 'mundo' ? 'mundo' : 'continente'
  // Estados: os países em volta. Continente e mundo: tudo o que não é resposta (no mundo, a Groenlândia era mar).
  const contexto = (dados.paises ?? []).filter((f) => (info.estados ? f.id === 'CA' || f.id === 'MX' : !info.itens.includes(f.id)))
  return { features, enquadramento, contexto, centro: info.centro, faixaLat: info.faixaLat }
}

export default function App() {
  if (PaginaDev && window.location.pathname === '/dev')
    return (
      <Suspense>
        <PaginaDev />
      </Suspense>
    )
  return <Jogo />
}

function Jogo() {
  const [dados, setDados] = useState<Dados>({})
  const [erro, setErro] = useState(false)
  const avisos = useBloqueio()
  const [usuarios, setUsuarios] = useState<Usuarios>(lerUsuarios)
  const atualizarUsuarios = () => setUsuarios(lerUsuarios())
  const [tela, setTela] = useState<Tela>({ tipo: 'inicio' })
  useVoltaAndroid(tela, setTela)
  // Um quiz que saiu do jogo não reabre. Depois da tela inicial, e não no lugar dela: assim o voltar do Android tem para onde ir.
  useLayoutEffect(() => { const t = telaGuardada() as Tela | undefined; if (t && (!('quizId' in t) || [...QUIZZES, ...QUIZZES_MUNDO].some((q) => q.id === t.quizId))) setTela(t) }, [])
  useEffect(() => anotarTela(tela), [tela])
  useNumeros()
  const [config, setConfig] = useState<Config>(lerConfig)
  const idioma = config.idioma
  // Sem fronteiras só vale no quiz que já o liberou: os outros começam com fronteiras, mesmo que a escolha salva seja sem.
  const quizAberto = (tela as { quizId?: string }).quizId
  const dificuldade = config.dificuldade === 'sem-fronteiras' && quizAberto && !semFronteiraLiberado(quizAberto) ? 'fronteiras' : config.dificuldade
  // Seletor da tela de mapas; guardado aqui para o "voltar" retornar ao mesmo modo.
  // Fica aqui, e não na tela, para voltar de Estatísticas ou Sobre na mesma aba.
  const [abaAjustes, setAbaAjustes] = useState<'jogo' | 'tela' | 'mapa' | 'audio' | 'dados'>('jogo')
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_INICIAIS)
  // Força nova leitura dos recordes depois de uma partida.
  const [, setVersaoRecordes] = useState(0)
  // Quiz que acabou de liberar o modo sem fronteiras, e quantas vezes o convite recomeçou a partida.
  const [convite, setConvite] = useState<string | null>(null)
  const [rodada, setRodada] = useState(0)
  useEffect(() => setConvite(null), [tela])

  const semNome = usuarios.lista.length === 0
  useEffect(() => {
    // Resposta atrasada do idioma anterior não vale.
    const vale = () => { const c = lerConfig(); return c.idioma === idioma && c.vista === config.vista }
    for (const k of semNome ? (['paises'] as const) : necessarios(tela)) {
      if (!dados[k]) CARGA[k](idioma, config.vista).then((v) => vale() && setDados((d) => ({ ...d, [k]: v }))).catch(() => setErro(true))
    }
  }, [semNome, tela, dados, idioma, config.vista])
  const [nomesEstados, setNomesEstados] = useState<NomesEstados>()
  const comPainel = useLargo() && COM_PAINEL.has(tela.tipo) && !('direto' in tela && tela.direto) && !('pais' in tela && tela.pais)
  const pedeNomes = !nomesEstados && (tela.tipo === 'pesquisa' || tela.tipo === 'estatisticas' || tela.tipo === 'favoritos' || (comPainel && [...lerRecentes(), ...lerFavoritos()].some((id) => id.startsWith('dom:am'))))
  useEffect(() => { if (pedeNomes) trazerNomesEstados().then(setNomesEstados, () => setErro(true)) }, [pedeNomes])

  // Com o app parado, já prepara os países e traz as telas pesadas, para abrirem sem espera. Uma etapa por folga, para não travar o toque.
  useEffect(() => {
    if (!window.requestIdleCallback) return
    let id = 0
    const etapas = [
      ...letrasDoIdioma(),
      ...prepararLetras,
      () => import('world-atlas/countries-50m.json'),
      () => CARGA.paises(idioma, config.vista).then((v) => id && setDados((d) => (d.paises ? d : { ...d, paises: v }))),
      Perguntas.trazer,
      () => trazerNomesEstados().then(setNomesEstados),
      Diario.trazer,
      // A primeira data por extenso carrega os nomes do idioma: era metade da espera ao abrir o Desafio diário.
      async () => new Date().toLocaleDateString(idioma, { weekday: 'short' }),
      Ajuda.trazer,
      Estudo.trazer,
      DominioAmerica.trazer,
      Estatisticas.trazer,
      Sobre.trazer,
      Codigos.trazer,
    ]
    const proxima = () => {
      const etapa = etapas.shift()
      if (etapa) id = window.requestIdleCallback(() => void etapa().catch(() => {}).then(() => id && proxima()), { timeout: 4000 })
    }
    proxima()
    return () => {
      window.cancelIdleCallback(id)
      id = 0
    }
  }, [idioma, config.vista])

  // O "Mais quizzes" é um terço da memória do jogo: só vem quando a pessoa chega perto dele.
  const pertoDosExtras = tela.tipo === 'treino' || tela.tipo === 'pesquisa'
  useEffect(() => {
    if (!pertoDosExtras || !window.requestIdleCallback) return
    const id = window.requestIdleCallback(() => void Promise.all([Extras.trazer(), BandeirasEstados.trazer()]).catch(() => {}))
    return () => window.cancelIdleCallback(id)
  }, [pertoDosExtras])

  useEffect(() => { if (dados.paises) return adiantarPaises(dados.paises) }, [dados.paises])

  // Na escolha do modo, o mapa do quiz já vai sendo calculado.
  const quizEscolhido = tela.tipo === 'modo' ? tela.quizId : undefined
  useEffect(() => {
    if (quizEscolhido && dados.paises && (dados.estadosLonLat || !infoQuiz(quizEscolhido).estados)) return adiantarMapa(mapaDoQuiz(quizEscolhido, dados))
  }, [quizEscolhido, dados])

  // Em Buscar, dali o quiz abre direto, sem a escolha do modo: prepara os mais prováveis, o mundo e os continentes na frente. Só 6 ficam guardados.
  const adiantarBusca = useCallback((ids: string[]) => {
    const doMundo = dados.paises && filtros.modo === 'mapa' ? ids.filter((id) => QUIZZES_MUNDO.some((q) => q.id === id)) : []
    const inteiro = (id: string) => Number(id === 'mundo' || id.startsWith('cont:'))
    return adiantarMapas(doMundo.sort((a, b) => inteiro(b) - inteiro(a)).slice(0, 6).map((id) => () => mapaDoQuiz(id, dados)))
  }, [dados, filtros.modo])

  // Recarregar é o que refaz um import que falhou (o navegador guarda a falha).
  if (erro)
    return (
      <div className="app">
        <p>{TEXTOS.erroDados}</p>
        <button type="button" onClick={() => location.reload()}>{TEXTOS.tentarDeNovo}</button>
      </div>
    )
  const mudarConfig = (c: Config) => {
    const trazendo = carregarIdioma(c.idioma)
    if (trazendo) return void trazendo.then(() => mudarConfig(c), () => setErro(true))
    // Nomes de países vêm do dado no idioma: ao trocar, recarrega.
    if (c.idioma !== config.idioma || c.vista !== config.vista) setDados({})
    setConfig(c)
    salvarConfig(c)
    aplicarConfig(c)
  }

  // Primeira abertura: sem nome salvo, o app se apresenta e pede o nome antes de qualquer tela.
  // O idioma do aparelho é guardado no fim: com o nome salvo, a próxima abertura já não o adivinha.
  if (semNome) return <div className="app"><BoasVindas idioma={idioma} onIdioma={(i) => mudarConfig({ ...config, idioma: i })} paises={dados.paises} onFeito={() => { salvarConfig(config); atualizarUsuarios() }} /></div>
  if (necessarios(tela).some((k) => !dados[k])) return <p className="app">{TEXTOS.carregando}</p>
  const nomeTema: Record<Tema, string> = { automatico: TEXTOS.temaAutomatico, claro: TEXTOS.temaClaro, escuro: TEXTOS.temaEscuro }

  const abrir = (quizId: string, pai: Tela) => setTela({ tipo: 'modo', quizId, pai })
  // Com motivo, o botão fica bloqueado: toque mostra o aviso em vez de abrir.
  const nivelAtual = tela.tipo === 'inicio' ? degrauDe(pontosDeNivel(lerEstatisticas())) : -1
  const revisoes = tela.tipo === 'inicio' ? vencidos(lerRegistros(), Date.now()).length : 0
  const botao = (rotulo: string, aoClicar: () => void, icone?: ReactNode, descricao?: string, motivo?: string, aoBloquear?: () => void, classe?: string, marca?: ReactNode) => (
    <button
      key={rotulo}
      type="button"
      className={motivo ? (avisos.piscando === rotulo ? 'bloqueado piscar' : 'bloqueado') : classe}
      onClick={motivo ? (aoBloquear ?? (() => avisos.tocar(rotulo, motivo))) : aoClicar}
    >
      {motivo && <><IconeInicio nome="cadeado" /> </>}
      {icone && <span className="icone-tile" aria-hidden="true">{icone}</span>}
      {descricao ? <span className="botao-texto"><b>{rotulo}</b><small>{descricao}</small></span> : rotulo}
      {marca}
    </button>
  )

  // Lista única de "Começar" e de Mapas: eram duas telas quase iguais, uma dentro da outra.
  const marcaDe = tela.tipo === 'mapas' || tela.tipo === 'continente' || tela.tipo === 'favoritos' ? marcas() : () => null
  const botaoQuiz = (rotulo: string, aoClicar: () => void, id: string, ids = [id], marca?: ReactNode) => botao(rotulo, aoClicar, iconeQuiz(id), undefined, undefined, undefined, undefined, marca ?? marcaDe(ids))
  const idsDoContinente = (c: (typeof CONTINENTES)[number]) => [c.quiz.id, ...(c.subregioes.length > 1 ? c.subregioes.map((s) => s.id) : []), ...(c.nome === 'Américas' ? QUIZZES_AMERICAS.map((s) => s.id) : []), ...GRUPOS_CONHECIDOS.filter((g) => g.continente === c.nome).map((g) => g.id)]
  // Três estrelas por continente (ver estrelasDoContinente).
  const botaoContinente = (c: (typeof CONTINENTES)[number], pai: Tela) => {
    const paises = PAISES.filter((p) => c.quiz.itens.includes(p.alpha2))
    return botaoQuiz(nomeRegiao(c.nome), () => setTela({ tipo: 'continente', nome: c.nome, pai }), c.quiz.id, idsDoContinente(c), <Estrelas ganhas={estrelasDoContinente(c.nome, idsDoContinente(c), paises)} />)
  }
  const listaContinentes = (pai: Tela) => (
    <div className="lista-botoes">
      {botaoQuiz(TEXTOS.mundoInteiro, () => setTela({ tipo: 'continente', nome: 'Mundo', pai }), 'mundo')}
      {CONTINENTES.map((c) => botaoContinente(c, pai))}
      {botaoQuiz(TEXTOS.maioresCidades, () => setTela({ tipo: 'maiores', pai }), 'cidades:mundo')}
      {botaoQuiz(TEXTOS.ilhasDoMundo, () => setTela({ tipo: 'ilhas', pai }), 'ilhas', CATALOGO.mapas.filter((id) => id.startsWith('ilhas:')))}
      {botaoQuiz(TEXTOS.extras.titulo, () => (config.modoComplexo ? setTela({ tipo: 'extras', pai }) : pedirComplexo(TEXTOS.extras.titulo, () => setTela({ tipo: 'extras', pai }))), 'extra:mais')}
      <LegendaMarcas />
    </div>
  )
  // Só no modo complexo: o toque explica e deixa ligar ali mesmo.
  const pedirComplexo = (id: string, depois: () => void) =>
    avisos.tocar(id, TEXTOS.bloqueadoComplexo, { rotulo: TEXTOS.ativarComplexo, fazer: () => { mudarConfig({ ...config, modoComplexo: true }); depois() } })


  // Quizzes que os filtros da pesquisa permitem, cada um com o que abrir.
  const resultadosBusca = () => {
    const eu: Tela = { tipo: 'pesquisa' }
    const { modo, lugar, resposta } = filtros
    // Apelidos e nome em inglês também acham ("EUA", "Germany"), como valem no modo digitar.
    const apelidos = new Map<string, [string, string][]>()
    // Sem texto, a lista vem inteira e só o nome do quiz aparece: traduzir todos os países atrasava a abertura da Busca.
    const comTexto = filtros.texto !== ''
    for (const [apelido, id] of comTexto ? Object.entries(aliasesDe(idioma)) : []) {
      const doPais = apelidos.get(id) ?? []
      doPais.push([apelido, doPais[0]?.[1] ?? nomeDoPais(id, PAISES.find((p) => p.alpha2 === id)?.nome ?? apelido, idioma)])
      apelidos.set(id, doPais)
    }
    const apelidosDe = (ids: string[]) => ids.flatMap((id) => apelidos.get(id) ?? [])
    const quizzesMundo = (comCapitais = false) =>
      QUIZZES_MUNDO.map((q) => {
        const paises = comTexto ? PAISES.filter((p) => q.itens.includes(p.alpha2)) : []
        return {
          id: q.id,
          nome: infoQuiz(q.id).titulo,
          quiz: modo === 'mapa' ? q.id : undefined,
          paises: paises.flatMap((p) => [nomeDoPais(p.alpha2, p.nome, idioma), ...(comCapitais ? nomesCapitais(p, idioma) : [])]),
          apelidos: [...apelidosDe(q.itens), ...(comCapitais ? paises.flatMap((p) => Object.entries(outrosNomesCapitais(p, idioma))) : [])],
          abrir: () =>
            setTela(modo === 'mapa' ? { tipo: 'jogo', quizId: q.id, modo: resposta, pai: eu } : { tipo: 'perguntaDireta', modo, alvos: q.itens, resposta }),
        }
      })
    // Só quando a lista pede estados ou cidades: ler o nome de todos parava a tela ao abrir a Busca e a cada letra.
    let estados: Record<string, [string, string][]> | undefined
    const quizzesDe = (lugar: 'estado' | 'cidade') => [...Object.keys(NOMES_AMERICA), 'US']
      .filter((a) => lugar === 'cidade' || temQuizEstados(a))
      .map((a) => ({ a, nome: nomeDoPais(a, a === 'US' ? 'Estados Unidos' : (NOMES_AMERICA as Record<string, string>)[a], idioma) }))
      .sort((x, y) => x.nome.localeCompare(y.nome, idioma))
      .map(({ a, nome }) => ({
        id: a,
        nome,
        quiz: lugar === 'estado' ? `dom:estados:${a}` : undefined,
        paises: lugar === 'cidade' ? (CIDADES_GRANDES as Record<string, string[]>)[a] : undefined,
        apelidos: comTexto ? [...((estados ??= nomesEstados?.estadosPorPais(idioma) ?? {})[a] ?? []), ...apelidosDe([a])] : [],
        abrir: () => {
          setTela({ tipo: 'dominioAmerica', regiao: regiaoDe(a), modo: lugar === 'cidade' ? 'cidades' : 'estados', pai: eu, inicial: lugar === 'cidade' ? { t: 'cidades', pais: a } : { t: 'quizEstados', pais: a, modo: resposta } })
        },
      }))
    if (lugar !== 'pais') return quizzesDe(lugar)
    // Nenhum quiz de países com esse texto ("Califórnia"): oferece os quizzes de estados.
    const doMundo = quizzesMundo()
    // Estes não usam os filtros: só entram com texto digitado e nos filtros iniciais.
    const extras = modo === 'mapa' && filtros.texto.trim()
      ? [
          { id: 'bandeiras', nome: TEXTOS.treinoBandeiras, abrir: () => setTela({ tipo: 'bandeiras' }) },
          { id: 'capitais', nome: TEXTOS.treinoCapitais, abrir: () => setTela({ tipo: 'capitais' }) },
          { id: 'maiores', nome: TEXTOS.maioresCidades, abrir: () => setTela({ tipo: 'maiores', pai: eu }) },
          { id: 'ilhas', nome: TEXTOS.ilhasDoMundo, abrir: () => setTela({ tipo: 'ilhas', pai: eu }) },
          // Capitais e bandeiras dos estados, país por país.
          ...[...CATALOGO.capitais.filter((id) => id.startsWith('dom:')), ...CATALOGO.bandeiras.filter((id) => id.startsWith('bandeiras:'))].map((id) => {
            const a = id.slice(id.lastIndexOf(':') + 1)
            const pais = nomeDoPais(a, PAISES.find((p) => p.alpha2 === a)?.nome ?? a, idioma)
            return { id, quiz: id, nome: `${pais} · ${id.startsWith('dom:') ? TEXTOS.treinoCapitais : TEXTOS.treinoBandeiras} · ${TEXTOS.modoEstados}`, abrir: () => abrirQuiz(id, eu) }
          }),
          ...(Object.entries(TEXTOS.extras.tipos) as [TipoExtra, string][]).map(([t, nome]) => ({ id: `extra:${t}`, quiz: `extra:${t}`, nome, complexo: !config.modoComplexo, abrir: () => setTela({ tipo: 'extras', direto: t }) })),
        ]
      : []
    if (buscar(doMundo, filtros.texto).length > 0) return [...doMundo, ...extras]
    const deEstados = modo === 'mapa' ? quizzesDe('estado').map((q) => ({ ...q, nome: `${q.nome} · ${TEXTOS.quizEstados(divisao(q.id, idioma))}` })) : []
    // E os quizzes dos países com essa capital: "Sucre" é estado na Colômbia e capital da Bolívia.
    // Cidade grande ("Campinas"): o quiz das cidades do país. O estado já foi oferecido acima.
    const deCidades = modo === 'mapa' ? quizzesDe('cidade').map((q) => ({ ...q, id: `cidades:${q.id}`, nome: `${q.nome} · ${TEXTOS.quizCidades}`, apelidos: [] })) : []
    return [...quizzesMundo(true), ...deEstados, ...deCidades, ...extras]
  }

  // Favorito de outra versão, com um quiz que esta não tem, fica fora da lista.
  const favoritos = tela.tipo === 'favoritos' ? lerFavoritos().filter(existeQuiz) : []
  const abrirDominio = (pais: string, modo: Alcance, pai?: Tela) =>
    setTela({ tipo: 'dominioAmerica', regiao: regiaoDe(pais), modo, pai, inicial: modo === 'cidades' ? { t: 'cidades', pais } : { t: 'pais', pais } })
  // Abre a tela de começo de um quiz pelo id das estatísticas; o voltar vem para a tela de onde saiu.
  const abrirQuiz = (id: string, pai: Tela) => {
    const [familia, qual, lugar] = id.split(':')
    if (id === 'cidades:mundo') return setTela({ tipo: 'maiores', pai })
    if (familia === 'ilhas') return setTela({ tipo: 'ilhas', direto: id, pai })
    if (familia === 'extra') return setTela({ tipo: 'extras', direto: qual as TipoExtra, pai })
    if (familia === 'perg') return setTela({ tipo: qual as 'bandeiras' | 'capitais', grupo: Number(lugar), pai })
    // O pacote de bandeiras do país vem antes de abrir, como na lista.
    if (familia === 'bandeiras') return void trazerExtras().then((m) => m.trazerBandeiras(qual)).then(() => setTela({ tipo: 'bandeirasEstados', pais: qual, pai }), () => setErro(true))
    if (familia !== 'dom') return setTela({ tipo: 'modo', quizId: id, pai })
    const cidades = qual === 'am' || qual === 'eua'
    const pais = qual === 'eua' ? 'US' : cidades ? paisDaCidade(lugar)! : lugar
    setTela({ tipo: 'dominioAmerica', regiao: regiaoDe(pais), modo: cidades ? 'cidades' : 'estados', pai, inicial: cidades ? { t: 'niveis', pais, id: lugar } : { t: 'pais', pais } })
  }

  return (
    <Ajustes value={{ config, mudar: mudarConfig }}>
    <AbrirAjudaContext.Provider value={() => setTela({ tipo: 'ajuda', pai: tela })}>
    <main className="app">
      {config.mostrarFps && <MedidorFps />}
      <SubiuNivel />
      <Suspense fallback={<p>{TEXTOS.carregando}</p>}>
      {tela.tipo === 'inicio' && (
        <>
          <GloboDecorativo />
          <header className="hero hero-inicio">
            <h1>{TEXTOS.titulo}</h1>
            <nav className="menu-topo">
              <button type="button" onClick={() => setTela({ tipo: 'ajuda' })}>
                <b aria-hidden="true">?</b>
                {TEXTOS.ajuda.botao}
              </button>
              <button type="button" onClick={() => setTela({ tipo: 'pesquisa' })}>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <circle cx="10.5" cy="10.5" r="6.5" />
                  <path d="M15.5 15.5 21 21" />
                </svg>
                {TEXTOS.rotuloBusca}
              </button>
              <button type="button" className="menu-config" onClick={() => setTela({ tipo: 'configuracoes' })}>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M2 5h20M2 12h20M2 19h20" />
                </svg>
                {TEXTOS.rotuloAjustes}
              </button>
            </nav>
          </header>
          <div className="lista-botoes">
            {botao(TEXTOS.modoTreino, () => setTela({ tipo: 'treino' }), <IconeInicio nome="treino" />, TEXTOS.descTreino, undefined, undefined, 'botao-comecar')}
            {botao(TEXTOS.desafioDiario, () => setTela({ tipo: 'diario' }), <IconeInicio nome="diario" />, TEXTOS.descDiario)}
            {/* O estudo fica dentro de cada quiz; aqui, só a revisão, e quando há o que revisar. */}
            {revisoes > 0 && botao(TEXTOS.revisaoDoDia, () => setTela({ tipo: 'estudo', inicial: { t: 'revisao' } }), <IconeInicio nome="revisao" />, TEXTOS.itensVencidos(revisoes))}
            {botao(TEXTOS.favoritos, () => setTela({ tipo: 'favoritos' }), <IconeInicio nome="coracao" />)}
            <div className="selos">
              {nivelAtual >= 0 && (
                <button type="button" className="selo-nivel" onClick={() => setTela({ tipo: 'estatisticas', doInicio: true })}>
                  <Medalha degrau={nivelAtual} />
                  {nomeDoNivel(nivelAtual)}
                </button>
              )}
              {sequenciaAtual(diasFeitos()) > 0 && <p className="sequencia"><IconeInicio nome="fogo" />{TEXTOS.sequencia(sequenciaAtual(diasFeitos()))}</p>}
            </div>
          </div>
        </>
      )}

      {tela.tipo === 'favoritos' && (
        <>
          <CabecalhoTela titulo={TEXTOS.favoritos} icone={<IconeInicio nome="coracao" />} onVoltar={() => setTela({ tipo: 'inicio' })} ajuda />
          {favoritos.length === 0 && <p className="sem-favoritos">{TEXTOS.semFavoritos}</p>}
          <div className="lista-botoes">
            {favoritos.length === 0 && botao(TEXTOS.modoTreino, () => setTela({ tipo: 'treino' }), <IconeInicio nome="treino" />, TEXTOS.descTreino, undefined, undefined, 'botao-comecar')}
            {favoritos.map((id) => <Fragment key={id}>{botaoQuiz(tituloEstatistica(id, idioma, nomesEstados), () => abrirQuiz(id, { tipo: 'favoritos' }), id)}</Fragment>)}
          </div>
        </>
      )}

      {(tela.tipo === 'treino' || tela.tipo === 'mapas') && (
        <>
          <CabecalhoTela titulo={TEXTOS.modoTreino} onVoltar={() => setTela({ tipo: 'inicio' })} ajuda />
          {listaContinentes(tela)}
          {avisos.aviso && <AvisoBloqueio texto={avisos.aviso} acao={avisos.acao} onFechar={avisos.fechar} />}
        </>
      )}

      {tela.tipo === 'configuracoes' && (
        <>
          <CabecalhoTela titulo={TEXTOS.configuracoes} onVoltar={() => setTela({ tipo: 'inicio' })} />
          <Abas
            ativa={abaAjustes}
            onMudar={setAbaAjustes}
            abas={[
              { id: 'jogo', nome: T.grupoJogo, icone: 'controle' },
              { id: 'tela', nome: T.grupoTela, icone: 'tela' },
              { id: 'mapa', nome: TEXTOS.treinoMapas, icone: 'mapa' },
              { id: 'audio', nome: T.grupoAudio, icone: 'som' },
              { id: 'dados', nome: T.grupoDados, icone: 'dados' },
            ]}
          />
          <div className="ajustes">
            {abaAjustes === 'jogo' && (
              <section className="ajustes-grupo">
                <Ajuste explica="dificuldade" rotulo={TEXTOS.dificuldade} valor={TEXTOS.dificuldades[dificuldade]} onClick={() => mudarConfig({ ...config, dificuldade: DIFICULDADES[(DIFICULDADES.indexOf(dificuldade) + 1) % DIFICULDADES.length] })} />
                <SeletorIdioma explica="idioma" rotulo={config.idioma === 'en' ? T.idioma : `${T.idioma} (Language)`} valor={config.idioma} onMudar={(idioma) => mudarConfig({ ...config, idioma })} />
                <Chave id="lupa" rotulo={TEXTOS.lupa} marcado={config.lupa} onChange={(v) => mudarConfig({ ...config, lupa: v })} />
                <Chave id="nomeLocal" rotulo={TEXTOS.nomeLocal} marcado={config.nomeLocal} onChange={(v) => mudarConfig({ ...config, nomeLocal: v })} />
                <Ajuste explica="porRodada" rotulo={ta('porRodada')} valor={config.porRodada ? String(config.porRodada) : ta('todas')} onClick={() => mudarConfig({ ...config, porRodada: config.porRodada === 10 ? 20 : config.porRodada === 20 ? 0 : 10 })} />
                <Chave id="esconderTempo" rotulo={ta('esconderTempo')} marcado={config.esconderTempo} onChange={(v) => mudarConfig({ ...config, esconderTempo: v })} />
                <Chave id="confirmarSaida" rotulo={ta('confirmarSaida')} marcado={config.confirmarSaida} onChange={(v) => mudarConfig({ ...config, confirmarSaida: v })} />
                <Ajuste rotulo={TEXTOS.usuarios} valor={usuarios.lista[usuarios.atual]} onClick={() => setTela({ tipo: 'usuarios' })} />
              </section>
            )}
            {abaAjustes === 'tela' && (
              <section className="ajustes-grupo">
                <Ajuste explica="tema" rotulo={TEXTOS.tema} valor={nomeTema[config.tema].charAt(0).toUpperCase() + nomeTema[config.tema].slice(1)} onClick={() => mudarConfig({ ...config, tema: PROXIMO_TEMA[config.tema] })} />
                <Ajuste explica="tamanhoTexto" rotulo={TEXTOS.tamanhoTexto} valor={config.tamanhoTexto === 'grande' ? TEXTOS.textoGrande : TEXTOS.textoNormal} onClick={() => mudarConfig({ ...config, tamanhoTexto: config.tamanhoTexto === 'grande' ? 'normal' : 'grande' })} />
                <Chave id="contraste" rotulo={TEXTOS.contraste} marcado={config.contraste} onChange={(v) => mudarConfig({ ...config, contraste: v })} />
                <Chave id="daltonismo" rotulo={TEXTOS.daltonismo} marcado={config.daltonico} onChange={(v) => mudarConfig({ ...config, daltonico: v })} />
                <Chave id="fonteDislexia" rotulo={TEXTOS.fonteDislexia} marcado={config.fonteDislexia} onChange={(v) => mudarConfig({ ...config, fonteDislexia: v })} />
                <Chave id="reduzirMovimento" rotulo={TEXTOS.reduzirMovimento} marcado={config.reduzirMovimento} onChange={(v) => mudarConfig({ ...config, reduzirMovimento: v })} />
                <Chave id="telaLigada" rotulo={ta('telaLigada')} marcado={config.telaLigada} onChange={(v) => mudarConfig({ ...config, telaLigada: v })} />
                {config.fpsLiberado && <Chave id="mostrarFps" rotulo={TEXTOS.mostrarFps} marcado={config.mostrarFps} onChange={(v) => mudarConfig({ ...config, mostrarFps: v })} />}
              </section>
            )}
            {abaAjustes === 'mapa' && (
              <section className="ajustes-grupo">
                <Chave id="mapaRealista" rotulo={TEXTOS.mapaRealista} marcado={config.realista} onChange={(v) => mudarConfig({ ...config, realista: v })} />
                <Ajuste explica="traco" rotulo={ta('traco')} valor={{ fina: ta('fina'), normal: TEXTOS.textoNormal, grossa: ta('grossa') }[config.traco]} onClick={() => mudarConfig({ ...config, traco: ({ fina: 'normal', normal: 'grossa', grossa: 'fina' } as const)[config.traco] })} />
                {/* No tema escuro o fundo do mapa já é escuro: a opção some. */}
                {!temaEscuro(config) && <Chave id="mapaEscuro" rotulo={TEXTOS.mapaEscuro} marcado={config.mapaEscuro} onChange={(v) => mudarConfig({ ...config, mapaEscuro: v })} />}
                <Ajuste explica="corMapa" rotulo={TEXTOS.corMapa} valor={TEXTOS.coresMapa[config.corMapa]} onClick={() => mudarConfig({ ...config, corMapa: CORES_MAPA[(CORES_MAPA.indexOf(config.corMapa) + 1) % CORES_MAPA.length] })} />
                <Chave id="mapaLimpo" rotulo={TEXTOS.mapaLimpo} marcado={config.mapaLimpo} onChange={(v) => mudarConfig({ ...config, mapaLimpo: v })} />
                <Chave id="tons" rotulo={TEXTOS.tonsNoMapa} marcado={config.tons} onChange={(v) => mudarConfig({ ...config, tons: v })} />
                <Chave id="mostrarRios" rotulo={TEXTOS.mostrarRios} marcado={config.mostrarRios} onChange={(v) => mudarConfig({ ...config, mostrarRios: v })} />
                <Chave id="mostrarDisputas" rotulo={TEXTOS.mostrarDisputas} marcado={config.mostrarDisputas} onChange={(v) => mudarConfig({ ...config, mostrarDisputas: v })} />
                <Ajuste explica="marcador" rotulo={TEXTOS.marcador} valor={TEXTOS.marcadores[config.marcador]} onClick={() => mudarConfig({ ...config, marcador: ({ pequeno: 'medio', medio: 'grande', grande: 'pequeno' } as const)[config.marcador] })} />
                <Ajuste explica="vista" rotulo={TEXTOS.vista} valor={TEXTOS.vistas[config.vista]} onClick={() => mudarConfig({ ...config, vista: ({ onu: 'controle', controle: 'idioma', idioma: 'onu' } as const)[config.vista] })} />
              </section>
            )}
            {abaAjustes === 'audio' && (
              <section className="ajustes-grupo">
                <Chave id="som" rotulo={TEXTOS.efeitoSonoro} marcado={config.som} onChange={(v) => mudarConfig({ ...config, som: v })} />
                <Ajuste explica="volume" rotulo={ta('volume')} valor={{ baixo: ta('baixo'), medio: TEXTOS.marcadores.medio, alto: ta('alto') }[config.volume]} onClick={() => mudarConfig({ ...config, volume: ({ baixo: 'medio', medio: 'alto', alto: 'baixo' } as const)[config.volume] })} />
                <Chave id="vibracao" rotulo={TEXTOS.vibracao} marcado={config.vibracao} onChange={(v) => mudarConfig({ ...config, vibracao: v })} />
              </section>
            )}
            {abaAjustes === 'dados' && (
              <AbaDados
                ir={(tipo) => setTela({ tipo })}
                salvar={baixarProgresso}
                restaurar={(arquivo) => void restaurarProgresso(arquivo)}
                voltarAoPadrao={() => window.confirm(ta('padraoPergunta')) && mudarConfig({ ...PADRAO, idioma: config.idioma, fpsLiberado: config.fpsLiberado })}
              />
            )}
          </div>
          <p className="versao">v{pacote.version}</p>
        </>
      )}

      {tela.tipo === 'zerar' && <TelaZerar onVoltar={() => setTela({ tipo: 'configuracoes' })} />}

      {tela.tipo === 'pesquisa' && (
        <Pesquisa filtros={filtros} onFiltros={setFiltros} dificuldade={dificuldade} onDificuldade={(d) => mudarConfig({ ...config, dificuldade: d })} resultados={resultadosBusca()} adiantar={adiantarBusca} onVoltar={() => setTela({ tipo: 'inicio' })} />
      )}

      {tela.tipo === 'perguntaDireta' && (
        <Perguntas
          onVoltar={() => setTela(tela.pai ?? { tipo: 'pesquisa' })}
          aoItem={(alpha2, acertou) => { if (tela.continente && acertou) marcarItemAcertado(tela.continente, tela.modo, alpha2) }}
          aoFim={(acertos, total, ms, treino) => { if (!treino && tela.continente) registrarHistorico(`cont:${tela.continente}:${tela.modo}`, 'clicar', 'fronteiras', ms, acertos / total) }}
          direto={{
            tipo: tela.modo,
            resposta: tela.resposta,
            alvos: PAISES.filter((p) => tela.alvos.includes(p.alpha2) && (tela.modo !== 'contorno' || dados.paises?.some((f) => f.id === p.alpha2))),
            // Rodada do continente: passa por todos os países dele (capitais: os que têm capital).
            n: tela.continente ? tela.alvos.length : undefined,
            formas: tela.modo === 'contorno' ? new Map([...(dados.paises ?? []), ...(dados.contornos ?? [])].map((f) => [f.id, f])) : undefined,
          }}
        />
      )}

      {(tela.tipo === 'bandeiras' || tela.tipo === 'capitais') && tela.grupo === undefined && (
        <GruposRegiao
          titulo={tela.tipo === 'bandeiras' ? TEXTOS.treinoBandeiras : TEXTOS.treinoCapitais}
          icone={tela.tipo === 'bandeiras' ? 'bandeira' : 'predio'}
          onVoltar={() => setTela({ tipo: 'treino' })}
          onEscolher={(grupo) => setTela({ tipo: tela.tipo, grupo })}
          topo={seletorEstados(tela.tipo, 'paises', setTela)}
        />
      )}
      {tela.tipo === 'bandeirasEstados' && (
        tela.pais ? (
          <TelaComPausa
            key={tela.pais}
            favorito={`bandeiras:${tela.pais}`}
            titulo={`${TEXTOS.treinoBandeiras} · ${nomeDoPais(tela.pais, PAISES.find((p) => p.alpha2 === tela.pais)?.nome ?? '', idioma)}`}
            icone={<IconeInicio nome="bandeira" />}
            onVoltar={() => setTela(tela.pai ?? { tipo: 'bandeirasEstados' })}
          >
            <BandeirasEstados pais={tela.pais} onEscolher={(pais) => setTela({ tipo: 'bandeirasEstados', pais })} />
          </TelaComPausa>
        ) : (
          <>
            <CabecalhoTela titulo={TEXTOS.treinoBandeiras} icone={<IconeInicio nome="bandeira" />} onVoltar={() => setTela(tela.pai ?? { tipo: 'treino' })} ajuda />
            {seletorEstados('bandeiras', 'estados', setTela)}
            <BandeirasEstados onEscolher={(pais) => setTela({ tipo: 'bandeirasEstados', pais })} />
          </>
        )
      )}
      {tela.tipo === 'capitaisEstados' && (
        <>
          <CabecalhoTela titulo={TEXTOS.treinoCapitais} icone={<IconeInicio nome="predio" />} onVoltar={() => setTela({ tipo: 'treino' })} ajuda />
          {seletorEstados('capitais', 'estados', setTela)}
          <PaisesDominio alcance="capitais" onEscolher={(pais) => abrirDominio(pais, 'capitais', tela)} />
        </>
      )}
      {(tela.tipo === 'bandeiras' || tela.tipo === 'capitais') && tela.grupo !== undefined && (
        <Perguntas
          favorito={`perg:${tela.tipo}:${tela.grupo}`}
          alvos={paisesDoGrupo(tela.grupo)}
          aoFim={(acertos, total, ms, treino) => { if (!treino) registrarRodada(`perg:${tela.tipo}:${tela.grupo}`, acertos, total, ms) }}
          tipos={tela.tipo === 'bandeiras' ? TIPOS_BANDEIRA : TIPOS_CAPITAL}
          titulo={`${tela.tipo === 'bandeiras' ? TEXTOS.treinoBandeiras : TEXTOS.treinoCapitais} · ${TEXTOS.gruposRegiao[tela.grupo - 1]}`}
          onVoltar={() => setTela(tela.pai ?? { tipo: tela.tipo })}
        />
      )}


      {tela.tipo === 'dominioAmerica' && (
        <DominioAmerica key={`${tela.inicial.pais}-${tela.modo}`} regiao={tela.regiao} alcance={tela.modo} inicial={tela.inicial} paises={dados.paises ?? []} onVoltar={() => setTela(tela.pai ?? { tipo: 'mapas' })} />
      )}

      {tela.tipo === 'maiores' && <MaioresCidades paises={dados.paises ?? []} onVoltar={() => setTela(tela.pai)} />}

      {tela.tipo === 'ilhas' && <IlhasDoMundo paises={dados.paises ?? []} direto={tela.direto} onVoltar={() => setTela(tela.pai)} />}

      {tela.tipo === 'perguntas' && <Perguntas onVoltar={() => setTela({ tipo: 'inicio' })} />}

      {tela.tipo === 'diario' && <Diario onVoltar={() => setTela({ tipo: 'inicio' })} />}

      {tela.tipo === 'estatisticas' && <Estatisticas tituloDe={(id) => tituloEstatistica(id, idioma, nomesEstados)} onVoltar={() => setTela({ tipo: tela.doInicio ? 'inicio' : 'configuracoes' })} onJogar={() => setTela({ tipo: 'mapas' })} />}

      {tela.tipo === 'usuarios' && <TelaUsuarios usuarios={usuarios} onMudar={atualizarUsuarios} onVoltar={() => setTela({ tipo: 'configuracoes' })} />}
      {tela.tipo === 'ajuda' && <Ajuda onVoltar={() => setTela(tela.pai ?? { tipo: 'inicio' })} />}
      {tela.tipo === 'conta' && <Conta onVoltar={() => setTela({ tipo: 'configuracoes' })} />}
      {tela.tipo === 'sobre' && <Sobre onVoltar={() => setTela({ tipo: 'configuracoes' })} />}

      {tela.tipo === 'codigos' && <Codigos onVoltar={() => setTela({ tipo: 'configuracoes' })} onFps={() => mudarConfig({ ...config, fpsLiberado: true })} />}

      {tela.tipo === 'extras' && <Extras key={`${tela.direto ?? 'lista'}:${tela.continente}`} paises={dados.paises ?? []} direto={tela.direto} continente={tela.continente} onVoltar={() => setTela(tela.pai ?? { tipo: tela.direto ? 'pesquisa' : 'treino' })} />}

      {tela.tipo === 'estudo' && <Estudo paises={dados.paises ?? []} inicial={tela.inicial} onVoltar={() => setTela(tela.pai ?? { tipo: 'inicio' })} />}

      {tela.tipo === 'contPaises' && (() => {
        const c = CONTINENTES.find((x) => x.nome === tela.continente)!
        const capital = tela.modo.includes('capital')
        const paises = PAISES.filter((p) => c.quiz.itens.includes(p.alpha2) && (!capital || p.capitais.length > 0))
        return (
          <PaisesPerguntas
            nome={c.nome}
            modo={tela.modo}
            paises={paises}
            usuarios={lerUsuarios()}
            onJogar={() => setTela({ tipo: 'perguntaDireta', modo: tela.modo, alvos: c.quiz.itens, resposta: 'clicar', continente: c.nome, pai: tela.pai })}
            onVoltar={() => setTela(tela.pai ?? { tipo: 'inicio' })}
          />
        )
      })()}

      {tela.tipo === 'continente' && (() => {
        const eu: Tela = tela
        const mundo = tela.nome === 'Mundo'
        const c = CONTINENTES.find((x) => x.nome === tela.nome)
        return (
          <Continente
            key={tela.nome}
            nome={tela.nome}
            aba={tela.aba ?? 'paises'}
            onAba={(aba) => setTela({ ...tela, aba })}
            icone={iconeQuiz(mundo ? 'mundo' : c!.quiz.id)}
            tituloDe={(id) => infoQuiz(id).titulo}
            onQuiz={(id) => abrir(id, eu)}
            onPerguntas={(modo) => setTela({ tipo: 'contPaises', modo, continente: tela.nome, pai: eu })}
            onNatureza={(t) => setTela({ tipo: 'extras', direto: t, continente: tela.nome, pai: eu })}
            onPais={(pais, alcance) => abrirDominio(pais, alcance, eu)}
            onLiberar={(pais) => setTela({ tipo: 'dominioAmerica', regiao: regiaoDe(pais), modo: 'estados', pai: eu, inicial: { t: 'quizEstados', pais, modo: 'clicar' } })}
            onVoltar={() => setTela(tela.pai)}
            onContinente={(nome) => setTela({ tipo: 'continente', nome, pai: eu })}
            porEstado={{
              bandeiras: <BandeirasEstados continente={mundo ? undefined : tela.nome} onEscolher={(pais) => setTela({ tipo: 'bandeirasEstados', pais, pai: eu })} />,
              capitais: <PaisesDominio alcance="capitais" continente={mundo ? undefined : tela.nome} onEscolher={(pais) => abrirDominio(pais, 'capitais', eu)} />,
            }}
            maisQuizzes={mundo ? [
              { rotulo: TEXTOS.extras.titulo, aoClicar: () => (config.modoComplexo ? setTela({ tipo: 'extras', pai: eu }) : pedirComplexo(TEXTOS.extras.titulo, () => setTela({ tipo: 'extras', pai: eu }))) },
              // Com texto na busca, os quizzes de dentro de "Mais quizzes" aparecem pelo nome.
              ...(Object.entries(TEXTOS.extras.tipos) as [TipoExtra, string][]).map(([t, rotulo]) => {
                const abrir = () => setTela({ tipo: 'extras', direto: t, pai: eu })
                return { rotulo, soNaBusca: true, aoClicar: () => (config.modoComplexo ? abrir() : pedirComplexo(rotulo, abrir)) }
              }),
            ] : []}
          />
        )
      })()}

      {tela.tipo === 'modo' && (() => {
        // Recorde de tempo do quiz: é o limite da contagem regressiva.
        const recordeTempo = limiteDoRelogio(tela.quizId, dificuldade)
        const jogar = (modo: Modo | 'relogio' | 'estudar') => setTela({ tipo: 'jogo', quizId: tela.quizId, modo, pai: tela.pai })
        return (
        <>
          <CabecalhoTela favorito={tela.quizId} titulo={infoQuiz(tela.quizId).titulo} icone={iconeQuiz(tela.quizId)} onVoltar={() => setTela(tela.pai)} />
          {usuarios.lista.length > 1 && (
            <button type="button" className="jogando-como" onClick={() => { trocarUsuario((usuarios.atual + 1) % usuarios.lista.length); atualizarUsuarios() }}>
              {TEXTOS.jogandoComo}: {usuarios.lista[usuarios.atual]}
            </button>
          )}
          {/* Com fronteiras fica nas configurações; sem fronteiras aparece aqui depois do primeiro 100% no quiz. Tocar no modo já abre o jogo. */}
          {semFronteiraLiberado(tela.quizId) && <SeletorFronteira valor={dificuldade} onMudar={(d) => mudarConfig({ ...config, dificuldade: d })} />}
          <p>{TEXTOS.escolhaModo}</p>
          <div className="lista-botoes modos-linha">
            {modos().map(({ modo, rotulo }) => (
              <button key={modo} type="button" onClick={() => jogar(modo)}>
                <RotuloJogar rotulo={rotulo} />
              </button>
            ))}
            {/* Só aparece depois de concluir o quiz uma vez: o recorde de tempo vira o limite. */}
            {recordeTempo !== null && (
              <button type="button" onClick={() => jogar('relogio')}>
                <RotuloJogar rotulo={TEXTOS.contrarrelogio} />
              </button>
            )}
            <BotaoEstudar onClick={() => jogar('estudar')} />
          </div>
          {dados.paises && <ListaItens key={tela.quizId} nomes={mapaDoQuiz(tela.quizId, dados).features.map((f) => f.properties.name)} />}
          <Historico quizId={tela.quizId} usuarios={usuarios} />
        </>
        )
      })()}

      {tela.tipo === 'jogo' && (() => {
        const info = infoQuiz(tela.quizId)
        const { features, enquadramento, contexto } = mapaDoQuiz(tela.quizId, dados)
        // Só partida concluída conta como recorde; desistir no modo digitar não grava tempo.
        const total = features.length
        // Países alimentam a revisão do dia. No digitar, só os acertos (desistir marcaria o mapa inteiro como erro).
        if (tela.modo === 'estudar') {
          // Cartões do Modo estudo (países): as regiões do continente do quiz; no mundo, a lista dos continentes.
          const doContinente = tela.quizId.startsWith('grupo:') ? GRUPOS_CONHECIDOS.find((g) => g.id === tela.quizId)?.continente ?? 'Américas' : CONTINENTES.find((c) => c.quiz.id === tela.quizId || c.subregioes.some((s) => s.id === tela.quizId))?.nome
          const inicial: TelaEstudo = doContinente ? { t: 'continente', nome: doContinente === 'Américas' ? 'América' : doContinente } : { t: 'lista' }
          const eu: Tela = tela
          return (
            <div className="jogo-tela">
              <EstudarMapa
                key={`e-${tela.quizId}`}
                tituloQuiz={info.titulo}
                onSair={() => setTela({ tipo: 'modo', quizId: tela.quizId, pai: tela.pai })}
                features={features}
                enquadramento={enquadramento}
                centro={info.centro}
                faixaLat={info.faixaLat}
                contexto={contexto}
                paises={!info.estados}
                onCartoes={info.estados ? undefined : () => setTela({ tipo: 'estudo', inicial, pai: eu })}
              />
            </div>
          )
        }
        const modo = tela.modo
        const aoItem = info.estados ? undefined : (id: string, acertou: boolean) => {
          if (acertou || modo !== 'digitar') registrarResposta(`pais:${id}`, acertou)
        }
        const aoFim = (ms: number, acertos: number, completo: boolean, valeTempo = true, depois = 0) => {
          // A porcentagem vem antes do tempo, então o ranking aceita partida com revelados, com desistência no digitar ou com o tempo esgotado.
          const feito = fracao({ acertos, depois, total })
          if (completo || feito > 0) registrarHistorico(tela.quizId, modo, dificuldade, ms, feito)
          if (feito >= 1 && dificuldade === 'fronteiras') {
            if (!semFronteiraLiberado(tela.quizId)) setConvite(tela.quizId)
            liberarSemFronteira(tela.quizId)
          }
          if (modo === 'relogio') {
            // Terminar dentro do recorde também melhora o recorde de tempo.
            if (completo && valeTempo) registrarRecorde(tela.quizId, 'clicar', ms, dificuldade)
            setVersaoRecordes((v) => v + 1)
            return
          }
          if (completo && valeTempo) registrarRecorde(tela.quizId, modo, ms, dificuldade)
          registrarPartida(tela.quizId, modo, { tempoMs: ms, acertos, total, completo, valeTempo })
          setVersaoRecordes((v) => v + 1)
        }
        return (
          <div className="jogo-tela">
            {convite === tela.quizId && (
              <ConviteSemFronteiras
                onFechar={() => setConvite(null)}
                onJogar={() => { setConvite(null); mudarConfig({ ...config, dificuldade: 'sem-fronteiras' }); setRodada((r) => r + 1) }}
              />
            )}
            {modo !== 'digitar' ? (
              <ClickGame
                key={`c-${tela.quizId}-${modo}-${rodada}`}
                onSair={() => setTela({ tipo: 'modo', quizId: tela.quizId, pai: tela.pai, ultimo: modo })}
                limiteMs={modo === 'relogio' ? limiteDoRelogio(tela.quizId, dificuldade) ?? undefined : undefined}
                aoItem={aoItem}
                features={features}
                enquadramento={enquadramento}
                centro={info.centro}
                faixaLat={info.faixaLat}
                contexto={contexto}
                dificuldade={dificuldade}
                onFim={aoFim}
                tituloQuiz={info.titulo}
              />
            ) : (
              <TypeGame
                key={`d-${tela.quizId}-${rodada}`}
                onSair={() => setTela({ tipo: 'modo', quizId: tela.quizId, pai: tela.pai, ultimo: modo })}
                aoItem={aoItem}
                aliases={info.estados ? APELIDOS_EUA : aliasesDe(idioma)}
                features={features}
                enquadramento={enquadramento}
                centro={info.centro}
                faixaLat={info.faixaLat}
                contexto={contexto}
                dificuldade={dificuldade}
                onFim={aoFim}
                tituloQuiz={info.titulo}
              />
            )}
          </div>
        )
      })()}
      </Suspense>
      {comPainel && (
        <Suspense fallback={null}>
          <PainelLado
            existe={existeQuiz}
            semFavoritos={tela.tipo === 'favoritos'}
            titulo={(id) => tituloEstatistica(id, idioma, nomesEstados)}
            icone={iconeQuiz}
            onQuiz={(id) => abrirQuiz(id, { tipo: 'inicio' })}
            onNivel={() => setTela({ tipo: 'estatisticas', doInicio: true })}
            onDiario={() => setTela({ tipo: 'diario' })}
          />
        </Suspense>
      )}
    </main>
    </AbrirAjudaContext.Provider>
    </Ajustes>
  )
}

// Linha de ajuste: rótulo à esquerda, valor ou controle à direita, sempre da mesma altura.
function Ajuste({ explica, rotulo, valor, onClick, children }: { explica?: IdAjuste; rotulo: string; valor?: string; onClick?: () => void; children?: ReactNode }) {
  const conteudo = (
    <>
      <span className="ajuste-rotulo">{rotulo}</span>
      <span className="ajuste-valor">
        {valor}
        {(onClick || (children && !valor)) && <span aria-hidden="true"> ›</span>}
        {children}
      </span>
    </>
  )
  if (explica) return (
    <Explicavel id={explica} rotulo={rotulo}>
      <button type="button" className="ajuste-valor" aria-label={`${rotulo}: ${valor}`} onClick={onClick}>{valor} <span aria-hidden="true">›</span></button>
    </Explicavel>
  )
  return onClick ? (
    <button type="button" className="ajuste" onClick={onClick}>
      {conteudo}
    </button>
  ) : (
    // Sem clique: é o campo de arquivo (Importar), que precisa ser um rótulo para abrir ao tocar.
    <label className="ajuste">{conteudo}</label>
  )
}

// Zera o progresso de um quiz, depois de confirmar: não há como desfazer.
function TelaZerar({ onVoltar }: { onVoltar: () => void }) {
  const [feito, setFeito] = useState('')
  const quizzes = [...QUIZZES_MUNDO, { id: 'estados-eua' }].filter((q) => temProgresso(q.id))
  return (
    <>
      <CabecalhoTela titulo={TEXTOS.zerarQuiz} onVoltar={onVoltar} />
      <p>{TEXTOS.zerarExplica}</p>
      {feito && <p className="dominio-aviso">{feito}</p>}
      {quizzes.length === 0 && !feito && <p className="dominio-aviso">{TEXTOS.semProgresso}</p>}
      <div className="lista-botoes">
        {quizzes.map((q) => {
          const nome = infoQuiz(q.id).titulo
          return (
            <button key={q.id} type="button" onClick={() => window.confirm(TEXTOS.zerarConfirma(nome)) && (zerarQuiz(q.id), setFeito(TEXTOS.zerado(nome)))}>
              {nome}
            </button>
          )
        })}
      </div>
    </>
  )
}
