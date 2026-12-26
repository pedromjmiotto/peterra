import { writeFileSync } from 'node:fs'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
// Texto cortado, fora da tela ou partido no meio, e botão menor que 36 px, em cada tela a que os botões levam. "(hifen)" é divisão certa.
// Uso: CFG='{"modoComplexo":true,"tamanhoTexto":"grande","idioma":"de"}' W=320 SITE=dist LIMITE=80 node ferramentas/textos.mjs. DE='[[3,4]]' começa pelo 4º botão e depois pelo 5º; PROF: quantos toques de fundo; SEG: tempo; VER=1 lista as telas.
const W=+(process.env.W??320),lg=JSON.parse(process.env.CFG).idioma,PROF=+(process.env.PROF??3),t0=Date.now(),MAX=+(process.env.SEG??60)*1000
await c('Emulation.setDeviceMetricsOverride',{width:W,height:640,deviceScaleFactor:1,mobile:true})
const OLHA=`const V=[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&!x.disabled);const P=[];const r=document.documentElement;if(r.scrollWidth>innerWidth+1)P.push('PAGINA LARGA '+r.scrollWidth);
const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){const e=n.parentElement;if(!n.data.trim()||!e.offsetParent&&e.tagName!=='text'||e.closest('svg,script,style,select'))continue;const s=getComputedStyle(e);if(s.visibility==='hidden'||+s.opacity===0)continue;const R=document.createRange();R.selectNodeContents(n);const q=R.getBoundingClientRect();if(q.width<2||q.height<2)continue;const t=n.data.trim().slice(0,40);let rol=0,cl=0;for(let a=e;a&&a!==document.body;a=a.parentElement){const o=getComputedStyle(a),b=a.getBoundingClientRect();if(/auto|scroll/.test(o.overflowX)){rol=1;break}if(b.width<=2)rol=1;if(/hidden|clip/.test(o.overflowX)&&(q.right>b.right+2||q.left<b.left-2))cl=1;if(/hidden|clip/.test(o.overflowY)&&(q.bottom>b.bottom+3||q.top<b.top-3))cl=1}
if(rol)continue;if(cl)P.push('CORTADO '+t);if(q.right>innerWidth+1||q.left<-1)P.push('FORA '+t);
let m;const re=/[^\\s\\-\\u00ad\\/·–—]{4,}/g;while(m=re.exec(n.data)){R.setStart(n,m.index);R.setEnd(n,m.index+m[0].length);const y=new Set([...R.getClientRects()].map(x=>Math.round(x.top)));if(y.size>1)P.push('PARTIDA '+m[0]+(s.hyphens==='auto'?' (hifen)':''))}}
for(const x of V){const b=x.getBoundingClientRect();if(b.height<36||b.width<36)P.push('PEQUENO '+Math.round(b.width)+'x'+Math.round(b.height)+' '+(x.getAttribute('aria-label')||x.textContent).trim().slice(0,30))}
return JSON.stringify({P:[...new Set(P)],B:V.map(x=>(x.getAttribute('aria-label')||x.textContent).trim().slice(0,30)),T:(document.querySelector('h1')?.textContent||'')+V.length})`
const vistos=new Set(),fila=JSON.parse(process.env.DE??'[[]]'),probs={};let telas=0,k=0
while(fila.length&&Date.now()-t0<MAX){const cam=fila.shift();await c('Page.navigate',{url:URL_SITE});await z(420)
let ok=await ev(`for(const i of ${JSON.stringify(cam)}){const V=[...document.querySelectorAll('button')].filter(x=>x.offsetParent&&!x.disabled);if(!V[i])return 0;V[i].click();await new Promise(r=>setTimeout(r,330))}return 1`).catch(()=>0);if(!ok)continue
const o=JSON.parse(await ev(OLHA));if(vistos.has(o.T+o.B.slice(0,6)))continue;vistos.add(o.T+o.B.slice(0,6));telas++
const novos=o.P.filter(p=>!probs[p]);for(const p of novos)probs[p]=cam.join('.')+' '+o.T;if(novos.length&&k<12)writeFileSync(`capturas/robo/k-${lg}${k++}.png`,Buffer.from((await c('Page.captureScreenshot',{format:'png'})).result.data,'base64'))
if(cam.length<PROF){const s=o.B.map((_,i)=>i).filter(i=>!/^(←|Zur|Voltar|Back|Terug|Vissza|Rudi)/.test(o.B[i]));const n=cam.length===0?s:cam.length===1?s.slice(0,16):s.filter((_,i)=>i%5===1).slice(0,4);for(const i of n)fila.push([...cam,i])}}
console.log('==',lg,W,telas,'telas, sobraram',fila.length,process.env.VER?[...vistos].map(x=>x.slice(0,24)).join(' ; '):'');const g={};for(const [p,o] of Object.entries(probs))(g[o]??=[]).push(p);for(const o in g)console.log(o,'|',g[o].slice(0,7).join('; '),g[o].length>7?'+'+(g[o].length-7):'')
await fim()
