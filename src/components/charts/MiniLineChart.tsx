import { Activity } from 'lucide-react'
import { EmptyState } from '../ui'

export interface TrendPoint {
  label: string
  systolic: number
  diastolic: number
}

export interface MiniLineChartProps {
  data: TrendPoint[]
  emptyTitle?: string
  emptyDescription?: string
}

export function MiniLineChart({
  data,
  emptyTitle = 'No blood pressure trends yet',
  emptyDescription = 'Record blood pressure readings to visualize your systolic and diastolic trends.',
}: MiniLineChartProps) {
  if (data.length === 0) {
    return (
      <EmptyState
        icon={<Activity className="h-5 w-5" />}
        title={emptyTitle}
        description={emptyDescription}
        className="py-8"
      />
    )
  }

  const width = 480
  const height = 180
  const padX = 34
  const padY = 20

  const values = data.flatMap((d) => [d.systolic, d.diastolic])
  const minV = Math.max(40, Math.min(...values) - 10)
  const maxV = Math.max(minV + 20, Math.max(...values) + 10)

  const xFor = (idx: number) =>
    data.length === 1 ? width / 2 : padX + (idx / (data.length - 1)) * (width - padX * 2)
  const yFor = (val: number) =>
    height - padY - ((val - minV) / (maxV - minV)) * (height - padY * 2)

  const sysPoints = data.map((d, i) => `${xFor(i)},${yFor(d.systolic)}`).join(' ')
  const diaPoints = data.map((d, i) => `${xFor(i)},${yFor(d.diastolic)}`).join(' ')

  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-600" />
          Systolic (mmHg)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-hydration-500" />
          Diastolic (mmHg)
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-44 overflow-visible"
        role="img"
        aria-label="Blood pressure trend chart"
      >
        {[0, 0.5, 1].map((tick) => {
          const val = Math.round(minV + tick * (maxV - minV))
          const y = yFor(val)
          return (
            <g key={tick}>
              <line
                x1={padX}
                x2={width - padX}
                y1={y}
                y2={y}
                stroke="#e2e8f0"
                strokeDasharray="4 4"
              />
              <text x={padX - 6} y={y + 4} textAnchor="end" fontSize="10" fill="#64748b">
                {val}
              </text>
            </g>
          )
        })}

        {data.length > 1 && (
          <>
            <polyline
              fill="none"
              stroke="#6a4cff"
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={sysPoints}
            />
            <polyline
              fill="none"
              stroke="#2196f3"
              strokeWidth="2.5"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={diaPoints}
            />
          </>
        )}

        {data.map((d, i) => (
          <g key={`${d.label}-${i}`}>
            <circle cx={xFor(i)} cy={yFor(d.systolic)} r="4" fill="#6a4cff" />
            <circle cx={xFor(i)} cy={yFor(d.diastolic)} r="4" fill="#2196f3" />
            <text
              x={xFor(i)}
              y={height - 2}
              textAnchor="middle"
              fontSize="10"
              fill="#64748b"
            >
              {d.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}
