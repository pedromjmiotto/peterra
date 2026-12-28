import { c, ev, fim, URL_SITE, z } from './robo.mjs'
// Uso: LIMITE=170 SITE=dist node ferramentas/ilhas-tapadas.mjs 390 800 0 3 [primeira] [países, por vírgula]
// (quizzes 0, 3, 6... de cada três; "primeira": só a parte 1 de cada lugar). Lista as ilhas 40% ou mais escondidas ao abrir.
const [w, h, resto, de, modo, so] = process.argv.slice(2)
await c('Emulation.setDeviceMetricsOverride', { width: +w, height: +h, deviceScaleFactor: 1, mobile: true })
const BOTOES = `const botao=async(t)=>{for(let i=0;i<100;i++){const e=typeof t==='string'?[...document.querySelectorAll('button')].find(x=>x.offsetParent&&(x.innerText.trim().startsWith(t))):t();if(e){e.click();await z(90);return}await z(40)}throw Error('sem '+t)};`
const inicio = async () => { await c('Page.navigate', { url: URL_SITE }); await z(250); await ev(BOTOES + "for(const p of ['Modo treino','Mapas','Ilhas do mundo'])await botao(p);let q=0,v=-1;for(let i=0,k=0;i<80&&k<5;i++){v=q;await z(60);q=document.querySelectorAll('.grade-paises button').length;k=q&&q===v?k+1:0}") }
const paisN = (k) => `await botao(()=>[...document.querySelectorAll('.grade-paises button')][${k}]);for(let i=0;i<60&&!document.querySelector('.ilhas-lugares,.ilhas-partes,.ilhas-modo');i++)await z(40);`
await inicio()
const paises = JSON.parse(await ev("return JSON.stringify([...document.querySelectorAll('.grade-paises button')].map(x=>x.innerText.split('\\n')[0].replace(/\\d+\\/\\d+$/,'')))"))
console.log(paises.length, 'países', process.env.VER ? JSON.stringify(paises) : '')
const t0 = Date.now()
let n = 0, feitos = 0
for (const [k, pais] of paises.entries()) {
  if (so && !so.split(',').includes(pais)) continue
  await inicio()
  const lugares = +await ev(BOTOES + paisN(k) + "return document.querySelectorAll('.ilhas-lugares button').length")
  if (process.env.VER) console.log(pais, k, lugares)
  for (let l = 0; l < Math.max(1, lugares); l++) {
    let partes = 1
    for (let p = 0; p < (modo === 'primeira' ? 1 : partes); p++) {
      const meu = n++ % +de === +resto
      if (!meu && (p || modo === 'primeira')) continue
      if (Date.now() - t0 > (+(process.env.LIMITE ?? 55) - 9) * 1000) { console.log('PAROU em', pais, l, p); await fim(); process.exit() }
      try {
        await inicio()
        const r = JSON.parse(await ev(BOTOES + paisN(k) + (lugares ? `await botao(()=>document.querySelectorAll('.ilhas-lugares button')[${l}]);for(let i=0;i<60&&!document.querySelector('.ilhas-partes,.ilhas-modo');i++)await z(40);` : '') + `const partes=document.querySelectorAll('.ilhas-partes button').length||1,lugar=document.querySelector('h1,h2')?.textContent;if(${!meu})return JSON.stringify({partes});
if(document.querySelector('.ilhas-partes'))await botao(()=>document.querySelectorAll('.ilhas-partes button')[${p}]);await botao('Clicar');for(let i=0;i<100&&!document.querySelector('.jogo-tela path.regiao[data-id]');i++)await z(40);await z(500);
const C=['.geomap-zoom','.mini-mapa','.escala-mapa','.clicar-alvo','.jogo-voltar','.clicar-barra'].flatMap(q=>{const e=document.querySelector(q);if(!e||getComputedStyle(e).visibility==='hidden')return[];const b=e.getBoundingClientRect();return b.width?[[q,b]]:[]});
const por={};for(const e of document.querySelectorAll('.jogo-tela path.regiao[data-id]')){const b=e.getBoundingClientRect(),m=e.getScreenCTM().inverse(),o=por[e.dataset.id]??={t:0,f:0,q:new Set(),px:0};o.px=Math.max(o.px,b.width,b.height);for(let i=0;i<9;i++)for(let j=0;j<9;j++){const x=b.left+(i+.5)*b.width/9,y=b.top+(j+.5)*b.height/9;if(!e.isPointInFill(new DOMPoint(x,y).matrixTransform(m)))continue;o.t++;const d=x<0||y<0||x>innerWidth||y>innerHeight?'fora':C.find(([,B])=>x>B.left&&x<B.right&&y>B.top&&y<B.bottom)?.[0];if(d){o.f++;o.q.add(d)}}}
const v=Object.entries(por);return JSON.stringify({partes,lugar,n:v.length,ruins:v.filter(([,o])=>o.t&&o.f/o.t>=.4).map(([id,o])=>id+' '+Math.round(100*o.f/o.t)+'% '+Math.round(o.px)+'px '+[...o.q].join('+')),mini:v.filter(([,o])=>o.px<4).length})`))
        partes = r.partes
        if (!meu) continue
        feitos++
        if (r.ruins.length || r.mini) console.log(`${pais} / ${r.lugar} / parte ${p + 1} (${r.n}): ${r.ruins.join('; ')}${r.mini ? ` | menores que 4 px: ${r.mini}` : ''}`)
      } catch (e) { console.log(pais, l, p, 'ERRO', String(e).slice(0, 120)) }
    }
  }
}
console.log(`${w}x${h} parte ${resto}/${de}: ${feitos} quizzes abertos`)
await fim()
