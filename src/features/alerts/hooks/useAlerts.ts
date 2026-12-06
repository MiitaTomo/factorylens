// ②取る係: アラートを取得して、画面に届ける（読み込み中・エラーも管理）
import { useState, useEffect } from 'react'
import { fetchAlerts } from '@/api/client'
import type { Alert } from '@/types/domain'

export function useAlerts(equipmentId?: string) {
  const [data, setData] = useState<Alert[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false

    fetchAlerts(equipmentId)
      .then((result) => {
        if (!ignore) setData(result)
      })
      .catch(() => {
        if (!ignore) setError('アラートの取得に失敗しました')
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
