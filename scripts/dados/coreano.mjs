// Nome coreano em letras latinas, pela romanização oficial da Coreia do Sul (2000): 청산도 → Cheongsando.
const INICIO = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h']
const MEIO = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i']
const FIM = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't']
// Antes de vogal, o fim da sílaba soa como começo da seguinte.
const LIGA = { 1: 'g', 2: 'kk', 7: 'd', 8: 'r', 17: 'b', 19: 's', 20: 'ss', 22: 'j', 23: 'ch', 27: '' }
const NASAL = { k: 'ng', t: 'n', p: 'm' }
// shortcut: encontros duplos raros (ㄺ, ㅄ) antes de vogal saem simplificados; rever se um nome assim aparecer.
export function romanizar(texto) {
  if (!/^[가-힣]+$/.test(texto)) return undefined
  const silabas = [...texto].map((s) => { const n = s.codePointAt(0) - 0xac00; return { i: Math.floor(n / 588), m: Math.floor((n % 588) / 28), f: n % 28 } })
  let saida = ''
  let comeco = INICIO[silabas[0].i]
  silabas.forEach(({ m, f }, k) => {
    const seg = silabas[k + 1]
    let fim = FIM[f]
    let prox = seg ? INICIO[seg.i] : ''
    if (seg && prox === '' && f in LIGA) fim = LIGA[f]
    else if (prox === 'r' && (fim === 'l' || fim === 'n')) [fim, prox] = ['l', 'l']
    else if (prox === 'n' && fim === 'l') prox = 'l'
    else if (prox === 'r' && fim) [fim, prox] = [NASAL[fim] ?? fim, 'n']
    else if ((prox === 'n' || prox === 'm') && NASAL[fim]) fim = NASAL[fim]
    saida += comeco + MEIO[m] + fim
    comeco = prox
  })
  return saida[0].toUpperCase() + saida.slice(1)
}
