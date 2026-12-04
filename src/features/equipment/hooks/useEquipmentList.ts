// ②取る係: 設備データを取得して、画面に届ける（読み込み中・エラーも管理）
import { useEffect, useState } from 'react'
import { fetchEquipmentList } from '@/api/client'
import type { Equipment } from '@/types/domain'

export function useEquipmentList() {
  const [data, setData] = useState<Equipment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false

    fetchEquipmentList()
      .then((result) => {
        if (!ignore) setData(result)
      })
      .catch(() => {
        if (!ignore) setError('設備データの取得に失敗しました')
      })
      .finally(() => {
        if (!ignore) setIsLoading(false)
      })

    return () => {
      ignore = true
    }
  }, [])

  return { data, isLoading, error }
}
