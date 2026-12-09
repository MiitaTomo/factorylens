// ①作る係: 設備・センサー・アラートのダミーデータを作る
import type {
  Alert,
  Equipment,
  EquipmentStatus,
  Line,
  SensorRecord,
  AlertSeverity,
} from '@/types/domain'
import { createRandom } from './random'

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

const SEED = 42
const random = createRandom(SEED)

const SEVERITIES: AlertSeverity[] = [
  'critical',
  'warning',
  'warning',
  'info',
  'info',
  'info',
]
const ALERT_MESSAGES: Record<AlertSeverity, string[]> = {
  critical: [
    '温度が上限を超えました',
    '設備が緊急停止しました',
    '振動値が危険域に達しました',
  ],
  warning: [
    '温度が上昇傾向です',
    '振動値が上昇しています',
    '不良率が基準を超えています',
  ],
  info: [
    '定期保守の時期が近づいています',
    '稼働を再開しました',
    '段取り替えが完了しました',
  ],
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(random() * items.length)]
}

function daysAgo(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return date.toISOString()
}

export function randomInt(min: number, max: number): number {
  return Math.floor(random() * (max - min + 1)) + min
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
        lastMaintenanceAt: daysAgo(Math.floor(random() * 30) + 1),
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
      const isTempSpike = random() < 0.05
      const temperature = isTempSpike ? randomInt(76, 85) : 55 + random() * 10

      const vibration =
        random() < 0.03 ? 4.6 + random() * 1.4 : 1.5 + random() * 1.5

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

const ALERT_COUNT = 50

export function generateAlerts(equipment: Equipment[]): Alert[] {
  const result: Alert[] = []

  for (let i = 0; i < ALERT_COUNT; i++) {
    const severity = pickRandom(SEVERITIES)
    result.push({
      id: `ALT-${String(i + 1).padStart(3, '0')}`,
      equipmentId: pickRandom(equipment).id,
      severity,
      message: pickRandom(ALERT_MESSAGES[severity]),
      occurredAt: hoursAgo(randomInt(0, HOURS - 1)),
      resolved: random() < 0.7,
    })
  }

  result.sort((a, b) => b.occurredAt.localeCompare(a.occurredAt))

  return result
}
