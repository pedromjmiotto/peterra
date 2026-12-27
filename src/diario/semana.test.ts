import { expect, it } from 'vitest'
import { carregarIdioma, IDIOMAS } from '../i18n/idiomas'
import { definirIdioma } from '../textos'
import { diasCurtos, diasDaSemana } from './semana'

it('os sete dias da semana têm nome curto e sem espaço em todo idioma', async () => {
  for (const idioma of IDIOMAS) {
    await carregarIdioma(idioma)
    definirIdioma(idioma)
    expect(new Set(diasDaSemana()).size, idioma).toBe(7)
    for (const d of [...diasDaSemana(), ...diasCurtos()]) expect(d.trim(), idioma).toMatch(/^\S+$/)
    expect(new Set(diasCurtos()).size, `${idioma} ${diasCurtos()}`).toBeGreaterThan(4)
  }
})
