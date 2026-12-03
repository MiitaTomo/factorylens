import type { Alert, Equipment, SensorRecord } from '@/types/domain'

// データ取得の窓口。画面側はこのファイルの関数だけを使う
// 今はダミーデータを返すが、将来本物の API に差し替えるときはここだけ直せば済む

// TODO: 300〜800ms ランダムに待つ関数を作り、通信しているように見せる
// TODO: mocks/generators.ts のデータを使って各関数を実装する

export async function fetchEquipmentList(): Promise<Equipment[]> {
  throw new Error('未実装: fetchEquipmentList')
}

export async function fetchEquipment(
  id: string,
): Promise<Equipment | undefined> {
  void id
  throw new Error('未実装: fetchEquipment')
}

export async function fetchSensorRecords(
  equipmentId?: string,
): Promise<SensorRecord[]> {
  void equipmentId
  throw new Error('未実装: fetchSensorRecords')
}

export async function fetchAlerts(): Promise<Alert[]> {
  throw new Error('未実装: fetchAlerts')
}
