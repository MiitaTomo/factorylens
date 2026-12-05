import { generateEquipment } from '@/mocks/generators'
import { filterEquipment } from './filterEquipment'

describe('filterEquipment', () => {
  const list = generateEquipment()

  it('条件がすべて all・空なら全件返る', () => {
    const result = filterEquipment(list, {
      status: 'all',
      line: 'all',
      keyword: '',
      sort: 'name',
    })
    expect(result).toHaveLength(12)
  })

  it('line: Aなら4件で、全部 A ライン', () => {
    const result = filterEquipment(list, {
      status: 'all',
      line: 'A',
      keyword: '',
      sort: 'name',
    })
    expect(result).toHaveLength(4)
    result.forEach((eq) => {
      expect(eq.line).toBe('A')
    })
  })

  it('keyword: プレス なら3件各ラインに1台ずつ', () => {
    const result = filterEquipment(list, {
      status: 'all',
      line: 'all',
      keyword: 'プレス',
      sort: 'name',
    })
    expect(result).toHaveLength(3)
  })

  it(' line: B かつ keyword: ロボット なら1件で、id が B-03', () => {
    const result = filterEquipment(list, {
      status: 'all',
      line: 'B',
      keyword: 'ロボット',
      sort: 'name',
    })
    expect(result).toHaveLength(1)
    result.forEach((eq) => {
      expect(eq.id).toBe('B-03')
    })
  })
})
