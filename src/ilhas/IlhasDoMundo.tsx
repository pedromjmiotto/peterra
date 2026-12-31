import { useEffect, useMemo, useState } from 'react'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import { CabecalhoTela } from '../components/Cabecalho'
import { CantoDoZoom } from '../components/MiniMapa'
import { emFatias } from '../components/folga'
import { adiantarMapa } from '../components/GeoMap'
import { IconeContinente } from '../components/IconeContinente'
import { ListaItens } from '../components/ListaItens'
import { NotasDisputa } from '../components/NotasDisputa'
import { aoAlcance, fitaDaFronteira, poligonos } from '../components/mapaGeometria'
import { LegendaMarcas, marcas } from '../components/Marca'
import { AosPoucos } from '../components/AosPoucos'
import type { Ponto } from '../components/GeoMap'
import { emGraus, formas, simplificarAosPoucos, tamanhoEmGraus } from '../components/simplificar'
import { lerPerto } from '../components/vizinhosPerto'
import { BotaoBandeira, ListaPaises } from '../components/ListaPaises'
import { useDuasColunas } from '../components/useDuasColunas'
import { useVoltaAndroid } from '../components/voltaAndroid'
import { bandeiraDoEstado, trazerBandeiras } from '../data/bandeirasEstados'
import type { Item } from '../data/geo'
import MAIORES from '../data/ilhasMaiores.json'
import PARTES from '../data/ilhasPartes.json'
import { nomeEstadoAmerica } from '../data/nomesEstadosAmerica'
import { countries, nomeDoPais } from '../data/nomesPaises'
import { BANDEIRAS, PAISES, TERRITORIOS_COM_ILHAS } from '../data/paises'
import { idIlhas } from '../game/catalogo'
import { aliasesCidades } from '../game/dominio'
import { ClickGame } from '../game/ClickGame'
import { EstudarMapa } from '../game/EstudarMapa'
import { registrarPartida } from '../game/estatisticas'
import type { Modo } from '../game/recordes'
import { TypeGame } from '../game/TypeGame'
import { virgula } from '../i18n/idiomas'
import { IDIOMA, TEXTOS } from '../textos'
import { nomeDaIlha } from './nome'
import './IlhasDoMundo.css'

// Um arquivo por país, trazido só ao abrir um quiz dele (scripts/dados/build-ilhas-do-mundo.mjs).
export interface Arquivo {
  ilhas: string[]
  partes: number[][]
  // Por parte: as ilhas longe das outras, a longitude, a latitude e a escala do quadro delas.
  quadros?: Record<string, [number[], number, number, number][]>
  // Por parte: as ilhas grandes demais para o mapa abrir com elas inteiras.
  gigantes?: Record<string, number[]>
  topo: string
}
const ARQUIVOS = import.meta.glob<Arquivo>('../data/ilhas/*.json', { import: 'default' })
type Parte = { estados: string[]; n: number; de: number; total: number }
const INDICE = PARTES as Record<string, Parte[]>
const NENHUM: Item[] = []

// Províncias, ou o país inteiro (código de duas letras).
// Muitas juntas: os três primeiros nomes bastam no menu.
// Guardado: a lista da Indonésia pergunta o mesmo nome milhares de vezes, e cada um é lido de um texto.
const LUGARES = new Map<Parte, string>()
const montarLugar = (p: Parte) => p.estados.slice(0, 3).map((e) => (e.length === 2 ? nomePais(e) : nomeEstadoAmerica(e, IDIOMA))).join(virgula()) + (p.estados.length > 3 ? '…' : '')
const lugarDe = (p: Parte) => LUGARES.get(p) ?? (LUGARES.set(p, montarLugar(p)), LUGARES.get(p)!)
// A maior ilha da parte diz que pedaço do mapa é aquele.
const maiorDe = (pais: string, i: number) => {
  const [base, nomes] = (MAIORES as unknown as Record<string, [string, Record<string, string>][]>)[pais][i]
  return nomeDaIlha(pais, base, nomes)
}
const tituloDaParte = (p: Parte) => `${lugarDe(p)}${p.de > 1 ? ` · ${p.n}/${p.de}` : ''}`
export const parteDe = (id: string) => Object.entries(INDICE).flatMap(([pais, ps]) => ps.map((parte, i) => ({ pais, parte, i }))).find(({ parte }) => idIlhas(parte) === id)
const iconeDo = (a: string) => a === 'XC' || a === 'XT' ? <IconeContinente nome="América" sub="Caribe" /> : <IconeContinente nome={[...PAISES, ...TERRITORIOS_COM_ILHAS].find((p) => p.alpha2 === a)?.continente ?? 'Oceania'} />
const nomePais = (a: string) => nomeDoPais(a, [...PAISES, ...TERRITORIOS_COM_ILHAS].find((p) => p.alpha2 === a)?.nome ?? countries.getName(a, 'pt') ?? a)
const juntar = (pais: string, lugar: string) => (lugar.startsWith(nomePais(pais)) ? lugar : `${nomePais(pais)} · ${lugar}`)

const TERRITORIOS_CARIBE = ['FR', 'NL', 'CU', 'HT', 'DO', 'JM', 'PR', 'KY', 'VI', 'VG', 'AI', 'MF', 'SX', 'BL', 'KN', 'AG', 'MS', 'GP', 'DM', 'MQ', 'LC', 'BB', 'VC', 'GD', 'TT', 'AW', 'CW']
const TERRITORIOS: Record<string, string[]> = { FR: ['NC', 'PF', 'WF', 'PM', 'BL', 'MF', 'TF'], CN: ['HK', 'MO'], US: ['PR', 'VI', 'GU', 'MP', 'AS'],
  // Caribe: os países de build-ilhas-do-caribe.mjs.
  XC: TERRITORIOS_CARIBE,
  XT: TERRITORIOS_CARIBE,
}
const COM_ILHAS = Object.keys(INDICE)
// Várias províncias num lugar só, ou província sem bandeira guardada: a do país.
const bandeiraDoLugar = (pais: string, estados: string[]) => (estados.length === 1 && (BANDEIRAS[estados[0]] || bandeiraDoEstado(pais, estados[0], nomeEstadoAmerica(estados[0], 'en'), nomeEstadoAmerica(estados[0], 'pt')))) || BANDEIRAS[pais]

interface Mapa {
  features: Item[]
  pontos: Ponto[]
  contexto: Item[]
  enquadramento: 'pais'
  aliases: Record<string, string>
}
// Só no quiz Caribe países e territórios (XT): ilha menor que isso (em graus, uns 30 km) vira um ponto tocável, como no Seterra original.
const PONTO_ATE_GRAUS = 0.3
const pontosDe = (c: unknown): number[][] => (typeof (c as number[])[0] === 'number' ? [c as number[]] : (c as unknown[]).flatMap(pontosDe))
const pequenaDemais = (g: Item['geometry']) => {
  const pts = pontosDe((g as { coordinates?: unknown }).coordinates)
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  return Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) < PONTO_ATE_GRAUS
}
const pontoDe = (f: Item): Ponto => {
  const pts = pontosDe((f.geometry as { coordinates?: unknown }).coordinates)
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  return { id: f.id as string, nome: f.properties.name, lon: (Math.max(...xs) + Math.min(...xs)) / 2, lat: (Math.max(...ys) + Math.min(...ys)) / 2 }
}
// Em passos, para a tela não parar enquanto o mapa é preparado (emFatias).
export function* montar({ ilhas, partes, topo: texto, quadros, gigantes }: Arquivo, i: number, pais: string, paises: Item[], perto: Awaited<ReturnType<typeof lerPerto>>): Generator<void, Mapa> {
  const noQuadro = new Map((quadros?.[i] ?? []).flatMap(([ks, lon, lat, escala]) => ks.map((k) => [k, { lugar: [lon, lat] as [number, number], escala }] as const)))
  const cru = JSON.parse(texto) as Topology
  yield
  const topo = emGraus(cru)
  yield
  const [todas, resto] = ['i', 'resto'].map((o) => feature(topo, topo.objects[o] as GeometryCollection).features.map((f) => f.geometry as Item['geometry']))
  yield
  // Contorno leve, para o mapa inteiro na tela: um ponto por pixel, conforme o tamanho da região.
  const arcs = yield* simplificarAosPoucos(topo, 'i', tamanhoEmGraus(partes[i].filter((k) => !noQuadro.has(k)).map((k) => todas[k])) / 800)
  const [leves, restoLeve] = ['i', 'resto'].map((o) => formas(topo, o, arcs))
  yield
  const item = (k: number): Item => {
    const [base, nomes] = JSON.parse(ilhas[k]) as [string, Record<string, string>]
    return { type: 'Feature', id: `${pais}-${k}`, properties: { name: nomeDaIlha(pais, base, nomes) }, geometry: todas[k], leve: (leves[k].geometry ?? undefined) as Item['leve'], ilha: true, quadro: noQuadro.get(k), gigante: gigantes?.[i]?.includes(k) }
  }
  const itens = partes[i].map(item)
  // Ao digitar, vale também o nome da fonte, inteiro ou sem "Island".
  const aliases = aliasesCidades(itens.map((f, n) => {
    const [base] = JSON.parse(ilhas[partes[i][n]]) as [string]
    return { id: f.id, nome: f.properties.name, outros: [base, base.replace(/ (Island|Isle)$|^(Île|Isle|Pulau|Isola (di|del|della)|Ilha (de|do|da|das)|Ilha|Isla|Illa de) /, '')] }
  }))
  const pequenas = pais === 'XT' ? itens.filter((f) => !f.quadro && pequenaDemais(f.geometry)) : []
  const features = itens.filter((f) => !pequenas.includes(f))
  const pontos = pequenas.map(pontoDe)
  yield
  const minhas = new Set(partes[i])
  const dono = paises.find((f) => f.id === pais)
  // Os territórios já vêm na terra do arquivo.
  const vizinhos = paises.filter((f) => f.id !== pais && !TERRITORIOS[pais]?.includes(String(f.id))).map((f) => (perto?.[f.id] ? { ...f, geometry: perto[f.id], leve: undefined } : f))
  const fita = dono ? fitaDaFronteira([perto?.[pais] ? { ...dono, geometry: perto[pais] } : dono], vizinhos, perto ? 0.02 : 0.1) : []
  yield
  // O que está longe demais para aparecer, mesmo arrastando, nem entra no mapa.
  const regiao: Item = { ...itens[0], geometry: { type: 'MultiPolygon', coordinates: itens.filter((f) => !f.quadro).flatMap(poligonos) } }
  const volta = aoAlcance(regiao, [...fita, ...vizinhos, ...partes.flat().filter((k) => !minhas.has(k)).map(item)])
  const terra: Item = { type: 'Feature', id: pais, properties: { name: '' }, geometry: resto[0], leve: (restoLeve[0].geometry ?? undefined) as Item['leve'] }
  return { enquadramento: 'pais', aliases, features, pontos, contexto: [...volta.filter((f) => f.vao), terra, ...volta.filter((f) => !f.vao)] }
}

// País com mais de um lugar (estados, em ordem alfabética): escolhe o lugar antes das partes.
const lugaresDe = (pais: string) => [...new Set(INDICE[pais].map(lugarDe))].sort(new Intl.Collator(IDIOMA).compare)

// As partes de um lugar. Com uma só, a lista delas seria um toque à toa: abre direto o modo.
const partesDe = (pais: string, lugar: string) => INDICE[pais].flatMap((p, i) => (lugarDe(p) === lugar ? [i] : []))
const telaDoLugar = (pais: string, lugar: string): Tela => {
  const partes = partesDe(pais, lugar)
  return partes.length > 1 ? { t: 'partes', pais, lugar } : { t: 'modo', pais, i: partes[0] }
}
const antesDoLugar = (pais: string): Tela => (lugaresDe(pais).length > 1 ? { t: 'lugares', pais } : { t: 'paises' })

type Tela = { t: 'paises' } | { t: 'lugares'; pais: string } | { t: 'partes'; pais: string; lugar: string } | { t: 'modo'; pais: string; i: number } | { t: 'jogo'; pais: string; i: number; modo: Modo | 'estudar' }

// Clicar ilha por ilha, em partes de até 25. `direto`: aberto por um favorito.
export function IlhasDoMundo({ paises, direto, onVoltar }: { paises: Item[]; direto?: string; onVoltar: () => void }) {
  const inicial = direto ? parteDe(direto) : undefined
  const [tela, setTela] = useState<Tela>(inicial ? { t: 'modo', pais: inicial.pais, i: inicial.i } : { t: 'paises' })
  const [mapa, setMapa] = useState<{ chave: string; mapa: Mapa }>()
  const [erro, setErro] = useState(false)
  useVoltaAndroid(tela, setTela)
  const nomesLugares = useMemo(() => (tela.t === 'lugares' ? lugaresDe(tela.pais) : []), [tela])
  const { grade, umaColuna, escala } = useDuasColunas(nomesLugares)
  const marcaDe = useMemo(() => marcas(), [tela.t]) // eslint-disable-line react-hooks/exhaustive-deps -- relê ao voltar de um quiz
  const abrirPais = (pais: string) => {
    const lugares = lugaresDe(pais)
    if (lugares.length < 2) return setTela(telaDoLugar(pais, lugares[0]))
    // As bandeiras das províncias vêm antes da lista, para não aparecerem depois dela. Sem elas, a lista abre assim mesmo.
    const abrir = () => setTela({ t: 'lugares', pais })
    trazerBandeiras(pais).then(abrir, abrir)
  }
  const chave = !('i' in tela) ? '' : `${tela.pais}:${tela.i}`
  useEffect(() => {
    if (!chave || !paises.length || mapa?.chave === chave) return
    let vivo = true
    const [pais, parte] = chave.split(':')
    Promise.all([ARQUIVOS[`../data/ilhas/${pais}.json`](), lerPerto(`ilhas${pais}`)]).then(([a, perto]) => emFatias(montar(a, Number(parte), pais, paises, perto))).then((m) => vivo && setMapa({ chave, mapa: m }), () => vivo && setErro(true))
    return () => { vivo = false }
  }, [chave, paises, mapa])

  // O mapa fica pronto enquanto a pessoa escolhe o modo. Quem toca antes não toca de novo: o jogo abre assim que ele chega.
  useEffect(() => (mapa ? adiantarMapa(mapa.mapa) : undefined), [mapa])

  if (tela.t === 'paises')
    return (
      <section className="dominio">
        <CabecalhoTela titulo={TEXTOS.ilhasDoMundo} icone={<IconeContinente nome="Oceania" />} onVoltar={onVoltar} ajuda />
        <ListaPaises paises={COM_ILHAS} detalhe={(a) => marcaDe(INDICE[a].map(idIlhas))} onEscolher={abrirPais} />
        <LegendaMarcas />
      </section>
    )
  if (tela.t === 'lugares') {
    const { pais } = tela
    const porLugar = nomesLugares.map((lugar) => ({ lugar, partes: INDICE[pais].filter((p) => lugarDe(p) === lugar) }))
    return (
      <section className="dominio">
        <CabecalhoTela titulo={`${TEXTOS.ilhasDoMundo} · ${nomePais(pais)}`} icone={iconeDo(pais)} onVoltar={() => setTela({ t: 'paises' })} ajuda />
        <div ref={grade} className={`grade-opcoes grade-paises ilhas-lugares${umaColuna ? ' uma-coluna' : ''}`}>
          <AosPoucos porVez={6}>
            {porLugar.map(({ lugar, partes }) => (
              <BotaoBandeira key={lugar} nome={lugar} escala={escala(lugar)} bandeira={bandeiraDoLugar(pais, partes[0].estados)} detalhe={marcaDe(partes.map(idIlhas))} onClick={() => setTela(telaDoLugar(pais, lugar))} />
            ))}
          </AosPoucos>
        </div>
      </section>
    )
  }
  if (tela.t === 'partes') {
    const { pais, lugar } = tela
    return (
      <section className="dominio">
        <CabecalhoTela titulo={`${TEXTOS.ilhasDoMundo} · ${lugar}`} icone={iconeDo(pais)} onVoltar={() => setTela(antesDoLugar(pais))} ajuda />
        <div className="lista-botoes lista-quizzes ilhas-partes">
          {INDICE[pais].map((p, i) => lugarDe(p) === lugar && (
            <button key={idIlhas(p)} type="button" onClick={() => setTela({ t: 'modo', pais, i })}>
              <span>{`${p.n}. ${maiorDe(pais, i)}`}</span>
              {marcaDe([idIlhas(p)])}
            </button>
          ))}
        </div>
      </section>
    )
  }

  const { pais, i } = tela
  const parte = INDICE[pais][i]
  const id = idIlhas(parte)
  const titulo = juntar(pais, tituloDaParte(parte))
  const pronto = mapa?.chave === chave ? mapa.mapa : undefined
  if (tela.t === 'modo' || !pronto)
    return (
      <section className="dominio">
        <CabecalhoTela favorito={id} titulo={titulo} icone={iconeDo(pais)} onVoltar={direto ? onVoltar : () => setTela(partesDe(pais, lugarDe(parte)).length > 1 ? { t: 'partes', pais, lugar: lugarDe(parte) } : antesDoLugar(pais))} />
        {erro ? <p role="alert">{TEXTOS.erroDados}</p> : <ListaItens nomes={[...(pronto?.features ?? NENHUM).map((f) => f.properties.name), ...(pronto?.pontos ?? []).map((p) => p.nome)]} />}
        <NotasDisputa paises={[pais]} />
        <p>{TEXTOS.escolhaModo}</p>
        <div className="lista-botoes ilhas-modo">
          <button type="button" disabled={erro} aria-busy={tela.t === 'jogo' && tela.modo === 'clicar'} onClick={() => setTela({ t: 'jogo', pais, i, modo: 'clicar' })}>
            {TEXTOS.modoClicar}
          </button>
          <button type="button" disabled={erro} aria-busy={tela.t === 'jogo' && tela.modo === 'digitar'} onClick={() => setTela({ t: 'jogo', pais, i, modo: 'digitar' })}>
            {TEXTOS.modoDigitar}
          </button>
          <button type="button" disabled={erro} aria-busy={tela.t === 'jogo' && tela.modo === 'estudar'} onClick={() => setTela({ t: 'jogo', pais, i, modo: 'estudar' })}>
            {TEXTOS.estudar}
          </button>
        </div>
      </section>
    )

  const { modo } = tela
  const { aliases, ...doMapa } = pronto
  if (modo === 'estudar') return <div className="jogo-tela ajustada"><EstudarMapa onSair={() => setTela({ t: 'modo', pais, i })} {...doMapa} /><CantoDoZoom quiz={id} /></div>
  const aoFim = (tempoMs: number, acertos: number, completo: boolean, valeTempo = true) => registrarPartida(id, modo, { tempoMs, acertos, total: parte.total, completo, valeTempo })
  const jogo = { onSair: () => setTela({ t: 'modo', pais, i }), tituloQuiz: titulo, pais: { alpha2: pais, nome: nomePais(pais) }, ...doMapa, onFim: aoFim }
  return <div className="jogo-tela ajustada">{modo === 'clicar' ? <><ClickGame {...jogo} /><CantoDoZoom quiz={id} /></> : <TypeGame {...jogo} aliases={aliases} />}</div>
}
