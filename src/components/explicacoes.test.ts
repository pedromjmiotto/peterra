import { expect, it } from 'vitest'
import { IDIOMAS } from '../i18n/idiomas'
import { CAMPOS, LINHAS } from './explicacoes'

it('todo idioma tem todos os campos da explicação', () => {
  expect([...LINHAS.keys()].sort()).toEqual([...IDIOMAS].sort())
  for (const [idioma, campos] of LINHAS) {
    expect(campos, idioma).toHaveLength(CAMPOS.length)
    expect(campos.every((c) => c.trim()), idioma).toBe(true)
  }
})
