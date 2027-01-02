import { normalizar } from '../game/normalizar'
import { IDIOMAS, NOMES_IDIOMAS, type Idioma } from '../i18n/idiomas'

// Menor número de letras trocadas, a mais ou a menos entre o que foi digitado e algum pedaço do nome.
function erros(busca: string, nome: string): number {
  let linha = Array<number>(nome.length + 1).fill(0)
  for (let i = 1; i <= busca.length; i++) {
    const nova = [i]
    for (let j = 1; j <= nome.length; j++) nova[j] = Math.min(linha[j] + 1, nova[j - 1] + 1, linha[j - 1] + (busca[i - 1] === nome[j - 1] ? 0 : 1))
    linha = nova
  }
  return Math.min(...linha)
}

// Acha pelo nome na própria língua, na língua do app ou em inglês, sem ligar para acento e perdoando um ou dois erros.
export function buscarIdiomas(texto: string, atual: Idioma): Idioma[] {
  const busca = normalizar(texto)
  if (!busca) return IDIOMAS
  const linguas = [atual, 'en'].map((l) => new Intl.DisplayNames([l], { type: 'language' }))
  const folga = busca.length < 4 ? 0 : busca.length < 7 ? 1 : 2
  const notas = IDIOMAS.map((i) => [i, Math.min(...[NOMES_IDIOMAS[i], ...linguas.map((l) => l.of(i) ?? '')].map((n) => erros(busca, normalizar(n))))] as const)
  return notas.filter(([, n]) => n <= folga).sort((a, b) => a[1] - b[1]).map(([i]) => i)
}
