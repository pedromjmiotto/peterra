import BANDEIRAS_ESTADOS from './bandeirasEstados.json'
import BANDEIRAS_REG from './bandeirasRegioes.json'

const IMAGENS = import.meta.glob<string>('../assets/bandeiras-estados/*.png', { eager: true, query: '?url', import: 'default' })
const IMAGENS_REG = import.meta.glob<string>('../assets/bandeiras-regioes/*.png', { eager: true, query: '?url', import: 'default' })
export const ESTADOS = Object.entries(BANDEIRAS_ESTADOS as Record<string, { pt: string; en: string; es: string }>).map(([id, e]) => ({ ...e, id, pais: id.slice(0, 2), imagem: IMAGENS[`../assets/bandeiras-estados/${id}.png`] }))
export const REGIOES = BANDEIRAS_REG.map((x) => ({ ...x, imagem: IMAGENS_REG[`../assets/bandeiras-regioes/${x.id}.png`] }))
// Os outros países: um arquivo de bandeiras por país, trazido só quando ele é escolhido (scripts/dados/build-bandeiras-paises.mjs).
const PACOTES = Object.fromEntries(Object.entries(import.meta.glob<Record<string, string>>('./bandeirasPaises/*.json', { import: 'default' })).map(([arquivo, trazer]) => [arquivo.slice(-7, -5), trazer]))
export const bandeirasDe = new Map<string, Record<string, string>>()
export async function trazerBandeiras(pais: string) {
  if (pais in PACOTES && !bandeirasDe.has(pais)) bandeirasDe.set(pais, await PACOTES[pais]())
}
export const COM_BANDEIRAS = new Set([...ESTADOS, ...REGIOES].map((e) => e.pais).concat(Object.keys(PACOTES)))

// Bandeira de um estado do Modo domínio. EUA, Brasil, Itália e Canadá usam outros códigos na fonte das bandeiras: ligados pelo nome em inglês ou português.
export const bandeiraDoEstado = (pais: string, id: string, en: string, pt: string): string | undefined =>
  bandeirasDe.get(pais)?.[id] ?? [...ESTADOS, ...REGIOES].find((e) => e.pais === pais && (e.en === en || e.pt === pt))?.imagem
