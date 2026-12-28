// Gera src/i18n/nomes/<idioma>.json para os idiomas de src/i18n/textos: um arquivo por idioma, trazido só quando ele é escolhido.
// paises (por código), aceitos (outros nomes no modo digitar), datas (só onde o navegador do celular não traz), estados e capitais (pelo id do estado) e nomes (nome em inglês -> nome no idioma).
// Só entra o que difere do inglês, que é a reserva do app.
// Fontes: Unicode CLDR do Node (Unicode License v3), i18n-iso-countries (MIT) e rótulos da Wikidata (CC0, baixar-nomes-novos.mjs). Uso: node scripts/dados/build-nomes-novos.mjs
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { normalizar } from '../../src/game/normalizar.ts'
import { aceitosDe } from './nomes-aceitos.mjs'
import { umaEscrita } from './umaEscrita.mjs'

const ler = (f) => JSON.parse(readFileSync(f, 'utf8'))
const IDIOMAS = readdirSync('src/i18n/textos').map((f) => f.slice(0, -4)).filter((l) => l !== 'en')
const SEM_DATAS = new Set('be bs cy eu ga gl is jv kk ky lb mk mn mt ne or pa as my so sq tk xh zu'.split(' '))
// Regiões do nomesRegioes.json pelo código da ONU, o mesmo do CLDR.
const REGIOES = {
  'América Central': '013', 'África Central': '017', 'África Meridional': '018', 'África Ocidental': '011', 'África Oriental': '014', 'África Setentrional': '015', 'Ásia Meridional': '034',
  'Europa Meridional': '039', 'Europa Setentrional': '154', 'Austrália e Nova Zelândia': '053', 'Melanésia': '054', 'Micronésia': '057', 'Polinésia': '061',
}
const [REG, MOEDAS, LINGUAS] = ['nomesRegioes', 'nomesMoedas', 'nomesLinguas'].map((f) => ler(`src/data/${f}.json`))
const codigos = Object.keys(ler('node_modules/i18n-iso-countries/langs/en.json').countries)
const doApp = new Set(ler('src/data/world.json').flatMap((c) => c.subregioes.flatMap((s) => s.paises.map((x) => x.alpha2))))

const { alvos, rotulos } = ler('data/fontes/wikidata-nomes-novos.json')
const ALFABETO = {
  Cyrillic: 'be bg kk ky mk mn ru sr uk', Greek: 'el', Arabic: 'ar fa ur', Hebrew: 'he', Bengali: 'as bn', Devanagari: 'hi mr ne', Gujarati: 'gu', Gurmukhi: 'pa', Oriya: 'or',
  Tamil: 'ta', Telugu: 'te', Kannada: 'kn', Malayalam: 'ml', Ethiopic: 'am', Myanmar: 'my', Thai: 'th', Hangul: 'ko', Han: 'zh',
}
const escritaDe = (l) => (l === 'ja' ? '\\p{Script=Han}\\p{Script=Hiragana}\\p{Script=Katakana}' : `\\p{Script=${Object.keys(ALFABETO).find((a) => ALFABETO[a].split(' ').includes(l)) ?? 'Latin'}}`)
// "Paris (Texas)" e "Santiago, Chile": sem o complemento que só desfaz ambiguidade. Também sai o endereço da Wikipédia grudado ("Categoria:X", "X_"); rascunho ("Wikipédia:Incubadora/X") não vale. O nome tem de estar na escrita do idioma.
// Tudo em maiúsculas ("ARAKAN") é engano da fonte.
const limpar = (n, l, letra) => {
  if (/^[^\s:]{3,}:.*\//u.test(n ?? '')) return undefined
  const curto = umaEscrita(n ?? '', l)?.replace(/^[^\s:]{3,}:(?=\S)/u, '').replaceAll('_', ' ').replace(/\s*[(（].*$|\s*[,،、，].*$/u, '').replace(/[\u200e\u200f]/g, '').trim()
  if (l === 'vi' && /^\p{Lu}{5,}$/u.test(curto ?? '')) return curto.charAt(0) + curto.slice(1).toLocaleLowerCase(l)
  return curto && letra.test(curto) ? curto.charAt(0).toLocaleUpperCase(l) + curto.slice(1) : undefined
}
// Os nomes da Wikidata no idioma: { estados, capitais, nomes, completar }. Nome repetido no mesmo conjunto (os estados de um país, os lagos) sai, para não haver duas respostas iguais.
function daWikidata(l) {
  const letra = new RegExp(`^[^\\p{L}]*[${escritaDe(l)}]`, 'u')
  const lista = alvos.map(([grupo, chave, en, item, conjunto]) => ({ grupo, chave, en, conjunto, nome: limpar(rotulos[item]?.[l], l, letra) ?? en }))
  // Dois lugares com o mesmo nome ficam com o inglês; como o inglês pode bater com um terceiro, repete até não sobrar nenhum.
  for (let mudou = true; mudou; ) {
    mudou = false
    const donos = {}
    for (const x of lista) (donos[`${x.conjunto} ${normalizar(x.nome)}`] ??= new Set()).add(x.chave)
    for (const x of lista) if (x.nome !== x.en && donos[`${x.conjunto} ${normalizar(x.nome)}`].size > 1) { x.nome = x.en; mudou = true }
  }
  const saida = { estados: {}, capitais: {}, nomes: {}, completar: {} }
  const brigas = new Set()
  for (const { grupo, chave, en, nome } of lista) {
    if (nome === en) continue
    // O mesmo nome em inglês com duas traduções: vale a primeira (capitais dos países vêm antes).
    if (saida[grupo][chave] && saida[grupo][chave] !== nome) brigas.add(chave)
    saida[grupo][chave] ??= nome
  }
  return { ...saida, brigas }
}

mkdirSync('src/i18n/nomes', { recursive: true })
for (const l of IDIOMAS) {
  const de = (type, style) => {
    const n = new Intl.DisplayNames([l], { type, style, fallback: 'none' })
    if (n.resolvedOptions().locale !== l) throw new Error('o Node não tem o idioma ' + l)
    return n
  }
  const [longo, curto, moeda, lingua] = [de('region'), de('region', 'short'), de('currency'), de('language')]
  // Palestina: o nome curto, sem "Territórios", como nos outros idiomas.
  const paises = Object.fromEntries(codigos.map((a) => [a, (a === 'PS' ? curto : longo).of(a)]).filter(([, n]) => n))
  const arquivo = `node_modules/i18n-iso-countries/langs/${l}.json`
  const wd = daWikidata(l)
  const nomes = { ...wd.nomes }
  const faltam = { regioes: [], moedas: [], linguas: [] }
  const por = (grupo, en, nome) => { const n = nome ?? wd.completar[en]; if (!n) faltam[grupo].push(en); else nomes[en] = n }
  for (const [pt, c] of Object.entries(REGIOES)) por('regioes', REG[pt].en, longo.of(c))
  for (const [c, n] of Object.entries(MOEDAS)) por('moedas', n.en, moeda.of(c)?.replace(/[[\]]/g, ''))
  for (const [c, n] of Object.entries(LINGUAS)) por('linguas', n.en, lingua.of(c))
  const semPais = [...doApp].filter((a) => !paises[a])
  const saida = { paises, aceitos: existsSync(arquivo) ? aceitosDe(paises, ler(arquivo).countries, doApp) : aceitosDe(paises, {}, doApp) }
  if (SEM_DATAS.has(l)) {
    const maiuscula = (t) => t.charAt(0).toLocaleUpperCase(l) + t.slice(1)
    const data = (d, o) => d.toLocaleDateString(`${l}-u-ca-gregory-nu-latn`, o)
    saida.datas = {
      dias: Array.from({ length: 7 }, (_, i) => data(new Date(2026, 0, 4 + i), { weekday: 'short' })),
      meses: Array.from({ length: 12 }, (_, i) => maiuscula(data(new Date(2026, i, 1), { month: 'long' }))),
    }
  }
  writeFileSync(`src/i18n/nomes/${l}.json`, JSON.stringify({ ...saida, estados: wd.estados, capitais: wd.capitais, nomes }) + '\n')
  const iguais = Object.keys(paises).filter((a) => doApp.has(a) && paises[a] === new Intl.DisplayNames(['en'], { type: 'region' }).of(a)).length
  console.log(l, 'BR=' + paises.BR, 'PS=' + paises.PS, `iguais ao inglês ${iguais}`, `estados ${Object.keys(wd.estados).length} capitais ${Object.keys(wd.capitais).length} nomes ${Object.keys(wd.nomes).length} brigas ${wd.brigas.size}`, semPais.length ? 'SEM PAÍS ' + semPais : '', ...Object.entries(faltam).map(([g, f]) => `${g} -${f.length}`), saida.datas ? saida.datas.dias[0] + '/' + saida.datas.meses[0] : '')
}
