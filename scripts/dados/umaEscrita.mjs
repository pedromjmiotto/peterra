// Letras parecidas trocadas na fonte: um "c" latino em "Архангельcк", um "о" cirílico em "Korčula". A tela mostra quase igual, mas quem digita certo erra.
// Devolve o texto com cada palavra numa escrita só; undefined se sobra mistura que não dá para desfazer com certeza.
const LATINAS = 'aeopcxyjsiABEKMHOPCTXSJI'
const CIRILICAS = 'аеорсхујѕіАВЕКМНОРСТХЅЈІ'
const PARES = {
  Cyrillic: [LATINAS, CIRILICAS],
  Greek: ['oABEZHIKMNOPTYX', 'οΑΒΕΖΗΙΚΜΝΟΡΤΥΧ'],
  // O anusvara do telugo, um círculo.
  Telugu: ['o', 'ం'],
}
const trocar = (t, de, para) => [...t].map((c) => { const i = [...de].indexOf(c); return i < 0 ? c : [...para][i] }).join('')
const tem = (t, escrita) => new RegExp(`\\p{Script=${escrita}}`, 'u').test(t)
const OUTRAS = ['Cyrillic', 'Greek', 'Telugu', 'Tamil', 'Thai', 'Arabic', 'Hebrew', 'Devanagari', 'Malayalam', 'Kannada', 'Bengali', 'Georgian', 'Armenian']

export function umaEscrita(texto, idioma) {
  let ruim = false
  const novo = texto.replace(/[\p{L}\p{M}]+/gu, (p) => {
    if (!tem(p, 'Latin')) return p
    const outra = OUTRAS.find((e) => tem(p, e))
    if (!outra) return p
    // Número romano: VІІ com dois "і" cirílicos.
    if (/^[IVXІХ]+$/.test(p)) return trocar(p, 'ІХ', 'IX')
    // Em quirguiz, o "e" latino da fonte ficou no lugar de mais de uma letra (Мосул, Абшерон).
    if (idioma === 'ky' && /e/.test(p)) { ruim = true; return p }
    const [latinas, delas] = PARES[outra] ?? ['', '']
    const latim = [...p].filter((c) => tem(c, 'Latin')).length
    const r = latim * 2 > [...p].filter((c) => /\p{L}/u.test(c)).length ? trocar(p, delas, latinas) : trocar(p, latinas, delas)
    if (tem(r, 'Latin') && tem(r, outra)) ruim = true
    return r
  })
  return ruim ? undefined : novo
}
