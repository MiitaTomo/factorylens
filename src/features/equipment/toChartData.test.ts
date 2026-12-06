import { generateSensorRecords, generateEquipment } from '@/mocks/generators'
import { toChartData } from './toChartData'

describe('toChartData', () => {
  const equipment = generateEquipment()
  const list = generateSensorRecords(equipment)

  it('渡した記録と同じ件数が返る', () => {
    const result = toChartData(list)
    expect(result).toHaveLength(list.length)
  })

  it('1件目の temperature と vibration が、元の記録と同じ値になる', () => {
    const result = toChartData(list)
    expect(result[0].temperature).toBe(list[0].temperature)
    expect(result[0].vibration).toBe(list[0].vibration)
  })
})
