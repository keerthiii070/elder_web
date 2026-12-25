import { useMemo } from 'react'
import { Droplets } from 'lucide-react'
import { EmptyState } from '../ui'

export interface BarPoint {
  label: string
  value: number
  sublabel?: string
}

export interface MiniBarChartProps {
  data: BarPoint[]
  goal?: number
  unit?: string
  colorClass?: string
  emptyTitle?: string
  emptyDescription?: string
}

export function MiniBarChart({
  data,
  goal,
  unit = 'ml',
  colorClass = 'bg-hydration-500',
  emptyTitle = 'No hydration history yet',
  emptyDescription = 'Log water intake to see your 7-day chart here.',
}: MiniBarChartProps) {
  const maxVal = useMemo(() => {
    const highest = Math.max(...data.map((d) => d.value), goal ?? 0, 1)
    return highest
  }, [data, goal])

  if (data.length === 0) {
    return (
      <EmptyState
        icon={<Droplets className="h-5 w-5" />}
        title={emptyTitle}
        description={emptyDescription}
        className="py-8"
      />
    )
  }

  return (
    <div className="space-y-3">
      <div className="relative h-44 flex items-end gap-2 sm:gap-3 pt-6 px-1">
        {goal && goal > 0 && (
          <div
            className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-brand-300 flex justify-end"
            style={{ bottom: `${Math.min((goal / maxVal) * 100, 100)}%` }}
          >
            <span className="-mt-5 rounded bg-brand-50 px-1.5 py-0.5 text-[10px] font-semibold text-brand-700 tabular-nums">
              Goal {goal} {unit}
            </span>
          </div>
        )}

        {data.map((item) => {
          const pct = Math.max(4, Math.min(100, (item.value / maxVal) * 100))
          return (
            <div key={item.label} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end min-w-0">
              <span className="text-[11px] font-semibold text-slate-600 tabular-nums truncate">
                {item.value}
              </span>
              <div className="w-full max-w-[44px] h-[calc(100%-2.5rem)] flex items-end rounded-lg bg-slate-100 overflow-hidden">
                <div
                  className={`w-full rounded-t-lg transition-all duration-300 ${colorClass}`}
                  style={{ height: `${pct}%` }}
                  title={`${item.sublabel ?? item.label}: ${item.value} ${unit}`}
                />
              </div>
              <span className="text-[11px] font-medium text-slate-500 truncate">{item.label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
