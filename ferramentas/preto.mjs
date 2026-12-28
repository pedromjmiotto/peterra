// Filma a abertura de um quiz e diz os quadros em que o mapa fica preto ou some: node ferramentas/preto.mjs '[["Modo treino","Mapas",…,"Clicar"]]'
// Cada linha é uma mudança: ms depois do toque, % de preto puro e % de terra (verdes) na área do mapa.
import { writeFileSync } from 'node:fs'
import { c, ev, fim, ouvir, URL_SITE, z } from './robo.mjs'
const quadros = []
ouvir['Page.screencastFrame'] = (p) => { quadros.push({ t: p.metadata.timestamp * 1000, d: p.data }); void c('Page.screencastFrameAck', { sessionId: p.sessionId }) }
for (const cam of JSON.parse(process.argv[2])) {
  await c('Emulation.setCPUThrottlingRate', { rate: 1 })
  await c('Page.navigate', { url: URL_SITE })
  await z(1500)
  await c('Emulation.setCPUThrottlingRate', { rate: Number(process.env.LENTO ?? 4) })
  for (const p of cam) {
    if (p === cam.at(-1)) { quadros.length = 0; await c('Page.startScreencast', { format: 'png', everyNthFrame: 1 }) }
    for (let i = 0; i < 40; i++) {
      if (await ev(`const x=[...document.querySelectorAll('button,summary,[role=button]')].find(b=>b.offsetParent&&!b.disabled&&b.textContent.replace(/^[^\\p{L}\\d]+/u,'').startsWith(${JSON.stringify(p)}));if(!x)return false;x.scrollIntoView({block:'center'});x.click();return true`)) break
      await z(150)
    }
    if (p !== cam.at(-1)) await z(500)
  }
  await z(3500)
  await c('Page.stopScreencast')
  await c('Emulation.setCPUThrottlingRate', { rate: 1 })
  const t0 = quadros[0]?.t ?? 0
  let antes = ''
  let pretos = 0
  console.log(cam.at(-2), quadros.length, 'quadros')
  for (const [n, q] of quadros.entries()) {
    const [preto, terra] = await ev(`const i=new Image();i.src='data:image/png;base64,${q.d}';await i.decode();const k=document.createElement('canvas');k.width=90;k.height=100;const g=k.getContext('2d');g.drawImage(i,0,i.height*.15,i.width,i.height*.6,0,0,90,100);const d=g.getImageData(0,0,90,100).data;let p=0,t=0;for(let j=0;j<d.length;j+=4){if(d[j]+d[j+1]+d[j+2]<12)p++;if(d[j+1]>d[j]+20&&d[j+1]>d[j+2]+15)t++}return [Math.round(p/90),Math.round(t/90)]`)
    if (preto > 20) pretos++
    const agora = `${preto}% preto, ${terra}% terra`
    if (agora !== antes) console.log(`  ${Math.round(q.t - t0)} ms: ${agora}`)
    if (process.env.FOTOS) writeFileSync(`${process.env.FOTOS}${String(n).padStart(3, '0')}.png`, Buffer.from(q.d, 'base64'))
    antes = agora
  }
  console.log('  quadros pretos:', pretos)
}
await fim()
