// ②取る係: 少し待ってからデータを渡す（サーバーのふり）
import {
  generateAlerts,
  generateEquipment,
  generateSensorRecords,
  randomInt,
} from '@/mocks/generators'
import { type Alert, type Equipment, type SensorRecord } from '@/types/domain'

// データ取得の窓口。画面側はこのファイルの関数だけを使う
// 今はダミーデータを返すが、将来本物の API に差し替えるときはここだけ直せば済む

const equipmentData = generateEquipment()
const sensorData = generateSensorRecords(equipmentData)
const alertData = generateAlerts(equipmentData)
export const lastUpdatedAt = new Date().toISOString()

function delay(): Promise<void> {
  const ms = randomInt(300, 800)
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function fetchEquipmentList(): Promise<Equipment[]> {
  await delay()
  return equipmentData
}

export async function fetchEquipment(
  id: string,
): Promise<Equipment | undefined> {
  await delay()
  const equipment = equipmentData.find((eq) => eq.id === id)
  return equipment
}

export async function fetchSensorRecords(
  equipmentId?: string,
): Promise<SensorRecord[]> {
  await delay()
  if (equipmentId === undefined) {
    return sensorData
  }

  return sensorData.filter((r) => r.equipmentId === equipmentId)
}

export async function fetchAlerts(equipmentId?: string): Promise<Alert[]> {
  await delay()
  if (equipmentId === undefined) {
    return alertData
  }
  return alertData.filter((a) => a.equipmentId === equipmentId)
}
