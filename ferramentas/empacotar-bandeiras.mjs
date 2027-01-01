// Junta as bandeiras de cada país num arquivo só (WebP), pelo navegador: src/data/bandeirasPaises/<PAÍS>.json. Antes: scripts/dados/build-bandeiras-paises.mjs baixar
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { ev, fim } from './robo.mjs'
const D = 'data/fontes/bandeiras-paises', S = 'src/data/bandeirasPaises'
// Vistas uma a uma: trazem o próprio nome escrito em letras latinas, o que entregaria a resposta.
const COM_NOME = new Set('ALB-1494 ALB-1524 ALB-1528 ALB-1498 ALB-1504 ETH-3133 ETH-3135 IDN-1231 IDN-1226 IDN-1225 IDN-1837 IDN-1930 IDN-1796 IDN-1229 IDN-555 IDN-558 IDN-1933 IDN-492 IDN-1237 IDN-1236 IDN-557 IDN-556 IDN-513 IDN-539 IDN-1230 IDN-381 IDN-540 KOR-2507 KOR-2504 KOR-2510 KOR-2502 PNG-1254 PLW-5258 SLB-5130 SLB-1263 SDS-870 SDS-863 SDS-147 SDS-871 SDS-872 TWN-1170 TWN-1162 TWN-1172 TWN-1158 TWN-1160 TWN-1166 TWN-1177 ARG-1310 CHL-2695 CHL-2694 CHL-2702 CHL-2700 CHL-2703 CHL-2705 CHL-2699 CHL-2698 CRI-1333 SLV-1357 SLV-1353 SLV-1358 GTM-1949 GTM-1944 GTM-1963 GTM-1946 MEX-2709 MEX-2726 NIC-659 NIC-666 NIC-658 PRY-616 PER-584 PER-577 PER-591 PER-585 PER-588 PER-568 PER-575 PER-583 URY-7 URY-19 URY-22'.split(' '))
// Mesmo desenho, só o tom muda; e parecidas de longe, mas com emblemas diferentes.
const IGUAIS = new Set('ECU-1284 ECU-1279 LIE-4894 LIE-4897'.split(' '))
const DISTINTAS = new Set('AUS-2657 AUS-2660'.split(' '))
const lista = JSON.parse(readFileSync(`${D}/lista.json`, 'utf8'))
rmSync(S, { recursive: true, force: true }); mkdirSync(S, { recursive: true })
let bytes = 0, n = 0
// Bandeiras CC BY e CC BY-SA que entraram: o app mostra autor e licença em Sobre.
// O campo de autor do Commons vem com restos de marcação.
const limpo = (a = '') => a.replace(/&lt;.*?&gt;/g, '').replace(/This W3C.*$/, '').replace(/\[\d+\]/g, '').trim().slice(0, 160)
const creditos = []
for (const [pais, todas] of Object.entries(lista)) {
  const l = todas.filter((x) => !COM_NOME.has(x.id))
  const fotos = []
  for (const x of l) {
    const png = readFileSync(`${D}/${x.id}.png`).toString('base64')
    fotos.push(await ev(`const i=new Image();i.src='data:image/png;base64,${png}';await i.decode();const k=Math.min(1,300/i.width,220/i.height);const d=document.createElement('canvas');d.width=Math.round(i.width*k);d.height=Math.round(i.height*k);const g=d.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,d.width,d.height);const m=document.createElement('canvas');m.width=m.height=16;const h=m.getContext('2d');h.fillStyle='#fff';h.fillRect(0,0,16,16);h.drawImage(i,0,0,16,16);return {web:d.toDataURL('image/webp',0.8),mini:[...h.getImageData(0,0,16,16).data]}`))
  }
  // Duas bandeiras quase iguais no mesmo país dariam duas respostas certas: saem as duas.
  const igual = (a, b) => a.mini.reduce((s, v, i) => s + Math.abs(v - b.mini[i]), 0) / a.mini.length < 4
  const fora = l.filter((x, i) => IGUAIS.has(x.id) || !DISTINTAS.has(x.id) && fotos.some((f, j) => j !== i && igual(f, fotos[i])))
  const fica = Object.fromEntries(l.flatMap((x, i) => (fora.includes(x) ? [] : [[x.id, fotos[i].web]])))
  if (fora.length) console.log(pais, 'iguais, fora:', fora.map((x) => x.nome).join(', '))
  if (Object.keys(fica).length < 5) { console.log(pais, 'sobraram poucas: fora'); continue }
  const texto = JSON.stringify(fica) + '\n'
  writeFileSync(`${S}/${pais}.json`, texto); bytes += texto.length; n += Object.keys(fica).length
  for (const x of l) if (x.id in fica && x.licenca.startsWith('CC BY')) creditos.push([x.arquivo, limpo(x.autor) || 'Wikimedia Commons', x.licenca])
}
writeFileSync('src/data/creditosBandeiras.json', JSON.stringify(creditos) + '\n')
console.log(n, 'bandeiras,', (bytes / 1e6).toFixed(1), 'MB')
await fim()
