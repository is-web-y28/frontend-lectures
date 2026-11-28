import { expect, test } from 'vitest'
import { isSeatCountValid } from '../src/features/registrations/model/localModel'

test('принимает пять мест', () => {
  const allowed = isSeatCountValid(5)
  expect(allowed).toBe(true)
})

test.each([
  [0, false], [1, true], [5, true],
  [6, false], [1.5, false],
])('число %s → %s', (count, allowed) => {
  expect(isSeatCountValid(count)).toBe(allowed)
})
