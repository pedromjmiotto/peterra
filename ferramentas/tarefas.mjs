// As tarefas longas depois do último toque do caminho (4x mais lento) e o que cada uma fez, em ms: node ferramentas/tarefas.mjs '["Modo treino"]' [mínimo em ms]
import { c, ev, fim, ouvir, URL_SITE, z } from './robo.mjs'
const cam = JSON.parse(process.argv[2]), minimo = Number(process.argv[3] ?? 12)
await c('Emulation.setDeviceMetricsOverride', { width: 411, height: 870, deviceScaleFactor: 2.6, mobile: true })
await c('Page.navigate', { url: URL_SITE })
await z(2500)
await ev(`for(const p of ${JSON.stringify(cam.slice(0, -1))}){for(let i=0;i<100&&!b(p);i++)await z(40);b(p).click();await z(400)}await z(900)`)
await c('Emulation.setCPUThrottlingRate', { rate: 4 })
await z(400)
const E = []
let acabou
ouvir['Tracing.dataCollected'] = (p) => E.push(...p.value)
const fimTraco = new Promise((r) => (acabou = r))
ouvir['Tracing.tracingComplete'] = () => acabou()
await c('Tracing.start', { transferMode: 'ReportEvents', traceConfig: { includedCategories: ['toplevel', 'devtools.timeline', 'v8', 'disabled-by-default-devtools.timeline', 'disabled-by-default-v8.compile'] } })
await ev(`performance.mark('toque');b(${JSON.stringify(cam.at(-1))}).click();await z(1500)`)
await c('Tracing.end')
await fimTraco
const X = E.filter((e) => e.ph === 'X' && e.dur > 300)
const doApp = X.find((e) => e.name === 'EvaluateScript' || e.name === 'FunctionCall' || e.name === 'UpdateLayoutTree')
const meus = X.filter((e) => e.pid === doApp.pid && e.tid === doApp.tid).sort((a, b) => a.ts - b.ts || b.dur - a.dur)
const t0 = meus[0].ts
for (const t of meus.filter((e) => e.name === 'ThreadControllerImpl::RunTask' && e.dur > minimo * 1000)) {
  const dentro = meus.filter((e) => e !== t && e.ts >= t.ts && e.ts + e.dur <= t.ts + t.dur && e.dur > 900 && !/RunTask|mojo|v8.callFunction|SimpleWatcher/.test(e.name))
  console.log(Math.round((t.ts - t0) / 1000), 'dura', Math.round(t.dur / 1000), dentro.slice(0, 14).map((e) => `${(e.dur / 1000).toFixed(1)} ${e.name} ${(e.args.data?.url ?? e.args.fileName ?? e.args.data?.functionName ?? '').split('/').at(-1)}`).join(' | '))
}
await fim()
