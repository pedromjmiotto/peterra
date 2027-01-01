import { expect, test } from 'vitest'
import { lugaresDo } from '../extras/Extras'
import CONTINENTES from './lugaresContinente.json'

// quantosLugares.json é gerado daqui (npx vitest run quantosLugares -u): quantos lugares cada quiz de geografia física pergunta.
// Os raros ficam de fora do quiz, e por isso a lista por continente tem mais do que se pergunta.
test('a contagem da geografia física está em dia com os dados', async () => {
  const n = Object.fromEntries(Object.entries(CONTINENTES as Record<string, Record<string, string[]>>).map(([c, tipos]) => [c, Object.fromEntries(Object.keys(tipos).map((t) => [t, lugaresDo(t, c).length]))]))
  await expect(JSON.stringify(n) + '\n').toMatchFileSnapshot('./quantosLugares.json')
})
