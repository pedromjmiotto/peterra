import { nomesDe } from '../i18n/idiomas'
import { IDIOMA, TEXTOS } from '../textos'

const TEXTO = 'AÁÃBCÇDEÉFGHIJKLMNOPQRSTUVWXYZaáãbcçdeéfghijklmnopqrstuvwxyz0123456789 .,:%()?!←→✓○›'
// Peso, tamanho e fonte das telas a um toque do início, que a tela inicial ainda não usa.
const LETRAS = [
  '400 var(--texto-p) var(--fonte)',
  '400 22px var(--fonte)',
  '700 1.35rem var(--fonte-titulo)',
  '700 18px var(--fonte)',
  '700 var(--texto-g) var(--fonte)',
  '600 0.85rem var(--fonte)',
  '400 13px var(--fonte)',
  '700 13px var(--fonte)',
  // Dentro do jogo e nas listas de quizzes.
  '600 var(--texto-s) var(--fonte)',
  '400 20px var(--fonte)',
  '700 1.8rem var(--fonte)',
  '400 0.9rem var(--fonte)',
  '700 0.9rem var(--fonte)',
  '400 1rem var(--fonte)',
]

// O navegador prepara cada letra nova na primeira vez que ela aparece: num celular fraco, era metade do arranjo de cada tela aberta.
// Uma por folga. Ficam na página, invisíveis: sem elas, o navegador esquece o que preparou.
let caixa: HTMLElement | undefined
async function mostrar(font: string, texto: string) {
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

export const prepararLetras = LETRAS.map((font) => {
  let pronta = false
  return async () => {
    if (pronta) return
    pronta = true
    await mostrar(font, TEXTO)
  }
})

// As letras próprias do idioma (ő, ş, ế, 漢): cada arquivo delas que chegava com a tela já aberta fazia o navegador arranjar a tela toda de novo.
const POR_VEZ = 20
const prontos = new Set<string>()
export function letrasDoIdioma() {
  if (prontos.has(IDIOMA)) return []
  prontos.add(IDIOMA)
  const letras = [...new Set(JSON.stringify([TEXTOS, nomesDe()?.paises]))].filter((l) => l > '\u007f')
  const pedacos = Array.from({ length: Math.ceil(letras.length / POR_VEZ) }, (_, i) => letras.slice(i * POR_VEZ, (i + 1) * POR_VEZ).join(''))
  const fontes = ['400 1rem var(--fonte)', '700 1rem var(--fonte)', '700 1.35rem var(--fonte-titulo)']
  // Japonês, coreano e chinês têm um arquivo só para os três jeitos, e centenas de letras.
  return pedacos.flatMap((p) => (letras.length > 200 ? fontes.slice(0, 1) : fontes).map((font) => () => mostrar(font, p)))
}
