import { NOMES_IDIOMAS } from '../i18n/idiomas'

const TEXTO = 'AÁÃBCÇDEÉFGHIJKLMNOPQRSTUVWXYZaáãbcçdeéfghijklmnopqrstuvwxyz0123456789 .,:%()?!←›'
// Peso, tamanho e fonte das telas a um toque do início, que a tela inicial ainda não usa.
const LETRAS: [font: string, texto?: string][] = [
  ['400 var(--texto-p) var(--fonte)'],
  ['400 22px var(--fonte)'],
  ['700 1.35rem var(--fonte-titulo)'],
  ['700 18px var(--fonte)'],
  ['700 var(--texto-g) var(--fonte)'],
  ['600 0.85rem var(--fonte)'],
  ['400 13px var(--fonte)'],
  ['700 13px var(--fonte)'],
  // Dentro do jogo e nas listas de quizzes.
  ['600 var(--texto-s) var(--fonte)'],
  ['400 20px var(--fonte)'],
  ['700 1.8rem var(--fonte)'],
  ['400 0.9rem var(--fonte)'],
  ['700 0.9rem var(--fonte)'],
  // O seletor de idioma mede os nomes de todos, alguns com letras de outra fonte.
  ['400 1rem var(--fonte)', Object.values(NOMES_IDIOMAS).join(' ')],
]

// O navegador prepara cada letra nova na primeira vez que ela aparece: num celular fraco, era metade do arranjo de cada tela aberta.
// Uma por folga. Ficam na página, invisíveis: sem elas, o navegador esquece o que preparou.
let caixa: HTMLElement | undefined
export const prepararLetras = LETRAS.map(([font, texto = TEXTO]) => {
  let pronta = false
  return async () => {
    if (pronta) return
    pronta = true
    await document.fonts?.ready
    if (!caixa) {
      caixa = document.createElement('div')
      caixa.setAttribute('aria-hidden', 'true')
      caixa.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;contain:strict;visibility:hidden;white-space:nowrap;pointer-events:none'
      document.body.append(caixa)
    }
    const amostra = document.createElement('div')
    amostra.style.font = font
    amostra.textContent = texto
    caixa.append(amostra)
    void amostra.offsetWidth
  }
})
