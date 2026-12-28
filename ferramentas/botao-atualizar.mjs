// O botão "Nova versão disponível": abre o site de uma pasta antiga, troca pela nova, espera o botão e toca nele. LIMITE=100 node ferramentas/botao-atualizar.mjs <pasta antiga> [pasta nova]
import http from 'node:http'
import { readFileSync, existsSync, writeFileSync } from 'node:fs'
import { extname } from 'node:path'
import { c, ev, fim, z } from './robo.mjs'
const [velha, nova = 'dist'] = process.argv.slice(2)
let raiz = velha
const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webp': 'image/webp' }
const s = http.createServer((q, r) => { const p = raiz + decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html'); if (!existsSync(p)) { r.writeHead(404); return r.end() } r.writeHead(200, { 'content-type': T[extname(p)] ?? 'application/octet-stream', 'cache-control': 'no-cache' }); r.end(readFileSync(p)) }).listen(4871)
const U = 'http://localhost:4871/'
// shortcut: só acha versões 0.x; trocar o 0 quando sair a 1.0.0
const versao = () => ev(`const j=[...document.scripts].map(s=>s.src).find(s=>s.includes('index-'));const t=await (await fetch(j)).text();return (t.match(/(?<=")0\\.\\d+\\.\\d+(?=")/)||[])[0]`)
const botao = () => ev(`const b=[...document.querySelectorAll('button')].find(x=>/nova vers|atualizar/i.test(x.textContent));return b?b.textContent:null`)
await c('Network.enable'); await c('Network.setBypassServiceWorker', { bypass: false })
await c('Emulation.setDeviceMetricsOverride', { width: 390, height: 800, deviceScaleFactor: 1.5, mobile: true })
await c('Page.navigate', { url: U }); await z(3000)
console.log('antiga', await ev(`return await Promise.race([navigator.serviceWorker.ready.then(r=>r.active.state),new Promise(r=>setTimeout(()=>r('nao'),40000))])`), await versao(), 'botão:', await botao())
await z(2000); raiz = nova
await c('Page.navigate', { url: U }); let b; for (let i = 0; i < 50 && !b; i++) { await z(1000); b = await botao() }
console.log('depois', await versao(), 'botão:', b)
writeFileSync('capturas/robo/botao.png', Buffer.from((await c('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'))
await ev(`[...document.querySelectorAll('button')].find(x=>/nova vers|atualizar/i.test(x.textContent))?.click();return 1`); await z(6000)
console.log('tocado', await versao(), 'botão:', await botao())
s.close(); await fim()
