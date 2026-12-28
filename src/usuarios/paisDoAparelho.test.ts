import { describe, expect, it } from 'vitest'
import { definirIdioma } from '../textos'
import { fraseToque } from './fraseToque'
import { paisDoAparelho } from './paisDoAparelho'

describe('país do aparelho', () => {
  it('sai do fuso horário, inclusive com nome antigo', () => {
    expect(paisDoAparelho('Europe/Warsaw', [])).toBe('PL')
    expect(paisDoAparelho('America/Noronha', [])).toBe('BR')
    expect(paisDoAparelho('Asia/Calcutta', [])).toBe('IN')
  })
  it('sem país no fuso, usa a região do idioma', () => {
    expect(paisDoAparelho('UTC', ['pt', 'pt-BR'])).toBe('BR')
  })
  it('a frase do primeiro toque usa o artigo certo', () => {
    definirIdioma('pt')
    expect([fraseToque('BR', 'Brasil'), fraseToque('PL', 'Polônia'), fraseToque('PT', 'Portugal'), fraseToque('US', 'Estados Unidos')]).toEqual(['Toque no Brasil', 'Toque na Polônia', 'Toque em Portugal', 'Toque nos Estados Unidos'])
  })
})
