import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Bell, Minus, Plus, Trash2 } from 'lucide-react'
import { useToast } from '../../components/ui'
import { useAuth } from '../../hooks/useAuth'
import { getErrorMessage, hydrationService } from '../../services'

const TIMES_KEY = 'water_reminder_times'
const INTERVAL_KEY = 'water_reminder_interval'

export function WaterTrackerPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { showToast } = useToast()
  const email = user?.email ?? ''

  const [currentIntake, setCurrentIntake] = useState(0)
  const [dailyTarget, setDailyTarget] = useState(2000)
  const selectedCup = 200
  const [reminderOn, setReminderOn] = useState(true)
  const [showDialog, setShowDialog] = useState(false)
  const [acting, setActing] = useState(false)

  const [waterTimes, setWaterTimes] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(TIMES_KEY)
      return saved ? (JSON.parse(saved) as string[]) : []
    } catch {
      return []
    }
  })
  const [newTime, setNewTime] = useState('14:00')
  const [intervalHours, setIntervalHours] = useState<number>(() => {
    const raw = Number(localStorage.getItem(INTERVAL_KEY))
    return raw >= 1 && raw <= 6 ? raw : 2
  })

  const loadToday = useCallback(async () => {
    if (!email) return
    try {
      const res = await hydrationService.getWaterToday(email)
      if (res.status) {
        setCurrentIntake(res.todayTotal)
        setDailyTarget(res.dailyTarget || 2000)
      }
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    }
  }, [email, showToast])

  useEffect(() => {
    void loadToday()
  }, [loadToday])

  const addWater = async () => {
    if (!email || acting) return
    setActing(true)
    try {
      const res = await hydrationService.addWaterIntake(email, selectedCup)
      if (!res.status) {
        showToast({ type: 'warning', title: res.message || 'Limit reached' })
        return
      }
      setCurrentIntake(res.todayTotal)
      showToast({ type: 'success', title: `Added ${selectedCup} ml` })
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    } finally {
      setActing(false)
    }
  }

  const removeWater = async () => {
    if (!email || acting || currentIntake < selectedCup) return
    setActing(true)
    try {
      const res = await hydrationService.removeWaterIntake(email)
      if (!res.status) {
        showToast({ type: 'warning', title: res.message || 'No intake to remove' })
        return
      }
      setCurrentIntake(res.todayTotal)
      showToast({ type: 'info', title: `Removed ${res.removed ?? ''} ml` })
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    } finally {
      setActing(false)
    }
  }

  const addTime = () => {
    if (!newTime) return
    const updated = Array.from(new Set([...waterTimes, newTime])).sort()
    setWaterTimes(updated)
    localStorage.setItem(TIMES_KEY, JSON.stringify(updated))
    showToast({ type: 'success', title: `Water reminder added at ${newTime}` })
  }

  const deleteTime = (idx: number) => {
    const updated = waterTimes.filter((_, i) => i !== idx)
    setWaterTimes(updated)
    localStorage.setItem(TIMES_KEY, JSON.stringify(updated))
  }

  const fillPct = Math.min(100, Math.round((currentIntake / Math.max(dailyTarget, 1)) * 100))

  return (
    <div className="relative min-h-screen bg-[#F0F8FF] flex flex-col overflow-hidden">
      {/* Rising Animated Blue Wave */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 transition-all duration-700"
        style={{
          height: `${Math.max(12, fillPct * 0.65)}%`,
          background: 'linear-gradient(180deg, #BBDEFB 0%, #2196F3 100%)',
        }}
      >
        <svg
          className="absolute -top-8 left-0 w-[200%] h-10 animate-wave"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C150,90 350,0 600,50 C850,100 1050,10 1200,50 L1200,120 L0,120 Z"
            fill="#BBDEFB"
          />
        </svg>
      </div>

      {/* Left Vertical Scale */}
      <div className="pointer-events-none hidden sm:flex absolute left-4 top-20 bottom-6 flex-col justify-between items-start z-10">
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} className="w-3 h-0.5 bg-black/30" />
        ))}
        <span className="text-[10px] font-medium text-black/60">{dailyTarget} ml</span>
      </div>

      {/* TopAppBar */}
      <header className="relative z-10 h-16 px-4 sm:px-8 flex items-center justify-between bg-[#F0F8FF]/85 backdrop-blur-xs">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => navigate(-1)} aria-label="Back" className="p-2 rounded-full hover:bg-white/70">
            <ArrowLeft className="w-5 h-5 text-[#1A1C1E]" />
          </button>
          <h1 className="text-[20px] font-bold text-[#1A1C1E]">Water Intake</h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowDialog(true)}
            aria-label="Reminder Settings"
            className="p-2 rounded-full hover:bg-white/70"
          >
            <Bell className="w-5 h-5 text-[#1A1C1E]" />
          </button>
          <label className="flex items-center gap-2 cursor-pointer">
            <span className="text-[12px] font-medium text-[#1A1C1E]">Reminder</span>
            <input
              type="checkbox"
              checked={reminderOn}
              onChange={(e) => {
                setReminderOn(e.target.checked)
                if (e.target.checked && 'Notification' in window) {
                  void Notification.requestPermission()
                }
              }}
              className="sr-only peer"
            />
            <span className="w-10 h-5.5 bg-gray-300 peer-checked:bg-[#2196F3] rounded-full relative transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:w-4.5 after:h-4.5 after:transition-transform peer-checked:after:translate-x-4.5" />
          </label>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-10 text-center">
        <p className="text-[72px] font-bold text-[#2196F3] leading-none tabular-nums">
          {currentIntake}
        </p>
        <p className="text-[16px] text-gray-500 mt-1">/{dailyTarget} ml (Daily Limit)</p>

        {/* Control Panel matching Android */}
        <div className="mt-8 h-[56px] rounded-[16px] bg-white/95 border border-[#2196F3]/40 flex items-center px-2 shadow-sm">
          <button
            type="button"
            disabled={acting || currentIntake < selectedCup}
            onClick={() => void removeWater()}
            aria-label="Remove water"
            className="w-11 h-11 flex items-center justify-center text-[#2196F3] disabled:opacity-40"
          >
            <Minus className="w-5 h-5" />
          </button>

          <span className="w-px h-full bg-[#2196F3]/20" />

          <div className="px-5 flex flex-col items-center justify-center">
            <img src="/drawables/drink.png" alt="Cup" className="w-[26px] h-[26px] object-contain" />
            <span className="text-[11px] text-[#1A1C1E]">{selectedCup}ml</span>
          </div>

          <span className="w-px h-full bg-[#2196F3]/20" />

          <button
            type="button"
            disabled={acting}
            onClick={() => void addWater()}
            aria-label="Add water"
            className="w-11 h-11 flex items-center justify-center text-[#2196F3] disabled:opacity-40"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-4 text-[12px] text-gray-500">Daily limit is set in Profile</p>
      </main>

      {/* Reminder Settings Dialog */}
      {showDialog && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-6"
          onClick={() => setShowDialog(false)}
        >
          <div
            className="w-full max-w-sm rounded-[24px] bg-white p-6 space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-[20px] font-bold text-[#1A1C1E]">Water Reminder Settings</h2>

            <div className="flex items-center gap-2">
              <input
                type="time"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="flex-1 h-10 px-3 rounded-[12px] border border-gray-300 text-[14px]"
              />
              <button
                type="button"
                onClick={addTime}
                className="h-10 px-4 rounded-[12px] bg-[#2196F3] text-white text-[13px] font-bold"
              >
                ➕ Add Reminder Time
              </button>
            </div>

            {waterTimes.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-[14px] font-semibold text-[#1A1C1E]">Reminder Times</p>
                {waterTimes.map((t, i) => (
                  <div key={`${t}-${i}`} className="flex items-center justify-between text-[14px] text-gray-700">
                    <span>• {t}</span>
                    <button
                      type="button"
                      onClick={() => deleteTime(i)}
                      aria-label="Delete Time"
                      className="p-1.5 text-gray-500 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-1.5">
              <p className="text-[14px] font-semibold text-[#1A1C1E]">Interval</p>
              <select
                value={intervalHours}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  setIntervalHours(v)
                  localStorage.setItem(INTERVAL_KEY, String(v))
                }}
                className="w-full h-10 px-3 rounded-[12px] border border-gray-300 text-[14px]"
              >
                {[1, 2, 3, 4, 5, 6].map((h) => (
                  <option key={h} value={h}>
                    Every {h} hour(s)
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowDialog(false)}
                className="px-4 py-2 font-bold text-[#2196F3]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
