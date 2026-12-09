import { formatTime } from './format'

describe('formatTime', () => {
  it('時と分を2けた表示する', () => {
    const iso = new Date(2026, 11, 9, 9, 5).toISOString()
    expect(formatTime(iso)).toBe('09:05')
  })
})
