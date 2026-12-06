// ④見せる係: 「24時間 / 7日間」の切り替えボタン
type PeriodToggleProps = {
  value: number
  onChange: (hours: number) => void
}

const OPTIONS = [
  { hours: 24, label: '24時間' },
  { hours: 168, label: '7日間' },
]

export function PeriodToggle({ value, onChange }: PeriodToggleProps) {
  return (
    <div className="inline-flex overflow-hidden rounded-md border border-slate-300">
      {OPTIONS.map((opt) => (
        <button
          key={opt.hours}
          type="button"
          onClick={() => onChange(opt.hours)}
          className={
            opt.hours === value
              ? 'bg-slate-800 px-3 py-1 text-sm text-white'
              : 'bg-white px-3 py-1 text-sm text-slate-700 hover:bg-slate-100'
          }
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
