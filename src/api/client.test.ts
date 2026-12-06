import {
  fetchEquipment,
  fetchEquipmentList,
  fetchSensorRecords,
  fetchAlerts,
} from './client'

describe('api/client', () => {
  it('設備一覧を取得できる', async () => {
    const list = await fetchEquipmentList()
    expect(list).toHaveLength(12)
  })

  it('A-01 を指定すると、その設備が返る', async () => {
    const equipment = await fetchEquipment('A-01')
    expect(equipment?.id).toBe('A-01')
  })

  it('存在しない id を指定すると undefined が返る', async () => {
    const equipment = await fetchEquipment('X-01')
    expect(equipment).toBeUndefined()
  })

  it('A-01 を指定したセンサーデータは168件で、全部 equipmentId が A-01', async () => {
    const records = await fetchSensorRecords('A-01')
    expect(records).toHaveLength(168)
    records.forEach((r) => {
      expect(r.equipmentId).toBe('A-01')
    })
  })

  it('A-01 を指定したアラートは、全部 equipmentId が A-01', async () => {
    const records = await fetchAlerts('A-01')
    records.forEach((r) => {
      expect(r.equipmentId).toBe('A-01')
    })
  })
})
