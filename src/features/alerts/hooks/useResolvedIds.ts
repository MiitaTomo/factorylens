// ②取る係: 対応済みにしたアラートの id 一覧を、localStorage から読み書きする
import { useState } from 'react'

const STORAGE_KEY = 'factorylens:resolvedAlertIds'

function loadIds(): string[] {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === null) return []
  return JSON.parse(saved)
}

export function useResolvedIds() {
  const [ids, setIds] = useState<string[]>(loadIds)

  function markResolved(id: string) {
    const next = [...ids, id]

    setIds(next)

    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }

  return { ids, markResolved }
}
