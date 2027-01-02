import { expect, it } from 'vitest'
import { carregarPaises } from './geo'
import { TERRITORIOS } from './territorios'
import { separarUltramar } from './ultramar'
import { CONTINENTES } from './quizzesMundo'

it('todo território dos quizzes tem desenho e nome, e não é um dos países', async () => {
  const mapa = new Map(separarUltramar(await carregarPaises('pt'), 'pt').map((p) => [p.id, p]))
  for (const c of CONTINENTES)
    for (const id of TERRITORIOS[c.nome]) {
      expect(c.quiz.itens).not.toContain(id)
      expect(mapa.get(id)?.properties.name, id).toBeTruthy()
    }
  expect(mapa.get('GF')!.properties.name).toBe('Guiana Francesa')
  expect(mapa.get('GL')!.properties.name).toBe('Groenlândia')
})
