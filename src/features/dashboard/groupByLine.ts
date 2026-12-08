// ③計算係: センサー記録をラインごとにまとめ、生産数を合計する

import type { Equipment, Line, SensorRecord } from '@/types/domain'

const LINES: Line[] = ['A', 'B', 'C']

export type LinePoint = {
  line: string
  produced: number
}

export function groupByLine(
  records: SensorRecord[],
  equipmentList: Equipment[],
): LinePoint[] {
  const produced: Record<Line, number> = { A: 0, B: 0, C: 0 }

  records.forEach((r) => {
    const equipment = equipmentList.find((eq) => eq.id === r.equipmentId)
    if (equipment === undefined) return
    produced[equipment.line] += r.produced
  })

  return LINES.map((line) => ({
    line: `${line}ライン`,
    produced: produced[line],
  }))
}
