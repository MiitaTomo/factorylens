import {
  generateEquipment,
  generateSensorRecords,
  generateAlerts,
} from './generators'

describe('generateEquipment', () => {
  it('12台作られる', () => {
    const equipment = generateEquipment()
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

describe('generateAlerts', () => {
  const equipment = generateEquipment()
  const alerts = generateAlerts(equipment)

  it('50件作られる', () => {
    expect(alerts).toHaveLength(50)
  })

  it('存在する設備のアラートだけが作られる', () => {
    const ids = equipment.map((eq) => eq.id)
    alerts.forEach((alert) => {
      expect(ids).toContain(alert.equipmentId)
    })
  })

  it('新しい順に並んでいる', () => {
    for (let i = 1; i < alerts.length; i++) {
      expect(alerts[i - 1].occurredAt >= alerts[i].occurredAt).toBe(true)
    }
  })

  it('id が重複していない', () => {
    const ids = alerts.map((a) => a.id)
    expect(new Set(ids).size).toBe(alerts.length)
  })
})
