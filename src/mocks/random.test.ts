import { createRandom } from './random'

describe('createRandom', () => {
  it('同じ値なら、同じ順番の数が出る', () => {
    const a = createRandom(42)
    const b = createRandom(42)

    expect([a(), a(), a()]).toEqual([b(), b(), b()])
  })
  it('違う種なら、違う数が出る', () => {
    const a = createRandom(1)
    const b = createRandom(2)
    expect(a()).not.toEqual(b())
  })
  it('0以上1未満の数が出る', () => {
    const random = createRandom(42)
    for (let i = 0; i < 100; i++) {
      const value = random()
      expect(value).toBeGreaterThanOrEqual(0)
      expect(value).toBeLessThan(1)
    }
  })
})
