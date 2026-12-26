// O que roda nos blocos longos (em ms) depois do último toque, por função, 4x mais lento. Use um build com nomes (--minify false).
// SITE=capturas/robo/est node ferramentas/blocos.mjs '["Modo treino","Mapas"]' [segundos] [mínimo em ms]
import { c, ev, fim, URL_SITE, z } from './robo.mjs'
const cam = JSON.parse(process.argv[2]), seg = Number(process.argv[3] ?? 5), minimo = Number(process.argv[4] ?? 32)
await c('Emulation.setDeviceMetricsOverride', { width: 411, height: 870, deviceScaleFactor: 2.6, mobile: true })
await c('Page.navigate', { url: URL_SITE })
await z(2500)
for (const p of cam.slice(0, -1)) await ev(`b(${JSON.stringify(p)}).click();await z(500)`)
await c('Emulation.setCPUThrottlingRate', { rate: 4 })
await z(300)
await c('Profiler.enable')
await c('Profiler.setSamplingInterval', { interval: 500 })
await c('Profiler.start')
await ev(`b(${JSON.stringify(cam.at(-1))}).click();await z(${seg * 1000})`)
const { profile } = (await c('Profiler.stop')).result
const nos = new Map(profile.nodes.map((n) => [n.id, n])), pai = new Map(profile.nodes.flatMap((n) => (n.children ?? []).map((f) => [f, n.id])))
let t = 0, bloco = null
const blocos = []
profile.samples.forEach((id, i) => {
  t += profile.timeDeltas[i] / 1000
  const ms = (profile.timeDeltas[i + 1] ?? 0) / 1000
  if (nos.get(id).callFrame.functionName === '(idle)') return void (bloco = null)
  if (!bloco) blocos.push((bloco = { t, ms: 0, total: {} }))
  bloco.ms += ms
  const vistas = new Set()
  for (let x = id; x; x = pai.get(x)) vistas.add(nos.get(x).callFrame.functionName || 'linha ' + nos.get(x).callFrame.lineNumber)
  for (const v of vistas) bloco.total[v] = (bloco.total[v] ?? 0) + ms
})
for (const b of blocos.filter((x) => x.ms > minimo)) console.log(Math.round(b.t), 'dura', Math.round(b.ms), Object.entries(b.total).filter(([k]) => k !== '(root)').sort((x, y) => y[1] - x[1]).slice(0, Number(process.env.LINHAS ?? 14)).map(([k, v]) => Math.round(v) + ' ' + k).join(' | '))
await fim()
