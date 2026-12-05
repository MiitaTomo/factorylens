// ②取る係: センサーデータを取得して、画面に届ける（読み込み中・エラーも管理）
import { useState, useEffect } from 'react'
import { fetchSensorRecords } from '@/api/client'
import type { SensorRecord } from '@/types/domain'

export function useSensorRecords(equipmentId?: string) {
  const [data, setData] = useState<SensorRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false

    fetchSensorRecords(equipmentId)
      .then((result) => {
        if (!ignore) setData(result)
      })
      .catch(() => {
        if (!ignore) setError('センサーデータの取得に失敗しました')
      })
      .finally(() => {
        if (!ignore) setIsLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [equipmentId])

  return { data, isLoading, error }
}
