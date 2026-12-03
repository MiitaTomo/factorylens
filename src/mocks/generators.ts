import type {
  Alert,
  Equipment,
  EquipmentStatus,
  Line,
  SensorRecord,
} from '@/types/domain'

// ダミーデータの生成。実在の工場・設備名は使わないこと

const LINES: Line[] = ['A', 'B', 'C']
const EQUIPMENT_TYPES = [
  'プレス機',
  '射出成形機',
  '組立ロボット',
  '外観検査装置',
]
const STATUSES: EquipmentStatus[] = [
  'running',
  'running',
  'running',
  'running',
  'running',
  'running',
  'idle',
  'error',
  'maintenance',
]

export const TEMPERATURE_THRESHOLD = 75 // ℃
export const VIBRATION_THRESHOLD = 4.5 // mm/s

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

function daysAgo(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return date.toISOString()
}

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function round1(value: number): number {
  return Math.round(value * 10) / 10
}

function hoursAgo(hours: number): string {
  const date = new Date()
  date.setMinutes(0, 0, 0)
  date.setHours(date.getHours() - hours)
  return date.toISOString()
}

export function generateEquipment(): Equipment[] {
  const result: Equipment[] = []

  LINES.forEach((line) => {
    EQUIPMENT_TYPES.forEach((type, index) => {
      const id = `${line}-${String(index + 1).padStart(2, '0')}`

      result.push({
        id: id,
        name: `${type} ${id}`,
        type: type,
        line: line,
        status: pickRandom(STATUSES),
        lastMaintenanceAt: daysAgo(Math.floor(Math.random() * 30) + 1),
      })
    })
  })

  return result
}

const HOURS = 7 * 24


export function generateSensorRecords(equipment: Equipment[]): SensorRecord[] {
  const result: SensorRecord[] = []
  equipment.forEach((eq) => {
    for (let h = HOURS - 1; h >= 0; h--) {
      const isTempSpike = Math.random() < 0.05
      const temperature = isTempSpike
        ? randomInt(76, 85)
        : 55 + Math.random() * 10

      const vibration =
        Math.random() < 0.03
          ? 4.6 + Math.random() * 1.4
          : 1.5 + Math.random() * 1.5

      const produced = randomInt(100, 130)

      const defects = Math.floor(randomInt(0, produced) * 0.05)

      result.push({
        equipmentId: eq.id,
        timestamp: hoursAgo(h),
        produced,
        defects,
        temperature: round1(temperature),
        vibration: round1(vibration),
      })
    }
  })
  return result
}

// TODO: 約50件のアラートを作る（重要度・対応済みかどうかをランダムに）
export function generateAlerts(equipment: Equipment[]): Alert[] {
  void equipment // 実装したらこの行は消す
  return []
}
