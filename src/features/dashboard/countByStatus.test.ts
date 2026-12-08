import type { Equipment } from '@/types/domain'
import { countByStatus } from './countByStatus'

function equipment(id: string, status: Equipment['status']): Equipment {
  return {
    id: id,
    name: 'AAA',
    type: 'プレス',
    line: 'A',
    status: status,
    lastMaintenanceAt: '2026-12-05T12:00:00Z',
  }
}

describe('countByStatus', () => {
  const equipments = [
    equipment('A-01', 'running'),
    equipment('A-02', 'running'),
    equipment('A-03', 'idle'),
    equipment('A-04', 'error'),
  ]

  it('状態ごとに数えられる', () => {
    const result = countByStatus(equipments)
    expect(result[0].count).toBe(2)
    expect(result[1].count).toBe(1)
    expect(result[3].count).toBe(1)
  })

  it('いない状態は 0 になる', () => {
    const result = countByStatus(equipments)
    expect(result).toHaveLength(4)
    expect(result[2].count).toBe(0)
  })
})
