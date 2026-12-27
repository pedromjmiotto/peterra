// Sigla dos países de nome comprido, para as listas de duas colunas ("Estados Unidos" -> "EUA"). node scripts/dados/build-siglas-paises.mjs
// Fonte: Unicode CLDR (Unicode License v3), nomes curtos do Intl.DisplayNames do Node. EAU não está no CLDR: vem dos apelidos conferidos na Wikipédia em português (src/data/aliases.ts).
import { readFileSync, writeFileSync } from 'node:fs'
const lista = readFileSync('src/i18n/idiomas.ts', 'utf8').split('NOMES_IDIOMAS')[1].split('}')[0]
const siglas = {}
for (const [, idioma] of lista.matchAll(/(?:^|[ ,{])([a-z]{2,3}): ?['"`]/g)) {
  const nome = (style) => new Intl.DisplayNames(idioma, { type: 'region', style }).of('US')
  // Só nome de mais de uma palavra: o de uma já é curto.
  if (nome('long') !== nome('short') && /\s/.test(nome('long'))) siglas[idioma] = { US: nome('short') }
}
siglas.pt.AE = 'EAU'
writeFileSync('src/data/siglasPaises.json', JSON.stringify(siglas, null, 1) + '\n')
console.log('CLDR', process.versions.cldr, Object.keys(siglas).length, 'idiomas')
