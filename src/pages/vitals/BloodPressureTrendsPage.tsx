import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar } from 'lucide-react'
import { MiniLineChart } from '../../components/charts/MiniLineChart'
import { useAuth } from '../../hooks/useAuth'
import { vitalsService } from '../../services'
import type { BloodPressureRecord } from '../../types/api'

const tabs = [
  { label: 'Daily', days: 1, title: 'Daily Outlook', xLabels: ['6AM', '9AM', '12PM', '3PM', '6PM', '9PM', '12AM'] },
  { label: 'Weekly', days: 7, title: 'Weekly Outlook', xLabels: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'] },
  { label: 'Monthly', days: 30, title: 'Monthly Outlook', xLabels: ['W1', 'W2', 'W3', 'W4'] },
]

export function BloodPressureTrendsPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [selectedTab, setSelectedTab] = useState(1)
  const [records, setRecords] = useState<BloodPressureRecord[]>([])

  useEffect(() => {
    if (!user?.email) return
    void vitalsService.getBloodPressureTrends(user.email, tabs[selectedTab].days).then((res) => {
      if (res.status) setRecords(res.records ?? [])
    })
  }, [user?.email, selectedTab])

  const averageSystolic = records.length
    ? Math.round(records.reduce((a, b) => a + b.systolic, 0) / records.length)
    : 0
  const averageDiastolic = records.length
    ? Math.round(records.reduce((a, b) => a + b.diastolic, 0) / records.length)
    : 0

  const dateText = useMemo(() => {
    const end = new Date()
    const fmt = (d: Date) => d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    if (selectedTab === 0) return fmt(end)
    const start = new Date(end)
    start.setDate(start.getDate() - tabs[selectedTab].days)
    return `${fmt(start)} - ${fmt(end)}`
  }, [selectedTab])

  const chartData = useMemo(
    () =>
      records.map((r) => ({
        label: new Date(r.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        systolic: r.systolic,
        diastolic: r.diastolic,
      })),
    [records],
  )

  return (
    <div
      className="min-h-screen px-6 sm:px-10 py-6 pb-12"
      style={{ background: 'linear-gradient(180deg, #E3DFFF 0%, #F3E7FF 100%)' }}
    >
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-12 h-12 rounded-full bg-white/50 hover:bg-white flex items-center justify-center text-[#2E2E5D]"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="flex-1 text-[22px] font-bold text-[#1D1617] leading-tight">
            Blood Pressure Trends
          </h1>
          <div className="w-12 h-12 rounded-full bg-white/50 flex items-center justify-center text-[#6A4CFF]">
            <Calendar className="w-6 h-6" />
          </div>
        </header>

        {/* Tab Selector */}
        <div className="h-[56px] w-full rounded-[28px] bg-white/40 p-1 grid grid-cols-3">
          {tabs.map((tab, idx) => (
            <button
              key={tab.label}
              type="button"
              onClick={() => setSelectedTab(idx)}
              className={`rounded-[24px] text-[16px] transition-colors ${
                selectedTab === idx
                  ? 'bg-white font-bold text-[#1D1617]'
                  : 'font-medium text-[#4B4B4B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Chart Card */}
        <div className="rounded-[32px] bg-white p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[20px] font-bold text-[#1D1617]">{tabs[selectedTab].title}</h2>
              <p className="text-[14px] text-gray-500">{dateText}</p>
            </div>
            <div className="flex items-center gap-3 text-[12px] font-bold text-[#1D1617]">
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-[#8E76FF]" /> SYS
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-[#C7BFFF]" /> DIA
              </span>
            </div>
          </div>

          <div className="min-h-[180px] flex items-center justify-center">
            {chartData.length > 0 ? (
              <div className="w-full">
                <MiniLineChart data={chartData} />
              </div>
            ) : (
              <p className="text-gray-300 text-[15px]">No data for this period</p>
            )}
          </div>

          <div className="flex justify-between text-[10px] font-bold text-gray-300">
            {tabs[selectedTab].xLabels.map((lbl) => (
              <span key={lbl}>{lbl}</span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-[24px] bg-[#F7F8F8] p-4">
              <p className="text-[12px] font-bold text-gray-500 leading-[14px]">
                AVG
                <br />
                SYSTOLIC
              </p>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-[28px] font-bold text-[#8E76FF] tabular-nums">
                  {averageSystolic}
                </span>
                <span className="text-[12px] text-gray-500">mmHg</span>
              </div>
            </div>
            <div className="rounded-[24px] bg-[#F7F8F8] p-4">
              <p className="text-[12px] font-bold text-gray-500 leading-[14px]">
                AVG
                <br />
                DIASTOLIC
              </p>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-[28px] font-bold text-[#C7BFFF] tabular-nums">
                  {averageDiastolic}
                </span>
                <span className="text-[12px] text-gray-500">mmHg</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
