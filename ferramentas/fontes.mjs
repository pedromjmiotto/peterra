// Textos desenhados com fonte do aparelho, e não do jogo: o navegador procura a fonte na hora, e a tela para. CFG='{"idioma":"de"}' troca o idioma.
// Número no lugar do nome é a posição do botão na tela. TESTE=1 põe uma chave (🔑) no título, que o robô tem de achar.
// node ferramentas/fontes.mjs '[["Modo treino","Mapas"],["Modo estudo"]]'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
await c('DOM.enable'); await c('CSS.enable')
const vistos = new Map()
const olhar = async (onde) => {
  const raiz = (await c('DOM.getDocument', { depth: 0 })).result.root.nodeId
  await ev(`document.querySelectorAll('[data-f]').forEach(x=>x.removeAttribute('data-f'));document.querySelectorAll('body *').forEach(x=>{if(x.checkVisibility()&&[...x.childNodes].some(n=>n.nodeType===3&&n.data.trim()))x.dataset.f=''})`)
  const { nodeIds } = (await c('DOM.querySelectorAll', { nodeId: raiz, selector: '[data-f]' })).result
  const fontes = await Promise.all(nodeIds.map((nodeId) => c('CSS.getPlatformFontsForNode', { nodeId })))
  for (const [i, f] of fontes.entries()) for (const x of f.result?.fonts ?? []) if (!x.isCustomFont) {
    const html = (await c('DOM.getOuterHTML', { nodeId: nodeIds[i] })).result.outerHTML.replace(/<[^>]*>/g, '').slice(0, 60)
    const k = x.familyName + ' | ' + html
    if (!vistos.has(k)) vistos.set(k, onde)
  }
}
for (const cam of JSON.parse(process.argv[2])) {
  await c('Page.navigate', { url: URL_SITE }); await z(1800)
  if (process.env.TESTE) await ev(`document.querySelector('h1').append('🔑')`)
  await olhar('início')
  for (const p of cam) {
    const achar = typeof p === 'number' ? `[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&!x.disabled)[${p}]` : `b(${JSON.stringify(p)})`
    const ok = await ev(`for(let i=0;i<40&&!${achar};i++)await z(40);const x=${achar};x?.click();await z(700);return !!x`)
    if (!ok) { console.log('SEM', cam.join(' > '), p); break }
    await olhar(p)
  }
}
for (const [k, onde] of vistos) console.log(onde, '|', k)
console.log('fim', vistos.size)
await fim()
