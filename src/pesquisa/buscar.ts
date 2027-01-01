import { normalizar, variantes } from '../game/normalizar'

export interface ResultadoBusca {
  id: string
  nome: string
  // Países dentro do quiz: a busca também acha o quiz por eles.
  paises?: string[]
  // Apelido, sigla ou nome em inglês, e o nome que a pesquisa mostra no lugar dele.
  apelidos?: [apelido: string, nome: string][]
  // Quiz do Modo complexo, que está desligado: não aparece, mas a pesquisa avisa.
  complexo?: boolean
  // Países que fizeram o quiz aparecer, quando o nome dele não tem o texto.
  achou?: string[]
  // Id nas estatísticas, para a marca de jogado ou dominado.
  quiz?: string
  abrir: () => void
}

// São uns 6 mil nomes, procurados a cada letra: guarda cada um já normalizado, e as formas dele num texto só, com espaço antes de cada palavra.
const prontos = new Map<string, { chave: string; formas: string }>()
function pronto(nome: string) {
  let p = prontos.get(nome)
  if (!p) prontos.set(nome, (p = { chave: normalizar(nome), formas: variantes(nome).map((v) => ` ${v}`).join('\n') }))
  return p
}

// Nome do quiz em qualquer trecho; país só pelo começo da palavra ("oma" acha Omã, não Romênia).
export function buscar(resultados: ResultadoBusca[], texto: string): ResultadoBusca[] {
  const t = normalizar(texto)
  const achados = resultados.flatMap((r) => {
    // No nome, as palavras valem em qualquer ordem: "capitais brasil" acha "Brasil · Treino de capitais".
    if (t.split(' ').every((palavra) => pronto(r.nome).chave.includes(palavra))) return [r]
    const tem = (p: string) => pronto(p).formas.includes(` ${t}`)
    const nomes = [...(r.paises ?? []).filter(tem), ...(r.apelidos ?? []).filter(([a]) => tem(a)).map(([, nome]) => nome)]
    // Sem repetir grafias ("Califórnia" e "California") nem o nome do próprio quiz, que já está no botão.
    const vistos = new Set<string>()
    const achou = nomes.filter((n) => vistos.size < vistos.add(pronto(n).chave).size && n !== r.nome)
    return nomes.length ? [{ ...r, achou }] : []
  })
  // Por palavras soltas, "capitais estados unidos" também pegava os Emirados Árabes Unidos: vem antes quem tem o lugar escrito por inteiro.
  const doLugar = (r: ResultadoBusca) => (r.nome.includes(' · ') && ` ${t} `.includes(` ${pronto(r.nome.split(' · ')[0]).chave} `) ? 0 : 1)
  return achados.sort((a, b) => doLugar(a) - doLugar(b))
}
