// Palavras partidas no meio e textos que saem da caixa, tela por tela, descendo pelos botões pela ordem (serve em qualquer idioma).
// BASE: telas de partida, como [[1,0]]. SITE=... L=320 CFG='{"modoComplexo":true,"idioma":"de"}' node ferramentas/quebras.mjs [profundidade] [máximo de botões por tela]
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
const [fundo = 2, maximo = 8] = process.argv.slice(2).map(Number)
await c('Emulation.setDeviceMetricsOverride', { width: +(process.env.L ?? 320), height: 780, deviceScaleFactor: 2, mobile: true })
await c('Page.addScriptToEvaluateOnNewDocument', { source: `window.bs=()=>[...document.querySelectorAll('#root button')].filter(x=>x.offsetParent&&!x.disabled&&!x.classList.contains('botao-voltar')&&!x.closest('.geomap,.geomap-zoom,dialog'));
window.ver=()=>{const R=document.createRange(),r=new Set(),w=document.createTreeWalker(document.querySelector('#root'),4);let t;while(t=w.nextNode()){const p=t.parentElement;if(!p.offsetParent||p.closest('svg,option,[aria-hidden=true]')||/[\\u0E00-\\u0E7F\\u1000-\\u109F\\u3000-\\u9FFF\\uAC00-\\uD7AF]/.test(t.data))continue;for(const m of t.data.matchAll(/[^\\s\\-–·/]+/g)){R.setStart(t,m.index);R.setEnd(t,m.index+m[0].length);const q=[...R.getClientRects()].filter(x=>x.width);if(!q.length)continue;const d=p.closest('button')?.className||p.className;if(new Set(q.map(x=>Math.round(x.top))).size>1)r.add('PARTE '+m[0]+' ['+p.tagName+' '+d+']');else if((q[0].right>innerWidth+1||q[0].left<-1)&&!p.closest('.abas,[class*=rola]')&&getComputedStyle(p).textOverflow!=='ellipsis')r.add('SAI '+m[0]+' ['+p.tagName+' '+d+']')}}if(document.documentElement.scrollWidth>innerWidth+1)r.add('PÁGINA LARGA '+document.documentElement.scrollWidth);return [...r]}` })
const vistos = new Set(), abrir = async (cam) => {
  await c('Page.navigate', { url: URL_SITE }); await z(500)
  return ev(`for(let i=0;i<50&&!bs().length;i++)await z(40);for(const k of ${JSON.stringify(cam)}){const n=bs()[k];if(!n)return ['?',0,[]];n.click();await z(380)}await z(150);return [document.querySelector('#root h1')?.textContent??'',bs().length,ver()]`)
}
let fila = JSON.parse(process.env.BASE ?? '[[]]'), telas = 0
for (let nivel = 0; nivel <= fundo; nivel++) {
  const proxima = []
  for (const cam of fila) {
    const [titulo, n, achados] = await abrir(cam)
    telas++
    for (const a of achados) if (!vistos.has(a)) { vistos.add(a); console.log(titulo, cam.join('.'), a) }
    if (nivel < fundo) for (let k = 0; k < Math.min(n, maximo); k++) proxima.push([...cam, k])
  }
  fila = proxima
}
console.log('telas', telas, 'achados', vistos.size)
await fim()
