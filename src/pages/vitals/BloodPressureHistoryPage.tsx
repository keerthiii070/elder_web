import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, CheckCircle2, Heart, TrendingUp } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { vitalsService } from '../../services'
import type { BloodPressureRecord } from '../../types/api'

function getBPStatus(systolic: number, diastolic: number): string {
  if (systolic >= 180 || diastolic >= 120) return 'CRISIS'
  if (systolic >= 140 || diastolic >= 90) return 'STAGE 2'
  if (systolic >= 130 || diastolic >= 80) return 'STAGE 1'
  if (systolic >= 120 && diastolic < 80) return 'ELEVATED'
  if (systolic < 120 && diastolic < 80) return 'OPTIMAL'
  return 'NORMAL'
}

function getBPStatusColor(status: string): string {
  switch (status) {
    case 'NORMAL':
    case 'OPTIMAL':
      return '#4CAF50'
    case 'ELEVATED':
      return '#FFC107'
    case 'STAGE 1':
      return '#FF9800'
    case 'STAGE 2':
      return '#F44336'
    case 'CRISIS':
      return '#B71C1C'
    default:
      return '#4CAF50'
  }
}

export function BloodPressureHistoryPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [records, setRecords] = useState<BloodPressureRecord[]>([])

  useEffect(() => {
    if (!user?.email) return
    void vitalsService.getBloodPressureHistory(user.email).then((res) => {
      if (res.status) setRecords(res.records ?? [])
    })
  }, [user?.email])

  const averageSystolic = records.length
    ? Math.round(records.reduce((a, b) => a + b.systolic, 0) / records.length)
    : 0
  const averageDiastolic = records.length
    ? Math.round(records.reduce((a, b) => a + b.diastolic, 0) / records.length)
    : 0
  const averageStatus = getBPStatus(averageSystolic, averageDiastolic)

  const grouped = useMemo(() => {
    const today = new Date().toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
    const map = new Map<string, BloodPressureRecord[]>()
    const sorted = [...records].sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    )
    for (const r of sorted) {
      const label = new Date(r.timestamp).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
      const key = label === today ? 'TODAY' : label.toUpperCase()
      map.set(key, [...(map.get(key) ?? []), r])
    }
    return Array.from(map.entries())
  }, [records])

  return (
    <div
      className="min-h-screen px-5 sm:px-8 py-6 pb-12"
      style={{ background: 'linear-gradient(180deg, #E3DFFF 0%, #F3E7FF 100%)' }}
    >
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#6A4CFF]"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[20px] font-bold text-black">History</h1>
          <button
            type="button"
            onClick={() => navigate('/vitals/blood-pressure/trends')}
            aria-label="Trends"
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#6A4CFF]"
          >
            <Calendar className="w-5 h-5" />
          </button>
        </header>

        {/* Average Card */}
        <div
          className="rounded-[32px] p-6 text-white"
          style={{ background: 'linear-gradient(90deg, #8E76FF 0%, #6A4CFF 100%)' }}
        >
          <p className="text-[12px] font-bold tracking-[1px] text-white/80">
            AVERAGE THIS WEEK
          </p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
            <div className="flex items-baseline gap-2">
              <span className="text-[40px] font-bold leading-none tabular-nums">
                {averageSystolic}/{averageDiastolic}
              </span>
              <span className="text-[14px] text-white/80">mmHg</span>
            </div>
            <span className="px-3 py-1 rounded-[16px] bg-white/20 text-[12px] font-semibold">
              {averageStatus}
            </span>
          </div>
        </div>

        {/* Grouped List */}
        {grouped.length === 0 ? (
          <p className="text-center text-gray-600 py-10 text-[15px]">No readings recorded yet</p>
        ) : (
          <div className="space-y-6">
            {grouped.map(([dateLabel, items]) => (
              <section key={dateLabel} className="space-y-3">
                <h2 className="text-[14px] font-bold text-[#6E7191]">{dateLabel}</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {items.map((record, i) => {
                    const status = getBPStatus(record.systolic, record.diastolic)
                    const color = getBPStatusColor(status)
                    const timeStr = new Date(record.timestamp).toLocaleTimeString(undefined, {
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                    return (
                      <div
                        key={`${record.timestamp}-${i}`}
                        className="rounded-[24px] bg-white p-4 flex items-center gap-4"
                      >
                        <div
                          className="w-12 h-12 rounded-[16px] flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${color}1A`, color }}
                        >
                          {status === 'NORMAL' || status === 'OPTIMAL' ? (
                            <CheckCircle2 className="w-6 h-6" />
                          ) : (
                            <TrendingUp className="w-6 h-6" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[22px] font-bold text-black tabular-nums">
                              {record.systolic}/{record.diastolic}
                            </span>
                            <span
                              className="px-2 py-0.5 rounded-[8px] text-[10px] font-bold"
                              style={{ backgroundColor: `${color}1A`, color }}
                            >
                              {status}
                            </span>
                          </div>
                          <div className="mt-1 flex items-center justify-between text-[12px] text-gray-500">
                            <span>{timeStr}</span>
                            <span className="inline-flex items-center gap-1">
                              <Heart className="w-3.5 h-3.5 text-[#FF5A79] fill-[#FF5A79]" />
                              {record.pulse} bpm
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
