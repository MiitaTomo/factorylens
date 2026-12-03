import type { ReactNode } from 'react'

type CardProps = {
  title?: string
  children: ReactNode
}

// TODO: KPIカードやグラフの外枠に使う汎用カード。見た目を整える
export function Card({ title, children }: CardProps) {
  return (
    <section>
      {title && <h2>{title}</h2>}
      {children}
    </section>
  )
}
