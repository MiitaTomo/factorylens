import type { Alert, Equipment, SensorRecord } from '@/types/domain'

// ダミーデータの生成。実在の工場・設備名は使わないこと
// ヒント: 毎回同じデータにしたい場合は、シード付きの乱数関数を自作すると良い

// TODO: ライン A/B/C に合計12台の設備を作る
export function generateEquipment(): Equipment[] {
  return []
}

// TODO: 設備ごとに直近7日分・1時間ごとのデータを作る
//       温度・振動はたまにしきい値を超えるようにすると、グラフが見栄えする
export function generateSensorRecords(equipment: Equipment[]): SensorRecord[] {
  void equipment // 実装したらこの行は消す
  return []
}

// TODO: 約50件のアラートを作る（重要度・対応済みかどうかをランダムに）
export function generateAlerts(equipment: Equipment[]): Alert[] {
  void equipment // 実装したらこの行は消す
  return []
}
