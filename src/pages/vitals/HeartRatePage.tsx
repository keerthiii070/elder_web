import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { useToast } from '../../components/ui'
import { useAuth } from '../../hooks/useAuth'
import { getErrorMessage, vitalsService } from '../../services'
import type { HeartRateHistoryRecord, HeartRateReading } from '../../types/api'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function toDateKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function formatMonthYear(d: Date): string {
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
}

function formatSelectedDate(d: Date): string {
  return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
}

function formatCardDateTime(dateStr: string, timeStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return `${dateStr}, ${timeStr}`
  const md = parsed.toLocaleDateString('en-US', { month: 'short', day: '2-digit' })
  return `${md}, ${timeStr}`
}

function statusDisplay(status?: string): { label: string; color: string; bg: string } {
  if (status === 'LOW') return { label: 'Slow', color: '#FFA726', bg: '#FFF3E0' }
  if (status === 'HIGH') return { label: 'High', color: '#F44336', bg: '#FFEBEE' }
  return { label: 'Healthy', color: '#4CAF50', bg: '#E8F5E9' }
}

export function HeartRatePage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { showToast } = useToast()
  const email = user?.email ?? ''

  const [selectedTab, setSelectedTab] = useState<0 | 1>(0)
  const [bpmInput, setBpmInput] = useState('')
  const [latest, setLatest] = useState<HeartRateReading | null>(null)
  const [records, setRecords] = useState<HeartRateHistoryRecord[]>([])
  const [justSaved, setJustSaved] = useState<HeartRateReading | null>(null)
  const [saving, setSaving] = useState(false)

  // Calendar state matching Android HistoryTabContent
  const today = useMemo(() => new Date(), [])
  const todayKey = useMemo(() => toDateKey(today), [today])
  const [currentMonth, setCurrentMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  )
  const [selectedDate, setSelectedDate] = useState(() => new Date(today))
  const [showDisclaimer, setShowDisclaimer] = useState(false)

  const loadHistory = useCallback(async () => {
    if (!email) return
    try {
      const res = await vitalsService.getHeartRateHistory(email)
      if (res.status) {
        setLatest(res.data ?? null)
        setRecords(res.records ?? [])
      }
    } catch {
      // handled gracefully
    }
  }, [email])

  useEffect(() => {
    void loadHistory()
  }, [loadHistory])

  const handleSave = async () => {
    const val = Number(bpmInput)
    if (!val || val < 40 || val > 190) {
      showToast({ type: 'warning', title: 'Enter BPM between 40 and 190' })
      return
    }
    setSaving(true)
    try {
      const res = await vitalsService.addHeartRate(email, val)
      if (res.status && res.data) {
        setLatest(res.data)
        setJustSaved(res.data)
        setBpmInput('')
        await loadHistory()
        showToast({ type: 'success', title: `Heart rate saved: ${val} bpm` })
      } else {
        showToast({ type: 'error', title: res.message || 'Save failed' })
      }
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    } finally {
      setSaving(false)
    }
  }

  const getStatusMeta = (status?: string) => {
    if (status === 'LOW') {
      return { msg: 'Your heart rate is lower than average.', color: '#FFA726' }
    }
    if (status === 'HIGH') {
      return { msg: 'Your heart rate is higher than average.', color: '#F44336' }
    }
    return { msg: 'Your heart rate is normal.', color: '#4CAF50' }
  }

  const statusMeta = getStatusMeta(justSaved?.status ?? latest?.status)

  // Group records by YYYY-MM-DD for calendar dots and selected-day list
  const recordsByDate = useMemo(() => {
    const map = new Map<string, HeartRateHistoryRecord[]>()
    for (const r of records) {
      const arr = map.get(r.date) ?? []
      arr.push(r)
      map.set(r.date, arr)
    }
    return map
  }, [records])

  const selectedDateKey = toDateKey(selectedDate)
  const dayRecords = useMemo(
    () =>
      [...(recordsByDate.get(selectedDateKey) ?? [])].sort(
        (a, b) => (b.timestamp ?? 0) - (a.timestamp ?? 0),
      ),
    [recordsByDate, selectedDateKey],
  )

  const latestForDay = dayRecords[0] ?? null

  // Calendar grid (6 rows x 7 cols matching Android)
  const firstDayIndex = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1,
  ).getDay()
  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0,
  ).getDate()

  return (
    <div className="min-h-screen bg-[#F8F9FE] flex flex-col pb-10">
      <header className="h-16 px-4 sm:px-8 flex items-center gap-2 bg-[#F8F9FE]">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Back"
          className="p-2 rounded-full hover:bg-white"
        >
          <ArrowLeft className="w-5 h-5 text-[#1A1C1E]" />
        </button>
        <h1 className="text-[20px] font-bold text-[#1A1C1E]">Heart Rate</h1>
      </header>

      <div className="max-w-4xl w-full mx-auto px-5 sm:px-8 space-y-5">
        {/* Tab Switcher matching Android */}
        <div className="rounded-[25px] bg-[#EBEBEB] p-1 grid grid-cols-2">
          <button
            type="button"
            onClick={() => {
              setSelectedTab(0)
              setJustSaved(null)
            }}
            className={`h-9 rounded-[25px] text-[14px] font-semibold transition-colors ${
              selectedTab === 0 ? 'bg-white text-black shadow-xs' : 'text-gray-500'
            }`}
          >
            Measure
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedTab(1)
              void loadHistory()
            }}
            className={`h-9 rounded-[25px] text-[14px] font-semibold transition-colors ${
              selectedTab === 1 ? 'bg-white text-black shadow-xs' : 'text-gray-500'
            }`}
          >
            History
          </button>
        </div>

        <h2 className="text-[18px] font-bold text-[#1A1C1E]">Recent record</h2>

        {selectedTab === 0 ? (
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col items-center text-center py-6">
              <div className="relative w-[260px] h-[260px] rounded-full bg-[#FFEBEE]/80 flex items-center justify-center">
                <div className="w-[200px] h-[200px] rounded-full bg-white flex flex-col items-center justify-center shadow-sm">
                  <img
                    src="/drawables/heart3d.png"
                    alt="Heart"
                    className="w-[120px] h-[120px] object-contain"
                  />
                  {justSaved && (
                    <span className="text-[28px] font-black text-[#1A1C1E] tabular-nums -mt-1">
                      {justSaved.bpm} bpm
                    </span>
                  )}
                </div>
              </div>

              {justSaved ? (
                <div className="mt-6 space-y-3 w-full max-w-sm">
                  <p className="text-[20px] font-bold text-[#1A1C1E]">Measurement Complete</p>
                  <p className="font-semibold text-[15px]" style={{ color: statusMeta.color }}>
                    {statusMeta.msg}
                  </p>
                  <button
                    type="button"
                    onClick={() => setJustSaved(null)}
                    className="w-full h-[50px] rounded-[12px] bg-[#6A5DF6] text-white text-[16px] font-bold"
                  >
                    Measure Again
                  </button>
                </div>
              ) : (
                <p className="mt-6 text-[22px] font-semibold text-gray-500 leading-snug">
                  Enter BPM below
                  <br />
                  to save reading
                </p>
              )}
            </div>

            <div className="lg:col-span-6 rounded-[24px] bg-white p-6 shadow-sm space-y-4">
              <p className="text-[13px] text-gray-500 leading-relaxed">
                Web browsers cannot read camera-flash PPG pulse waveforms directly. Enter a pulse
                reading (40–190 BPM) to save it to your ElderEase health record.
              </p>
              <input
                type="number"
                min={40}
                max={190}
                placeholder="Enter BPM (40–190)"
                value={bpmInput}
                onChange={(e) => setBpmInput(e.target.value)}
                className="w-full h-[56px] px-4 rounded-[16px] bg-[#F8F9FE] border border-gray-200 text-[20px] font-bold text-center"
              />
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave()}
                className="w-full h-[52px] rounded-[12px] bg-[#6A5DF6] hover:bg-[#5B4EE6] text-white text-[16px] font-bold flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {saving && <Loader2 className="w-5 h-5 animate-spin" />}
                Save Heart Rate
              </button>
            </div>
          </div>
        ) : (
          /* ---------- HISTORY TAB CONTENT (Android Calendar Parity) ---------- */
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Left column: Summary Card + Test Now + Bpm Calendar */}
            <div className="lg:col-span-7 space-y-4">
              {/* Top Summary Card */}
              {latestForDay ? (
                (() => {
                  const st = statusDisplay(latestForDay.status)
                  return (
                    <div className="rounded-[20px] bg-white p-4 shadow-xs flex items-center gap-3">
                      <div className="w-[52px] h-[52px] rounded-full bg-[#FFE5E5] flex items-center justify-center shrink-0">
                        <img
                          src="/drawables/heart3d.png"
                          alt="Heart"
                          className="w-[30px] h-[30px] object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[14px] text-gray-500">
                          {formatSelectedDate(selectedDate)}
                        </p>
                        <p className="text-[22px] font-bold text-[#1A1C1E]">
                          {latestForDay.bpm} Bpm
                        </p>
                      </div>
                      <span
                        className="px-3 py-1.5 rounded-[20px] text-[14px] font-semibold"
                        style={{ backgroundColor: '#E8F5E9', color: st.color }}
                      >
                        {st.label}
                      </span>
                    </div>
                  )
                })()
              ) : (
                <div className="rounded-[20px] bg-white p-4 shadow-xs">
                  <p className="text-[14px] text-gray-500">
                    {formatSelectedDate(selectedDate)}
                  </p>
                  <p className="mt-1 text-[16px] font-medium text-[#1A1C1E]">
                    No record for this day
                  </p>
                </div>
              )}

              {/* Test Now Button */}
              <button
                type="button"
                onClick={() => setSelectedTab(0)}
                className="w-full h-[46px] rounded-[24px] font-semibold text-[#6A5DF6] transition-colors hover:brightness-95"
                style={{ backgroundColor: 'rgba(106, 93, 246, 0.08)' }}
              >
                Test Now
              </button>

              {/* Bpm Calendar */}
              <div className="pt-2 space-y-2.5">
                <h3 className="text-[18px] font-semibold text-[#1A1C1E]">Bpm Calendar</h3>

                <div className="flex items-center justify-between">
                  <span className="text-[18px] font-bold text-[#1A1C1E]">
                    {formatMonthYear(currentMonth)}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label="Previous month"
                      onClick={() =>
                        setCurrentMonth(
                          (m) => new Date(m.getFullYear(), m.getMonth() - 1, 1),
                        )
                      }
                      className="px-2.5 py-1 text-[18px] text-[#1A1C1E] hover:bg-white rounded-full"
                    >
                      &lt;
                    </button>
                    <button
                      type="button"
                      aria-label="Next month"
                      onClick={() =>
                        setCurrentMonth(
                          (m) => new Date(m.getFullYear(), m.getMonth() + 1, 1),
                        )
                      }
                      className="px-2.5 py-1 text-[18px] text-[#1A1C1E] hover:bg-white rounded-full"
                    >
                      &gt;
                    </button>
                  </div>
                </div>

                {/* Weekdays */}
                <div className="grid grid-cols-7 text-center text-[12px] text-gray-500 pt-1">
                  {WEEKDAYS.map((day) => (
                    <span key={day}>{day}</span>
                  ))}
                </div>

                {/* 6x7 Calendar Grid */}
                <div className="grid grid-cols-7 gap-y-1">
                  {Array.from({ length: 42 }).map((_, idx) => {
                    const dayNum = idx - firstDayIndex + 1
                    if (dayNum < 1 || dayNum > daysInMonth) {
                      return <div key={idx} className="aspect-square" />
                    }
                    const dateObj = new Date(
                      currentMonth.getFullYear(),
                      currentMonth.getMonth(),
                      dayNum,
                    )
                    const key = toDateKey(dateObj)
                    const isSelected = key === selectedDateKey
                    const hasRecord = (recordsByDate.get(key)?.length ?? 0) > 0
                    const isToday = key === todayKey

                    return (
                      <div key={idx} className="flex items-center justify-center p-1">
                        <button
                          type="button"
                          onClick={() => setSelectedDate(dateObj)}
                          className="w-full max-w-[46px] aspect-square rounded-full flex flex-col items-center justify-center transition-colors"
                          style={{
                            backgroundColor: isSelected ? '#6A5DF6' : '#F5F5F5',
                          }}
                        >
                          <span
                            className={`text-[14px] leading-none ${
                              isSelected ? 'font-bold text-white' : 'font-medium text-black'
                            }`}
                          >
                            {dayNum}
                          </span>
                          {(hasRecord || isToday) && (
                            <span
                              className="w-1.5 h-1.5 rounded-full mt-1"
                              style={{
                                backgroundColor: isSelected
                                  ? '#FFFFFF'
                                  : hasRecord
                                    ? '#6A5DF6'
                                    : '#CCCCCC',
                              }}
                            />
                          )}
                        </button>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Right column: Day History List + Disclaimer */}
            <div className="lg:col-span-5 space-y-3">
              <h3 className="text-[18px] font-semibold text-[#1A1C1E]">History</h3>

              {dayRecords.length === 0 ? (
                <div className="py-10 text-center">
                  <p className="text-[18px] font-medium text-gray-500">No Record</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {dayRecords.map((rec, i) => {
                    const st = statusDisplay(rec.status)
                    return (
                      <div
                        key={rec.id ?? `${rec.date}-${rec.time}-${i}`}
                        className="rounded-[18px] bg-white p-3.5 shadow-xs flex items-center gap-2.5"
                      >
                        <div className="flex items-baseline shrink-0">
                          <span className="text-[24px] font-bold text-[#1A1C1E] tabular-nums">
                            {rec.bpm}
                          </span>
                          <span className="text-[14px] text-[#1A1C1E] ml-1">bpm</span>
                        </div>
                        <span
                          className="w-[2px] h-6 shrink-0"
                          style={{ backgroundColor: st.color }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-[15px]" style={{ color: st.color }}>
                            {st.label}
                          </p>
                          <p className="text-[12px] text-gray-500">
                            {formatCardDateTime(rec.date, rec.time)}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => setShowDisclaimer(true)}
                  className="py-3 text-[14px] font-medium text-gray-500 hover:underline"
                >
                  Disclaimer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Disclaimer Bottom Sheet / Modal matching Android */}
      {showDisclaimer && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-0 sm:p-6"
          onClick={() => setShowDisclaimer(false)}
        >
          <div
            className="w-full sm:max-w-lg rounded-t-[24px] sm:rounded-[24px] bg-white p-5 space-y-3 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[20px] font-bold text-[#1A1C1E]">Disclaimer</h2>
              <button
                type="button"
                onClick={() => setShowDisclaimer(false)}
                className="text-[#6A5DF6] font-medium px-2 py-1"
              >
                Close
              </button>
            </div>
            <p className="text-[14px] text-gray-700 leading-relaxed whitespace-pre-line">
              {
                "This heart rate feature uses your phone's camera and flash to estimate your pulse using photoplethysmography (PPG). Readings may be affected by movement, lighting, device hardware, and finger placement.\n\nThis app is for wellness and informational purposes only and is not intended for medical diagnosis or emergency use. Always consult a healthcare professional for any health concerns."
              }
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
