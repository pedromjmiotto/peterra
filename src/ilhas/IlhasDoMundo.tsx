import { useEffect, useState } from 'react'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import { CabecalhoTela } from '../components/Cabecalho'
import { emFatias } from '../components/folga'
import { adiantarMapa } from '../components/GeoMap'
import { IconeContinente } from '../components/IconeContinente'
import { ListaItens } from '../components/ListaItens'
import { aoAlcance, fitaDaFronteira, poligonos } from '../components/mapaGeometria'
import { marcas } from '../components/Marca'
import { emGraus, formas, simplificarAosPoucos, tamanhoEmGraus } from '../components/simplificar'
import { lerPerto } from '../components/vizinhosPerto'
import { useVoltaAndroid } from '../components/voltaAndroid'
import type { Item } from '../data/geo'
import MAIORES from '../data/ilhasMaiores.json'
import PARTES from '../data/ilhasPartes.json'
import { nomeEstadoAmerica } from '../data/nomesEstadosAmerica'
import { nomeDoPais } from '../data/nomesPaises'
import { PAISES } from '../data/paises'
import { idIlhas } from '../game/catalogo'
import { aliasesCidades } from '../game/dominio'
import { ClickGame } from '../game/ClickGame'
import { registrarPartida } from '../game/estatisticas'
import type { Modo } from '../game/recordes'
import { TypeGame } from '../game/TypeGame'
import { IDIOMA, TEXTOS } from '../textos'
import './IlhasDoMundo.css'

// Um arquivo por país, trazido só ao abrir um quiz dele (scripts/dados/build-ilhas-do-mundo.mjs).
export interface Arquivo {
  ilhas: string[]
  partes: number[][]
  topo: string
}
const ARQUIVOS = import.meta.glob<Arquivo>('../data/ilhas/*.json', { import: 'default' })
type Parte = { estados: string[]; n: number; de: number; total: number }
const INDICE = PARTES as Record<string, Parte[]>
const FONTES = '© OpenStreetMap contributors (ODbL) · Wikidata (CC0) · Natural Earth'
const NENHUM: Item[] = []

// Províncias, ou o país inteiro (código de duas letras).
const lugarDe = (p: Parte) => p.estados.map((e) => (e.length === 2 ? nomePais(e) : nomeEstadoAmerica(e, IDIOMA))).join(', ')
// A maior ilha da parte diz que pedaço do mapa é aquele.
const maiorDe = (pais: string, i: number) => {
  const [base, nomes] = (MAIORES as unknown as Record<string, [string, Record<string, string>][]>)[pais][i]
  return nomes[IDIOMA] ?? base
}
const tituloDaParte = (p: Parte) => `${lugarDe(p)}${p.de > 1 ? ` · ${p.n}/${p.de}` : ''}`
export const parteDe = (id: string) => Object.entries(INDICE).flatMap(([pais, ps]) => ps.map((parte, i) => ({ pais, parte, i }))).find(({ parte }) => idIlhas(parte) === id)
const nomePais = (a: string) => nomeDoPais(a, PAISES.find((p) => p.alpha2 === a)?.nome ?? a)
const juntar = (pais: string, lugar: string) => (lugar.startsWith(nomePais(pais)) ? lugar : `${nomePais(pais)} · ${lugar}`)

interface Mapa {
  features: Item[]
  contexto: Item[]
  enquadramento: 'pais'
  aliases: Record<string, string>
}
// Em passos, para a tela não parar enquanto o mapa é preparado (emFatias).
export function* montar({ ilhas, partes, topo: texto }: Arquivo, i: number, pais: string, paises: Item[], perto: Awaited<ReturnType<typeof lerPerto>>): Generator<void, Mapa> {
  const cru = JSON.parse(texto) as Topology
  yield
  const topo = emGraus(cru)
  yield
  const [todas, resto] = ['i', 'resto'].map((o) => feature(topo, topo.objects[o] as GeometryCollection).features.map((f) => f.geometry as Item['geometry']))
  yield
  // Contorno leve, para o mapa inteiro na tela: um ponto por pixel, conforme o tamanho da região.
  const arcs = yield* simplificarAosPoucos(topo, 'i', tamanhoEmGraus(partes[i].map((k) => todas[k])) / 800)
  const [leves, restoLeve] = ['i', 'resto'].map((o) => formas(topo, o, arcs))
  yield
  const item = (k: number): Item => {
    const [base, nomes] = JSON.parse(ilhas[k]) as [string, Record<string, string>]
    return { type: 'Feature', id: `${pais}-${k}`, properties: { name: nomes[IDIOMA] ?? base }, geometry: todas[k], leve: (leves[k].geometry ?? undefined) as Item['leve'], ilha: true }
  }
  const features = partes[i].map(item)
  // Ao digitar, vale também o nome da fonte, inteiro ou sem "Island".
  const aliases = aliasesCidades(features.map((f, n) => {
    const [base] = JSON.parse(ilhas[partes[i][n]]) as [string]
    return { id: f.id, nome: f.properties.name, outros: [base, base.replace(/ (Island|Isle)$|^(Île|Isle|Pulau|Isola (di|del|della)|Ilha (de|do|da|das)|Ilha|Isla|Illa de) /, '')] }
  }))
  yield
  const minhas = new Set(partes[i])
  const dono = paises.find((f) => f.id === pais)
  const vizinhos = paises.filter((f) => f.id !== pais).map((f) => (perto?.[f.id] ? { ...f, geometry: perto[f.id], leve: undefined } : f))
  const fita = dono ? fitaDaFronteira([perto?.[pais] ? { ...dono, geometry: perto[pais] } : dono], vizinhos, perto ? 0.02 : 0.1) : []
  yield
  // O que está longe demais para aparecer, mesmo arrastando, nem entra no mapa.
  const regiao: Item = { ...features[0], geometry: { type: 'MultiPolygon', coordinates: features.flatMap(poligonos) } }
  const volta = aoAlcance(regiao, [...fita, ...vizinhos, ...ilhas.map((_, k) => k).filter((k) => !minhas.has(k)).map(item)])
  const terra: Item = { type: 'Feature', id: pais, properties: { name: '' }, geometry: resto[0], leve: (restoLeve[0].geometry ?? undefined) as Item['leve'] }
  return { enquadramento: 'pais', aliases, features, contexto: [...volta.filter((f) => f.vao), terra, ...volta.filter((f) => !f.vao)] }
}

type Tela = { t: 'paises' } | { t: 'partes'; pais: string } | { t: 'modo'; pais: string; i: number } | { t: 'jogo'; pais: string; i: number; modo: Modo }

// Clicar ilha por ilha, em partes de até 25. `direto`: aberto por um favorito.
export function IlhasDoMundo({ paises, direto, onVoltar }: { paises: Item[]; direto?: string; onVoltar: () => void }) {
  const inicial = direto ? parteDe(direto) : undefined
  const [tela, setTela] = useState<Tela>(inicial ? { t: 'modo', pais: inicial.pais, i: inicial.i } : { t: 'paises' })
  const [mapa, setMapa] = useState<{ chave: string; mapa: Mapa }>()
  const [erro, setErro] = useState(false)
  useVoltaAndroid(tela, setTela)
  const chave = !('i' in tela) ? '' : `${tela.pais}:${tela.i}`
  useEffect(() => {
    if (!('i' in tela) || !paises.length || mapa?.chave === chave) return
    let vivo = true
    const { pais, i } = tela
    Promise.all([ARQUIVOS[`../data/ilhas/${pais}.json`](), lerPerto(pais)]).then(([a, perto]) => emFatias(montar(a, i, pais, paises, perto))).then((m) => vivo && setMapa({ chave, mapa: m }), () => vivo && setErro(true))
    return () => { vivo = false }
  }, [tela, chave, paises, mapa])

  // O mapa fica pronto enquanto a pessoa escolhe o modo.
  useEffect(() => (mapa ? adiantarMapa(mapa.mapa) : undefined), [mapa])

  if (!('i' in tela)) {
    const marcaDe = marcas()
    const doPais = tela.t === 'partes' ? tela.pais : undefined
    return (
      <section className="dominio">
        <CabecalhoTela titulo={doPais ? `${TEXTOS.ilhasDoMundo} · ${nomePais(doPais)}` : TEXTOS.ilhasDoMundo} icone={<IconeContinente nome="Oceania" />} onVoltar={doPais ? () => setTela({ t: 'paises' }) : onVoltar} />
        {!doPais && (
          <div className="lista-botoes lista-quizzes ilhas-partes">
            {Object.keys(INDICE).sort((a, b) => nomePais(a).localeCompare(nomePais(b), IDIOMA)).map((pais) => (
              <button key={pais} type="button" onClick={() => setTela({ t: 'partes', pais })}>
                {nomePais(pais)}
                {marcaDe(INDICE[pais].map(idIlhas))}
              </button>
            ))}
          </div>
        )}
        {doPais && [...new Set(INDICE[doPais].map(lugarDe))].map((lugar) => (
          <div key={lugar}>
            {lugar !== nomePais(doPais) && <h2 className="grupo-titulo">{lugar}</h2>}
            <div className="lista-botoes lista-quizzes ilhas-partes">
              {INDICE[doPais].map((p, i) => lugarDe(p) === lugar && (
                <button key={idIlhas(p)} type="button" onClick={() => setTela({ t: 'modo', pais: doPais, i })}>
                  <span>{`${p.n}. ${maiorDe(doPais, i)}`}</span>
                  {marcaDe([idIlhas(p)])}
                </button>
              ))}
            </div>
          </div>
        ))}
        <p className="dominio-rodape" dir="ltr">{FONTES}</p>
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
        <CabecalhoTela favorito={id} titulo={titulo} icone={<IconeContinente nome="Oceania" />} onVoltar={direto ? onVoltar : () => setTela({ t: 'partes', pais })} />
        {erro ? <p role="alert">{TEXTOS.erroDados}</p> : <ListaItens nomes={(pronto?.features ?? NENHUM).map((f) => f.properties.name)} />}
        <p>{TEXTOS.escolhaModo}</p>
        <div className="lista-botoes">
          <button type="button" disabled={!pronto} onClick={() => setTela({ t: 'jogo', pais, i, modo: 'clicar' })}>
            {TEXTOS.modoClicar}
          </button>
          <button type="button" disabled={!pronto} onClick={() => setTela({ t: 'jogo', pais, i, modo: 'digitar' })}>
            {TEXTOS.modoDigitar}
          </button>
        </div>
        <p className="dominio-rodape" dir="ltr">{FONTES}</p>
      </section>
    )

  const { modo } = tela
  const { aliases, ...doMapa } = pronto
  const aoFim = (tempoMs: number, acertos: number, completo: boolean, valeTempo = true) => registrarPartida(id, modo, { tempoMs, acertos, total: parte.total, completo, valeTempo })
  const jogo = { onSair: () => setTela({ t: 'modo', pais, i }), tituloQuiz: titulo, pais: { alpha2: pais, nome: nomePais(pais) }, ...doMapa, onFim: aoFim }
  return <div className="jogo-tela ajustada">{modo === 'clicar' ? <ClickGame {...jogo} /> : <TypeGame {...jogo} aliases={aliases} />}</div>
}
