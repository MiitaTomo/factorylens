import { generateEquipment, generateSensorRecords } from './generators'

describe('generateEquipment', () => {
  it('12台作られる', () => {
    const equipment = generateEquipment()
    console.log(equipment)
    expect(equipment).toHaveLength(12)
  })
})

describe('generateSensorRecords', () => {
  it('設備12台 × 168時間 = 2016件作られる', () => {
    const records = generateSensorRecords(generateEquipment())
    expect(records).toHaveLength(2016)
  })

  it('不良数は生産数を超えない', () => {
    const records = generateSensorRecords(generateEquipment())
    records.forEach((r) => {
      expect(r.defects).toBeLessThanOrEqual(r.produced)
    })
  })
})
