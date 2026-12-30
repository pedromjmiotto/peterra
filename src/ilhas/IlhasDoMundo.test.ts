import { geoArea, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import { expect, it } from 'vitest'
import { caixaDaParte, enquadrarMapa, poligonos } from '../components/mapaGeometria'
import MAIORES from '../data/ilhasMaiores.json'
import PARTES from '../data/ilhasPartes.json'
import { nomeDaIlha } from './nome'
import { BANDEIRAS, PAISES, TERRITORIOS_COM_ILHAS } from '../data/paises'
import { idIlhas } from '../game/catalogo'
import { montar, parteDe, type Arquivo } from './IlhasDoMundo'

const ARQUIVOS = import.meta.glob<Arquivo>('../data/ilhas/*.json', { import: 'default', eager: true })

it.each(Object.entries(PARTES))('%s: cada parte tem no máximo 25 ilhas, todas com contorno e sem nome repetido em nenhum idioma', (pais, indice) => {
  const dado = ARQUIVOS[`../data/ilhas/${pais}.json`]
  const vistas = new Set<string>()
  dado.partes.forEach((parte, i) => {
    expect(parte.length).toBe(indice[i].total)
    expect(parte.length).toBeLessThanOrEqual(25)
    const passos = montar(dado, i, pais, [], undefined)
    let passo = passos.next()
    while (!passo.done) passo = passos.next()
    const { features, pontos, contexto, aliases } = passo.value
    // Nenhum nome digitado vale para duas ilhas: todas têm como ser respondidas.
    // Formas e pontos (ilhas pequenas no XT) juntos são todas as ilhas da parte.
    expect(features.length + pontos.length).toBe(parte.length)
    expect(new Set(Object.values(aliases)).size).toBe(parte.length)
    for (const p of pontos) expect(vistas.has(p.id)).toBe(false), vistas.add(p.id)
    for (const f of features) {
      expect(f.geometry.type).toMatch(/Polygon/)
      expect(vistas.has(f.id)).toBe(false)
      vistas.add(f.id)
    }
    // O continente e as ilhas de outra parte ficam em volta, sem repetir as do quiz.
    expect(contexto.map((f) => f.id)).toContain(pais)
    expect(contexto.some((f) => features.some((g) => g.id === f.id))).toBe(false)
    const nomes = parte.map((k) => JSON.parse(dado.ilhas[k]) as [string, Record<string, string>])
    for (const l of new Set(nomes.flatMap(([, n]) => Object.keys(n)))) {
      const noIdioma = nomes.map(([base, n]) => (n[l] ?? base).toLowerCase())
      expect(new Set(noIdioma).size, `${idIlhas(indice[i])} ${l}`).toBe(noIdioma.length)
    }
    expect(parteDe(idIlhas(indice[i]))?.i).toBe(i)
  })
  expect(vistas.size).toBe(dado.partes.flat().length)
})

it('ilha longe das outras fica num quadro: dentro da tela, sem cobrir ilha do quiz nem outro quadro', () => {
  let contados = 0
  for (const [arquivo, dado] of Object.entries(ARQUIVOS)) for (const [i, lista] of Object.entries(dado.quadros ?? {})) {
    const passos = montar(dado, +i, arquivo.slice(-7, -5), [], undefined)
    let passo = passos.next()
    while (!passo.done) passo = passos.next()
    const { features } = passo.value
    const { projecao, quadros = [], vbW, vbH } = enquadrarMapa(features, 'pais')
    const nome = `${arquivo} ${i}`
    expect(quadros.length, nome).toBe(lista.length)
    expect(quadros.flatMap((q) => q.ids).length, nome).toBe(lista.flatMap(([ks]) => ks).length)
    const cruza = ([a, b, c, d]: number[], [e, f, g, h]: number[]) => a < g && c > e && b < h && d > f
    const caixas = quadros.map(({ caixa: [x, y, w, h] }) => [x, y, x + w, y + h])
    const soltas = features.filter((f) => !f.quadro).flatMap((f) => poligonos(f).map((p) => caixaDaParte(geoPath(projecao), p).flat()))
    caixas.forEach((c, n) => {
      expect(c[0] >= 0 && c[1] >= 0 && c[2] <= vbW && c[3] <= vbH, nome).toBe(true)
      expect(caixas.some((o, m) => m !== n && cruza(c, o)), nome).toBe(false)
      expect(soltas.some((o) => cruza(c, o)), nome).toBe(false)
    })
    contados += lista.length
  }
  expect(contados).toBeGreaterThan(20)
})

it('ilha gigante é da própria parte e sobram outras para o mapa abrir', () => {
  const marcadas = Object.values(ARQUIVOS).flatMap((d) => Object.entries(d.gigantes ?? {}).map(([i, ks]) => [d.partes[+i], ks]))
  expect(marcadas.length).toBeGreaterThan(5)
  for (const [parte, ks] of marcadas) {
    expect(ks.every((k) => parte.includes(k))).toBe(true)
    expect(parte.length - ks.length).toBeGreaterThanOrEqual(3)
  }
})

it('nenhum contorno vira do avesso: ao contrário, a ilha pintaria o mundo inteiro', () => {
  for (const [arquivo, d] of Object.entries(ARQUIVOS)) {
    const topo = JSON.parse(d.topo)
    for (const o of ['i', 'resto']) for (const f of (feature(topo, topo.objects[o]) as unknown as GeoJSON.FeatureCollection).features) expect(geoArea(f), arquivo).toBeLessThan(6)
  }
})

it('nenhuma ilha fica cortada na linha de data, com um risco reto no meio (Taveuni, Wrangel)', () => {
  const naLinha = ([x]: number[]) => Math.abs(Math.abs(x) - 180) < 0.002
  for (const [arquivo, d] of Object.entries(ARQUIVOS)) {
    const topo = JSON.parse(d.topo)
    for (const f of (feature(topo, topo.objects.i) as unknown as { features: Parameters<typeof poligonos>[0][] }).features)
      for (const [anel] of poligonos(f)) expect(anel.some((q, k) => k > 0 && naLinha(q) && naLinha(anel[k - 1]) && Math.abs(q[1] - anel[k - 1][1]) > 0.005), arquivo).toBe(false)
  }
})

it('todo país ou território com quiz de ilhas aparece no menu, com bandeira', () => {
  const noMenu = new Set([...PAISES, ...TERRITORIOS_COM_ILHAS].map((p) => p.alpha2))
  expect(Object.keys(PARTES).filter((a) => !noMenu.has(a) || !(BANDEIRAS[a] || a === 'XC' || a === 'XT'))).toEqual([])
  expect(TERRITORIOS_COM_ILHAS.filter((t) => PAISES.some((p) => p.alpha2 === t.alpha2))).toEqual([])
})

it('todo quiz tem um lugar com nome no menu (Kiribati não abria)', () => {
  const lugares = Object.values(PARTES).flatMap((ps) => ps.flatMap((p) => p.estados as (string | null)[]))
  expect(lugares.filter((e) => !e || e.includes('?'))).toEqual([])
})

it('"Island" vira "Ilha" onde o inglês é só tradução, sem mexer no nome', () => {
  expect(nomeDaIlha('RU', 'Krasin Island', {}, 'pt')).toBe('Ilha Krasin')
  expect(nomeDaIlha('RU', 'Komsomol Islands', {}, 'fr')).toBe('Îles Komsomol')
  expect(nomeDaIlha('RU', 'Coal Mine Island', {}, 'pt')).toBe('Coal Mine Island')
  expect(nomeDaIlha('CA', 'Hill Island', {}, 'pt')).toBe('Hill Island')
  expect(nomeDaIlha('RU', 'Krasin Island', {}, 'de')).toBe('Krasin Island')
  expect(nomeDaIlha('RU', 'Wrangel Island', { pt: 'Ilha de Wrangel' }, 'pt')).toBe('Ilha de Wrangel')
  expect(nomeDaIlha('HT', 'Tortuga Island', { fr: 'île de la Tortue' }, 'fr')).toBe('Île de la Tortue')
  expect(nomeDaIlha('IT', 'Capri', { ka: 'კაპრი' }, 'ka')).toBe('კაპრი')
})

it('trocar "Island" por "Ilha" não deixa dois nomes iguais no mesmo quiz', () => {
  for (const [arquivo, d] of Object.entries(ARQUIVOS)) for (const idioma of ['pt', 'es', 'fr', 'it', 'gl', 'ca']) for (const parte of d.partes) {
    const nomes = parte.map((k) => { const [base, n] = JSON.parse(d.ilhas[k]); return nomeDaIlha(arquivo.slice(-7, -5), base, n, idioma) })
    expect(new Set(nomes).size, `${arquivo} ${idioma} ${nomes.filter((n, i) => nomes.indexOf(n) !== i)}`).toBe(nomes.length)
  }
})

it('nome de ilha vem sem o lugar atrás da vírgula e sem tradução ao pé da letra', () => {
  // Em Mianmar, dois nomes birmaneses só diferem no que vem depois do parêntese.
  for (const [arquivo, d] of Object.entries(ARQUIVOS)) if (!arquivo.endsWith('MM.json')) for (const x of d.ilhas)
    // O dono de território entra no fim, entre parênteses: "Porto Rico (EUA)".
    for (const nome of Object.values(JSON.parse(x)[1] as Record<string, string>)) expect(nome.replace(/ \([^()]*\)$/, ''), arquivo).not.toMatch(/[,،(（]/)
  const suecas = Object.entries(ARQUIVOS).find(([f]) => f.endsWith('SE.json'))![1].ilhas.map((x) => JSON.parse(x) as [string, object])
  for (const nome of ['Öja', 'Fjärdlång']) expect(suecas.find(([base]) => base === nome)?.[1], nome).toEqual({})
})

it('nome de ilha não é o do parque, do distrito nem do vulcão, e o menu usa os mesmos nomes do quiz', () => {
  for (const [arquivo, d] of Object.entries(ARQUIVOS)) {
    for (const x of d.ilhas) for (const nome of Object.values(JSON.parse(x)[1] as Record<string, string>)) expect(nome, arquivo).not.toMatch(/nationalpark|parque nacional|parc national|^distri[ck]|^provin[cs]|^gunung berapi|wiki$/i)
    const doQuiz = new Set(d.ilhas)
    for (const m of (MAIORES as unknown as Record<string, unknown[]>)[arquivo.slice(-7, -5)]) expect(doQuiz.has(JSON.stringify(m)), `${arquivo} ${JSON.stringify(m).slice(0, 40)}`).toBe(true)
  }
})

it('Tunísia, Costa Rica, Peru, Serra Leoa e Guiné: um quiz cada, e a Ilha do Coco num quadro', () => {
  const de = (pais: string) => Object.entries(ARQUIVOS).find(([f]) => f.endsWith(`${pais}.json`))![1]
  for (const [pais, quantas] of [['TN', 5], ['CR', 8], ['PE', 5], ['SL', 8], ['GN', 6]] as const) expect(de(pais).partes.map((p) => p.length), pais).toEqual([quantas])
  expect(de('CR').ilhas.map((x) => (JSON.parse(x) as [string])[0])).toContain('Isla del Coco')
})

it('mapa em que as ilhas abriam como pontinhos abre mais perto', () => {
  const de = (pais: string) => Object.entries(ARQUIVOS).find(([f]) => f.endsWith(`${pais}.json`))![1] as { quadros?: Record<string, unknown>; gigantes?: Record<string, number[]> }
  expect(de('MG').gigantes?.[0]).toHaveLength(1)
  for (const [pais, parte] of [['AU', 2], ['AU', 7], ['AU', 12], ['CN', 7], ['RU', 26], ['US', 17]] as const) expect(de(pais).quadros?.[parte - 1], `${pais} ${parte}`).toBeTruthy()
  expect(de('MV').quadros).toBeUndefined()
})
