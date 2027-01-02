// Refaz as fotos das explicações dos Ajustes (src/assets/explica). Rodar depois de `npm run build`: LIMITE=600 node ferramentas/explicacoes-fotos.mjs
const { c, ev, fim, z, URL_SITE } = await import('./robo.mjs')
const { writeFileSync } = await import('node:fs')
await c('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true })
await c('Page.addScriptToEvaluateOnNewDocument', { source: `if(sessionStorage.cfg)localStorage.setItem('seterra:config',sessionStorage.cfg)` })

const clica = async (t) => { await ev(`const l=[...document.querySelectorAll('button')].filter(x=>x.checkVisibility());const b=l.find(x=>x.textContent.trim().startsWith(${JSON.stringify(t)}));if(!b)throw Error('sem botão '+${JSON.stringify(t)});b.click()`); await z(900) }
const CENTRAL = ['Modo treino', 'Américas', 'Países', 'América Central', 'Jogar:']
const SUL = ['Modo treino', 'Américas', 'Países', 'América do Sul', 'Jogar:']
const EUROPA = ['Modo treino', 'Europa', 'Países', 'Europa · continente', 'Jogar:']
// Recortes na tela de 390 × 844, todos 3:2 (menos a barra do relógio).
const MAPA = [10, 450, 320, 213], DE_PERTO = [140, 280, 120, 80], ANDES = [60, 300, 270, 180], INICIO = [0, 0, 390, 260], BARRA = [60, 0, 330, 44]

async function foto(nome, cfg, caminho, [x, y, width, height]) {
  await ev(`sessionStorage.cfg=${JSON.stringify(JSON.stringify({ idioma: 'pt', tema: 'claro', ...cfg }))}`)
  await c('Page.navigate', { url: URL_SITE })
  await z(1500)
  for (const t of caminho) await clica(t)
  await z(1800)
  const r = await c('Page.captureScreenshot', { format: 'webp', quality: 70, clip: { x, y, width, height, scale: 240 / width } })
  writeFileSync(`src/assets/explica/${nome}.webp`, Buffer.from(r.result.data, 'base64'))
  console.log(nome)
}

// [ajuste, campo da configuração, valores na ordem das opções, caminho, recorte]
const FOTOS = [
  ['dificuldade', 'dificuldade', ['fronteiras', 'sem-pistas'], CENTRAL, MAPA],
  ['tons', 'tons', [true, false], CENTRAL, MAPA],
  ['contraste', 'contraste', [true, false], [], INICIO],
  ['mapaEscuro', 'mapaEscuro', [true, false], CENTRAL, MAPA],
  ['corMapa', 'corMapa', ['padrao', 'bege', 'cinza'], CENTRAL, MAPA],
  ['traco', 'traco', ['fina', 'normal', 'grossa'], EUROPA, DE_PERTO],
  ['mapaRealista', 'realista', [true, false], SUL, ANDES],
  ['mostrarRios', 'mostrarRios', [true, false], SUL, ANDES],
  ['tema', 'tema', ['claro', 'claro', 'escuro'], [], INICIO],
  ['tamanhoTexto', 'tamanhoTexto', ['normal', 'grande'], [], INICIO],
  ['fonteDislexia', 'fonteDislexia', [true, false], [], INICIO],
  ['esconderTempo', 'esconderTempo', [true, false], CENTRAL, BARRA],
]
for (const [id, campo, valores, caminho, recorte] of FOTOS)
  for (const [k, v] of valores.entries()) if (!(id === 'tema' && k === 0)) await foto(`${id}-${k}`, { [campo]: v }, caminho, recorte)
await fim()
