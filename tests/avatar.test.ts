import { expect, it } from 'vitest'
import { initialAvatar, options, readAvatar } from '../shared/avatar.ts'

it('rozdziela poprzednie dodatki 18+ na głowę i ciało bez zmiany koloru i stroju', () => {
  const { spicyHat, spicyFace, spicyProp, ...old } = initialAvatar
  expect(readAvatar({ ...old, spicy: 'Wibroopaska' })).toEqual({ ...initialAvatar, spicyHat: 'Wibroopaska' })
  expect(readAvatar({ ...old, spicy: 'Po godzinach' })).toEqual({ ...initialAvatar, spicy: 'Uprząż' })
  expect(readAvatar({ ...old, spicy: 'Kajdanki' })).toEqual({ ...initialAvatar, spicy: 'Kajdanki' })
  expect(readAvatar({ ...old, spicyHat })).toBeUndefined()
  expect(readAvatar({ ...old, spicyFace })).toBeUndefined()
  expect(readAvatar({ ...old, spicy: 'nieznany' })).toBeUndefined()
})

it('ma 12 różnych akcesoriów w każdej sekcji 18+ i zapisuje je razem', () => {
  for (const key of ['spicyHat', 'spicyFace', 'spicy', 'spicyProp'] as const) {
    expect(options[key][0]).toBe(initialAvatar[key])
    expect(new Set(options[key].slice(1)).size).toBe(12)
  }
  for (let i = 1; i <= 12; i++) {
    const outfit = {
      ...initialAvatar,
      spicyHat: options.spicyHat[i],
      spicyFace: options.spicyFace[i],
      spicy: options.spicy[i],
      spicyProp: options.spicyProp[i],
    }
    expect(readAvatar(outfit)).toEqual(outfit)
  }
})

it.each(['Rurka VIP', 'Pejcz'])('przenosi %s z ciała do akcesoriów', (spicy) => {
  const { spicyProp, ...before } = initialAvatar
  expect(readAvatar({ ...before, spicy })).toEqual({ ...initialAvatar, spicyProp: spicy })
})
