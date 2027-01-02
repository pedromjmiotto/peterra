import { expect, it } from 'vitest'
import { IDIOMAS } from '../i18n/idiomas'
import { CAMPOS, LINHAS } from './explicacoes'
import { CAMPOS_AJUSTES, LINHAS_AJUSTES } from './textosAjustes'

it('todo idioma tem todos os campos da explicação', () => {
  expect([...LINHAS.keys()].sort()).toEqual([...IDIOMAS].sort())
  for (const [idioma, campos] of LINHAS) {
    expect(campos, idioma).toHaveLength(CAMPOS.length)
    expect(campos.every((c) => c.trim()), idioma).toBe(true)
  }
})

it('todo idioma tem todos os textos da aba Dados e dos ajustes novos', () => {
  expect([...LINHAS_AJUSTES.keys()].sort()).toEqual([...IDIOMAS].sort())
  for (const [idioma, campos] of LINHAS_AJUSTES) {
    expect(campos, idioma).toHaveLength(CAMPOS_AJUSTES.length)
    expect(campos.every((c) => c.trim()), idioma).toBe(true)
  }
})
