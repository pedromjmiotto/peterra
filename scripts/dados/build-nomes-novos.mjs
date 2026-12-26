// Gera src/i18n/nomes/<idioma>.json para os idiomas de src/i18n/textos: um arquivo por idioma, trazido só quando ele é escolhido.
// paises (por código), aceitos (outros nomes no modo digitar), datas (só onde o navegador do celular não traz) e nomes (nome em inglês -> nome no idioma).
// Fontes: Unicode CLDR do Node (Unicode License v3) e i18n-iso-countries (MIT). Uso: node scripts/dados/build-nomes-novos.mjs
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { aceitosDe } from './nomes-aceitos.mjs'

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
  const nomes = {}
  const faltam = { regioes: [], moedas: [], linguas: [] }
  const por = (grupo, en, nome) => { if (!nome) faltam[grupo].push(en); else nomes[en] = nome }
  for (const [pt, c] of Object.entries(REGIOES)) por('regioes', REG[pt].en, longo.of(c))
  for (const [c, n] of Object.entries(MOEDAS)) por('moedas', n.en, moeda.of(c))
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
  writeFileSync(`src/i18n/nomes/${l}.json`, JSON.stringify({ ...saida, nomes }) + '\n')
  const iguais = Object.keys(paises).filter((a) => doApp.has(a) && paises[a] === new Intl.DisplayNames(['en'], { type: 'region' }).of(a)).length
  console.log(l, 'BR=' + paises.BR, 'PS=' + paises.PS, `iguais ao inglês ${iguais}`, semPais.length ? 'SEM PAÍS ' + semPais : '', ...Object.entries(faltam).map(([g, f]) => `${g} -${f.length}`), saida.datas ? saida.datas.dias[0] + '/' + saida.datas.meses[0] : '')
}
