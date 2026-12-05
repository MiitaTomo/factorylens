import { generateEquipment } from '@/mocks/generators'
import { sortEquipment } from './sortEquipment'

describe('sortEquipment', () => {
  const list = generateEquipment()

  it('produced なら生産数が多い順になる', () => {
    const todayProduction = { 'A-01': 100, 'B-02': 300, 'C-03': 200 }
    const result = sortEquipment(list, 'produced', todayProduction)

    expect(result[0].id).toBe('B-02')
    expect(result[1].id).toBe('C-03')
    expect(result[2].id).toBe('A-01')
  })

  it('name なら名前順になる', () => {
    const todayProduction = { 'A-01': 100, 'B-02': 300, 'C-03': 200 }
    const result = sortEquipment(list, 'name', todayProduction)

    expect(result[0].name).toBe('プレス機 A-01')
    expect(result[1].name).toBe('プレス機 B-01')
    expect(result[2].name).toBe('プレス機 C-01')
  })

  it('listは変わらない', () => {
    const todayProduction = { 'A-01': 100, 'B-02': 300, 'C-03': 200 }
    const signal = list[0].id

    sortEquipment(list, 'produced', todayProduction)

    expect(signal).toBe(list[0].id)
  })
})
