// アプリ全体で使うデータの型。必要に応じて項目を追加・変更してよい

export type Line = 'A' | 'B' | 'C'

export type EquipmentStatus = 'running' | 'idle' | 'error' | 'maintenance'

export type Equipment = {
  id: string
  name: string // 例: 'プレス機 A-01'
  type: string // 例: 'プレス機'
  line: Line
  status: EquipmentStatus
  lastMaintenanceAt: string // ISO 8601 形式の日時文字列
}

// 1時間ごとのセンサー・生産データ
export type SensorRecord = {
  equipmentId: string
  timestamp: string // ISO 8601
  produced: number // 生産数
  defects: number // 不良数
  temperature: number // 温度（℃）
  vibration: number // 振動（mm/s）
}

export type AlertSeverity = 'critical' | 'warning' | 'info'

export type Alert = {
  id: string
  equipmentId: string
  severity: AlertSeverity
  message: string
  occurredAt: string // ISO 8601
  resolved: boolean
}
