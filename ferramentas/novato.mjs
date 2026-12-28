// Jogador novo: abre o app sem nada salvo e segue os passos. SITE=pasta node ferramentas/novato.mjs '["Continuar","@boasvindas","?"]'
// Passos: texto do botão; '#x,y' toque; '~ms' espera; '@nome' foto em capturas/robo/n<nome>.png; '?' lista os botões; '!código' roda na página.
import { writeFileSync } from 'node:fs'
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
await c('Emulation.setDeviceMetricsOverride', { width: +(process.env.W ?? 390), height: 800, deviceScaleFactor: 1.5, mobile: true })
for (const i of ['1', '2']) await c('Page.removeScriptToEvaluateOnNewDocument', { identifier: i })
await c('Network.clearBrowserCache'); await ev('localStorage.clear();sessionStorage.clear()'); await c('Page.navigate', { url: URL_SITE }); await z(1800)
for (const p of JSON.parse(process.argv[2])) try {
  if (p[0] === '@') writeFileSync(`capturas/robo/n${p.slice(1)}.png`, Buffer.from((await c('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'))
  else if (p[0] === '~') await z(+p.slice(1))
  else if (p[0] === '#') { const [x, y] = p.slice(1).split(',').map(Number); await c('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] }); await c('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await z(500) }
  else if (p[0] === '?') console.log(await ev(`return [...document.querySelectorAll('button')].filter(x=>x.offsetParent).map(x=>(x.innerText||x.ariaLabel||'').replace(/\\s+/g,' ').slice(0,40)).join(' | ')`))
  else if (p[0] === '!') console.log(JSON.stringify(await ev(p.slice(1))))
  else { console.log(p, await ev(`const z=(m)=>new Promise(r=>setTimeout(r,m));const a=()=>[...document.querySelectorAll('button')].filter(x=>x.offsetParent).find(x=>(x.innerText||x.ariaLabel||'').trim().startsWith(${JSON.stringify(p)}));for(let i=0;i<40&&!a();i++)await z(50);if(!a())return 'SEM';a().click();return 'ok'`)); await z(700) }
} catch (e) { console.log(p, e.message) }
await fim()
