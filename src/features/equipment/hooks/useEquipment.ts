// ②取る係: 設備1台分のデータを取得して、画面に届ける
import { useEffect, useState } from 'react'
import type { Equipment } from '@/types/domain'
import { fetchEquipment } from '@/api/client'

export function useEquipment(id: string) {
  const [data, setData] = useState<Equipment | undefined>(undefined)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let ignore = false

    fetchEquipment(id)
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
  }, [id])

  return { data, isLoading, error }
}
