import { useContext, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { AbrirAjudaContext } from './AbrirAjuda'
import { focar } from './focar'
import { alternarFavorito, lerFavoritos } from '../game/favoritos'
import { TEXTOS } from '../textos'
import { encolher, maiorPalavra, medidor } from './useDuasColunas'

function Coracao({ id }: { id: string }) {
  const [marcado, setMarcado] = useState(() => lerFavoritos().includes(id))
  return (
    <button type="button" className="botao-voltar botao-favorito" aria-pressed={marcado} aria-label={TEXTOS.favoritar} title={TEXTOS.favoritar} onClick={() => setMarcado(alternarFavorito(id))}>
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
        <path d="M12 20.5C5.5 16 3 12.5 3 9a4.8 4.8 0 0 1 9-2.3A4.8 4.8 0 0 1 21 9c0 3.5-2.5 7-9 11.5z" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

// Largura da tela, lida só quando muda: ler `innerWidth` obriga o navegador a arrumar a página na hora (uns 7 ms por tela aberta, 4x mais lento).
let larguraDaTela = 0
const lerLargura = () => { larguraDaTela = window.innerWidth }

// A letra do título só muda com a largura da tela, o idioma e os ajustes: lê uma vez, porque ler obriga o navegador a refazer a conta dos estilos.
const letras = new Map<string, { fonte: string; tamanho: number }>()
function letraDoTitulo(h1: HTMLElement) {
  const { dataset, lang } = document.documentElement
  const chave = [larguraDaTela, lang, dataset.texto, dataset.fonte].join()
  let letra = letras.get(chave)
  if (!letra) {
    const { fontWeight, fontSize, fontFamily } = getComputedStyle(h1)
    letras.set(chave, (letra = { fonte: `${fontWeight} ${fontSize} ${fontFamily}`, tamanho: parseFloat(fontSize) }))
  }
  return letra
}

// A palavra mais larga do título cabe inteira: encolhe um pouco ou, se faltar mais, toma o lugar do ícone, que é só enfeite.
function ajustarTitulo(faixa: HTMLElement) {
  const h1 = faixa.querySelector('h1')!
  faixa.classList.remove('sem-icone')
  if (h1.style.fontSize) h1.style.fontSize = ''
  if (larguraDaTela > 480) return
  const { fonte, tamanho } = letraDoTitulo(h1)
  const medir = medidor(fonte)
  if (!medir) return
  const palavra = maiorPalavra(h1.textContent, medir) + 1
  // Quase todo título cabe: só os que podem não caber pagam a medida da página.
  if (palavra < larguraDaTela - 230) return
  const escala = () => {
    const { paddingInlineStart, paddingInlineEnd, columnGap } = getComputedStyle(faixa)
    const outros = [...faixa.children].filter((x) => x !== h1).map((x) => (x as HTMLElement).offsetWidth).filter(Boolean)
    return encolher(palavra, faixa.clientWidth - parseFloat(paddingInlineStart) - parseFloat(paddingInlineEnd) - outros.reduce((s, l) => s + l + parseFloat(columnGap), 0))
  }
  let e = escala()
  if (e < 0.85) {
    faixa.classList.add('sem-icone')
    e = escala()
  }
  if (e < 1) h1.style.fontSize = `${Math.max(e, 0.6) * tamanho}px`
}

// favorito: id do quiz, nas telas que têm o coração.
// Cabeçalho de tela: faixa azul-marinho com ícone, título e, se houver, o botão de voltar.
// botao: o que vai no lugar da seta (menu de pausa).
// ajuda: mostra o ? no canto superior direito (telas de escolha de quiz).
export function CabecalhoTela({ titulo, icone, favorito, onVoltar, botao, ajuda }: { titulo: string; favorito?: string; icone?: ReactNode; onVoltar?: () => void; botao?: ReactNode; ajuda?: boolean }) {
  const abrirAjuda = useContext(AbrirAjudaContext)
  // O coração e o ícone podem entrar depois, com o mesmo título.
  const comIcone = !!icone
  const faixa = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const ajustar = () => ajustarTitulo(faixa.current!)
    const aoMudar = () => { lerLargura(); ajustar() }
    // A tela pode ter mudado de tamanho enquanto não havia cabeçalho (num jogo).
    if (!larguraDaTela) { lerLargura(); window.addEventListener('resize', lerLargura) }
    ajustar()
    window.addEventListener('resize', aoMudar)
    return () => window.removeEventListener('resize', aoMudar)
  }, [titulo, favorito, comIcone])
  return (
    <header ref={faixa} className={ajuda ? 'hero hero-compacto com-ajuda' : 'hero hero-compacto'}>
      {botao}
      {ajuda && (
        <button type="button" className="botao-ajuda-canto" aria-label={TEXTOS.ajuda.botao} title={TEXTOS.ajuda.botao} onClick={abrirAjuda}>?</button>
      )}
      {onVoltar && (
        <button type="button" className="botao-voltar" onClick={onVoltar} aria-label={TEXTOS.voltar}>
          ←
        </button>
      )}
      {icone && (
        <span className="icone-cabecalho" aria-hidden="true">
          {icone}
        </span>
      )}
      {/* O foco vai para o título ao trocar de tela: quem usa teclado ou leitor de tela não volta para o começo. */}
      <h1 ref={focar} tabIndex={-1}>{titulo}</h1>
      {favorito && <Coracao key={favorito} id={favorito} />}
    </header>
  )
}
