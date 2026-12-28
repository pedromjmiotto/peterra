import { expect, it } from 'vitest'
import { romanizar } from './coreano.mjs'

it.each([['청산도', 'Cheongsando'], ['백령도', 'Baengnyeongdo'], ['볼음도', 'Boreumdo'], ['달리도', 'Dallido'], ['흑일도', 'Heugildo'], ['압해도', 'Aphaedo'], ['독립문', 'Dongnimmun'], ['신라', 'Silla']])('%s → %s', (coreano, latino) => {
  expect(romanizar(coreano)).toBe(latino)
})
