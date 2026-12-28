import { useLayoutEffect, useMemo, useState } from 'react'

const ESPACO = 8
const MINIMO = 130
// Bandeira, espaços e bordas do botão: o que sobra é do nome.
const FORA_DO_NOME = 34 + ESPACO * 3 + 3
// Uma palavra pode encolher até esta letra, em px, para caber; se precisar de mais, a lista toda fica com um por linha.
const MENOR_LETRA = 11.5
// Escritas que quebram em qualquer letra: a palavra sempre cabe.
const QUEBRA_LIVRE = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Thai}\p{Script=Myanmar}]/u

let caneta: CanvasRenderingContext2D | null | undefined
// Largura de um texto sem pôr na página. Sem canvas (testes), nada: tudo cabe.
export function medidor(fonte: string): ((texto: string) => number) | undefined {
  caneta ??= document.createElement('canvas').getContext('2d')
  if (!caneta) return
  caneta.font = fonte
  return (texto) => caneta!.measureText(texto).width
}

export function maiorPalavra(nome: string, medir: (palavra: string) => number): number {
  return Math.max(0, ...nome.split(/\s+|(?<=-)/).map((p) => (QUEBRA_LIVRE.test(p) ? 0 : medir(p))))
}

export const encolher = (largura: number, cabe: number) => (largura > cabe ? cabe / largura : 1)

// Dois por linha quando os nomes cabem, medidos com a letra e o tamanho que a pessoa usa. Devolve o quanto cada nome precisa encolher.
export function useDuasColunas(nomes: string[], foraDoNome = FORA_DO_NOME) {
  const [grade, setGrade] = useState<HTMLElement | null>(null)
  const [tela, setTela] = useState<{ largura: number; fonte: string }>()
  useLayoutEffect(() => {
    if (!grade || typeof ResizeObserver === 'undefined') return
    const ver = () => {
      const { fontSize, fontFamily } = getComputedStyle(grade)
      setTela({ largura: grade.clientWidth, fonte: `${fontSize} ${fontFamily}` })
    }
    ver()
    const olho = new ResizeObserver(ver)
    olho.observe(grade)
    return () => olho.disconnect()
  }, [grade])
  const chave = nomes.join('|')
  const medida = useMemo(() => {
    const larguras = new Map<string, number>()
    const medir = tela && medidor(tela.fonte)
    if (!medir) return { larguras, umaColuna: false, cabe: Infinity }
    for (const n of chave.split('|')) larguras.set(n, maiorPalavra(n, medir))
    // A mesma conta do auto-fill de .grade-paises.
    const colunas = Math.max(1, Math.floor((tela.largura + ESPACO) / (Math.max(MINIMO, tela.largura * 0.22) + ESPACO)))
    const cabe = (tela.largura - ESPACO * (colunas - 1)) / colunas - foraDoNome
    const umaColuna = encolher(Math.max(...larguras.values()), cabe) * parseFloat(tela.fonte) < MENOR_LETRA
    return { larguras, umaColuna, cabe: umaColuna ? tela.largura - foraDoNome : cabe }
  }, [tela, chave, foraDoNome])
  return { grade: setGrade, umaColuna: medida.umaColuna, escala: (nome: string) => encolher(medida.larguras.get(nome) ?? 0, medida.cabe) }
}
