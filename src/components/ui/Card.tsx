// ④見せる係: 白い背景・角丸・影のついたカードの外枠（中身は children で受け取る）
import type { ReactNode } from 'react'

type CardProps = {
  title?: string
  children: ReactNode
}

export function Card({ title, children }: CardProps) {
  return (
    <section className="rounded-lg bg-white p-4 shadow-sm">
      {title && <h2 className="mb-2 font-bold">{title}</h2>}
      {children}
    </section>
  )
}
