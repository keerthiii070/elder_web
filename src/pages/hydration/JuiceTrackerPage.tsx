import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, CupSoda, Minus, Plus } from 'lucide-react'
import { useToast } from '../../components/ui'
import { useAuth } from '../../hooks/useAuth'
import { getErrorMessage, hydrationService } from '../../services'

const weeklyJuices = [
  { day: 'Mon', name: 'Orange', benefit: 'Boosts Immunity & Vitamin C', tint: '#FF9800' },
  { day: 'Tue', name: 'Pomegranate', benefit: 'Heart Health & Antioxidants', tint: '#E91E63' },
  { day: 'Wed', name: 'Beetroot', benefit: 'Lowers Blood Pressure', tint: '#9C27B0' },
  { day: 'Thu', name: 'Apple', benefit: 'Improves Digestion & Fiber', tint: '#4CAF50' },
  { day: 'Fri', name: 'Carrot', benefit: 'Eye Health & Beta-Carotene', tint: '#FF5722' },
  { day: 'Sat', name: 'Watermelon', benefit: 'Hydration & Vitamins', tint: '#F44336' },
  { day: 'Sun', name: 'Cranberry', benefit: 'Supports Urinary Health', tint: '#B71C1C' },
]

export function JuiceTrackerPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { showToast } = useToast()
  const email = user?.email ?? ''

  const [currentIntake, setCurrentIntake] = useState(0)
  const [dailyLimit, setDailyLimit] = useState(400)
  const [reminderOn, setReminderOn] = useState(true)
  const [showTimePicker, setShowTimePicker] = useState(false)
  const [juiceTime, setJuiceTime] = useState(
    () => localStorage.getItem('juice_reminder_time') || '11:00',
  )
  const [acting, setActing] = useState(false)

  const loadToday = useCallback(async () => {
    if (!email) return
    try {
      const res = await hydrationService.getJuiceToday(email)
      if (res.status) {
        setCurrentIntake(res.todayTotal)
        setDailyLimit(res.dailyLimit || 400)
      }
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    }
  }, [email, showToast])

  useEffect(() => {
    void loadToday()
  }, [loadToday])

  const handleAdd = async (amount = 50) => {
    if (!email || acting) return
    setActing(true)
    try {
      const res = await hydrationService.addJuiceIntake(email, amount)
      if (!res.status) {
        showToast({ type: 'warning', title: res.message || 'Daily limit reached' })
        return
      }
      setCurrentIntake(res.todayTotal)
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    } finally {
      setActing(false)
    }
  }

  const handleRemove = async (amount = 50) => {
    if (!email || acting || currentIntake <= 0) return
    setActing(true)
    try {
      const res = await hydrationService.removeJuiceIntake(email, amount)
      if (!res.status) {
        showToast({ type: 'warning', title: res.message || 'No matching entry to remove' })
        return
      }
      setCurrentIntake(res.todayTotal)
    } catch (err) {
      showToast({ type: 'error', title: getErrorMessage(err) })
    } finally {
      setActing(false)
    }
  }

  const fillPct = Math.min(100, Math.round((currentIntake / Math.max(dailyLimit, 1)) * 100))

  return (
    <div className="relative min-h-screen bg-[#FFFBF0] flex flex-col overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 transition-all duration-700"
        style={{
          height: `${Math.max(8, fillPct * 0.4)}%`,
          background: 'linear-gradient(180deg, #FFCC80 0%, #FF9800 100%)',
        }}
      />

      <header className="relative z-10 px-4 sm:px-8 py-4 flex items-center justify-between bg-[#FFFBF0]/90">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="p-2 rounded-full hover:bg-white/80"
          >
            <ArrowLeft className="w-5 h-5 text-[#1A1C1E]" />
          </button>
          <div>
            <h1 className="text-[24px] font-bold text-[#1A1C1E] leading-tight">Juice Reminder</h1>
            <p className="text-[14px] text-gray-500">Track your daily juice intake</p>
          </div>
        </div>
        <label className="cursor-pointer flex items-center">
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
          <span className="block w-10 h-6 bg-gray-300 peer-checked:bg-[#FF9800] rounded-full relative transition-colors after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:w-4 after:h-4 after:transition-transform peer-checked:after:translate-x-4" />
        </label>
      </header>

      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-6 grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <button
            type="button"
            onClick={() => setShowTimePicker(true)}
            className="w-full h-12 rounded-[16px] bg-[#6650A4] text-white text-[15px] font-semibold"
          >
            Set Juice Reminder Time
          </button>

          <div className="rounded-[32px] bg-white p-6 shadow-[0_3px_10px_rgba(0,0,0,0.06)] flex flex-col items-center">
            <p className="text-[14px] font-bold text-gray-500">TODAY INTAKE</p>
            <div className="mt-2 flex items-baseline">
              <span className="text-[64px] font-bold text-[#FF9800] leading-none tabular-nums">
                {currentIntake}
              </span>
              <span className="text-[20px] text-[#1A1C1E] ml-1">/ {dailyLimit} ml</span>
            </div>

            <div className="mt-4 w-full h-16 rounded-[20px] bg-[#FFFBF0] flex items-center justify-evenly">
              <button
                type="button"
                disabled={acting || currentIntake <= 0}
                onClick={() => void handleRemove(50)}
                aria-label="Remove Juice"
                className="p-2 text-[#1A1C1E] disabled:opacity-40"
              >
                <Minus className="w-5 h-5" />
              </button>
              <div className="w-12 h-12 rounded-full bg-[#FF9800]/15 flex items-center justify-center text-[#FF9800]">
                <CupSoda className="w-6 h-6" />
              </div>
              <button
                type="button"
                disabled={acting}
                onClick={() => void handleAdd(50)}
                aria-label="Add Juice"
                className="p-2 text-[#1A1C1E] disabled:opacity-40"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <h2 className="text-[18px] font-bold text-[#455A64]">7-Day Juice Plan</h2>
          <div className="space-y-3">
            {weeklyJuices.map((item) => (
              <div
                key={item.day}
                className="rounded-[24px] bg-white/85 p-4 flex items-center gap-3"
              >
                <span className="w-[45px] text-[16px] font-bold text-gray-300 shrink-0">
                  {item.day}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[18px] font-bold" style={{ color: item.tint }}>
                    {item.name}
                  </p>
                  <p className="text-[12px] text-gray-500">{item.benefit}</p>
                </div>
                <img src="/drawables/drink.png" alt="" className="w-7 h-7 object-contain shrink-0" />
                <CheckCircle2 className="w-6 h-6 shrink-0" style={{ color: `${item.tint}80` }} />
              </div>
            ))}
          </div>
        </div>
      </main>

      {showTimePicker && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-6"
          onClick={() => setShowTimePicker(false)}
        >
          <div
            className="w-full max-w-xs rounded-[24px] bg-white p-6 space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-[18px] font-bold text-[#1A1C1E]">Set Juice Reminder Time</h2>
            <input
              type="time"
              value={juiceTime}
              onChange={(e) => setJuiceTime(e.target.value)}
              className="w-full h-11 px-3 rounded-[12px] border border-gray-300 text-[16px]"
            />
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowTimePicker(false)}
                className="text-gray-500 font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  localStorage.setItem('juice_reminder_time', juiceTime)
                  showToast({ type: 'success', title: `Juice reminder set to ${juiceTime}` })
                  setShowTimePicker(false)
                }}
                className="text-[#FF9800] font-bold"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
