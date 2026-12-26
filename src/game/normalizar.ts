// Letras que o NFD não separa em letra e acento: quem não tem a tecla digita a letra simples.
const SIMPLES: Record<string, string> = { ł: 'l', ø: 'o', đ: 'd', ß: 'ss', æ: 'ae', œ: 'oe', ı: 'i', ə: 'e', ɓ: 'b', ɗ: 'd', ƙ: 'k', ƴ: 'y', ʻ: ' ', ʼ: ' ' }

// Minúsculas, sem acentos, pontuação vira espaço, espaços colapsados.
// Só saem os acentos do latim, grego e cirílico e as vogais opcionais do árabe e do hebraico: em hindi, tâmil ou birmanês, a marca é a própria vogal.
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u0591-\u05c7\u064b-\u065f\u0670]/g, '')
    .toLowerCase()
    .replace(/[łøđßæœıəɓɗƙƴʻʼ]/g, (l) => SIMPLES[l])
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
    .trim()
}

// O "e" de cada idioma, entre dois nomes.
const E = / (e|and|y|et|und|en|i|și|a|och|és|dan|na|da|àti|və|va|at) /

// Outras formas de escrever o mesmo nome, já normalizadas: "Ndjamena" (N'Djamena), "Trinidad & Tobago" e "St. Lucia" (Saint Lucia).
export function variantes(nome: string): string[] {
  const junto = nome.replace(/['’‘ʻʼ`]/g, '')
  return [nome, junto, nome.replace(E, ' '), junto.replace(E, ' ')].flatMap((v) => {
    const chave = normalizar(v)
    const santo = /^(saint|st|s t|sankt) (?=.)/
    return santo.test(chave) ? [chave, chave.replace(santo, 'saint '), chave.replace(santo, 'st ')] : [chave]
  })
}
