import { expect, it } from 'vitest'
import { campoDisputa } from '../components/NotasDisputa'
import DISPUTAS from '../data/disputas.json'
import { carregarIdioma, definirIdioma, type Idioma } from './idiomas'

it('cada idioma traz todas as notas de disputa, com os mesmos anos do inglês', () => {
  const arquivos = import.meta.glob<string>('./disputas/*.txt', { query: '?raw', import: 'default', eager: true })
  expect(Object.keys(arquivos).length).toBeGreaterThan(0)
  for (const [arquivo, texto] of Object.entries(arquivos)) {
    const [palavra, ...notas] = texto.trim().split(/\r?\n/)
    expect(palavra, arquivo).not.toContain('|')
    expect(notas, arquivo).toHaveLength(DISPUTAS.length)
    notas.forEach((linha, i) => {
      expect(linha, `${arquivo} ${i + 1}`).toMatch(/^[^|]+\|[^|]+$/)
      expect(linha.match(/\d{4}/g) ?? [], `${arquivo} ${i + 1}`).toEqual((DISPUTAS[i] as unknown as { notaEn: string }).notaEn.match(/\d{4}/g) ?? [])
    })
  }
})

it('a nota mostrada sai no idioma novo, e a da Antártida não diz "em disputa"', async () => {
  await carregarIdioma('ca' as Idioma)
  definirIdioma('ca' as Idioma)
  const de = (nome: string) => DISPUTAS.find((d) => d.nome.startsWith(nome))!
  expect(campoDisputa(de('Caxemira'), 'nome')).toBe('Caixmir')
  expect(campoDisputa(de('Gibraltar'), 'nota')).toBe('En disputa. El Regne Unit administra el territori, i Espanya el reclama.')
  expect(campoDisputa(de('Antártida'), 'nota')).toMatch(/^El Tractat/)
  definirIdioma('en')
  expect(campoDisputa(de('Caxemira'), 'nome')).toBe('Kashmir')
  definirIdioma('pt')
})

it('nenhum nome vem com o endereço da Wikipédia grudado ("Categoria:X", "X_")', () => {
  const nomes = import.meta.glob<string>('./nomes/*.json', { query: '?raw', import: 'default', eager: true })
  expect(Object.keys(nomes).length).toBeGreaterThan(0)
  for (const [arquivo, texto] of Object.entries(nomes)) expect(texto.match(/"[^"\s:]{3,}:[^"\s][^"]*"|"[^"]*_[^"]*"(?!:)/gu) ?? [], arquivo).toEqual([])
})
