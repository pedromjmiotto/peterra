import { normalizar } from '../../src/game/normalizar.ts'

// Outros nomes que o modo digitar aceita num idioma: os do pacote (i18n-iso-countries) e cada parte de um nome composto.
// `noApp`: nome mostrado de cada país; `pacote`: nomes do pacote; `doApp`: países do jogo.
export function aceitosDe(noApp, pacote, doApp) {
  const oficial = new Map(Object.entries(noApp).map(([a, n]) => [normalizar(n), a]))
  const donos = new Map()
  for (const [a, nome] of Object.entries(noApp).filter(([a]) => doApp.has(a))) {
    // "Myanmar (Birmanie)" e "Burma, Miyamar" valem também por cada parte.
    const partes = /[(,]/.test(nome) ? nome.split(/[(),]/) : []
    for (const n of [...partes, pacote[a] ?? []].flat().map((x) => x.replace(/\s+/g, ' ').trim())) {
      const chave = normalizar(n)
      // Os dois Congos: o nome só com "Congo" não diz qual é.
      if (!chave || oficial.has(chave) || (/^C[DG]$/.test(a) && !chave.includes(' '))) continue
      donos.set(chave, [...(donos.get(chave) ?? []), [n, a]])
    }
  }
  // Nome que serve a dois países não entra.
  return Object.fromEntries([...donos.values()].filter((v) => new Set(v.map(([, a]) => a)).size === 1).map(([v]) => v))
}
