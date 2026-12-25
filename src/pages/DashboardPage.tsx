import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Droplet,
  Heart,
  Hospital,
  Pill,
  Scale,
  TrendingUp,
} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { hydrationService, vitalsService } from '../services'
import type { BloodPressureRecord } from '../types/api'
import { resolveProfileImageUrl } from '../utils/media'

function timeAgoLabel(timestampMs: number): string {
  const diff = Date.now() - timestampMs
  const minutes = Math.max(0, Math.floor(diff / 60000))
  if (minutes < 60) return `last update ${minutes}m`
  if (minutes < 1440) return `last update ${Math.floor(minutes / 60)}h`
  return `last update ${Math.floor(minutes / 1440)}d`
}

export function DashboardPage() {
  const navigate = useNavigate()
  const { user, profile, refreshProfile } = useAuth()
  const email = user?.email ?? ''

  const [todayWater, setTodayWater] = useState(0)
  const [dailyTarget, setDailyTarget] = useState(2000)
  const [latestBp, setLatestBp] = useState<BloodPressureRecord | null>(null)
  const [heartRateBpm, setHeartRateBpm] = useState<number | null>(null)
  const [latestBmi, setLatestBmi] = useState<{ bmi: number; category: string } | null>(null)

  const [currentMonth, setCurrentMonth] = useState(() => {
    const d = new Date()
    return new Date(d.getFullYear(), d.getMonth(), 1)
  })
  const [selectedDayKey, setSelectedDayKey] = useState(() => new Date().toDateString())
  const dateRowRef = useRef<HTMLDivElement>(null)

  const loadData = useCallback(async () => {
    if (!email) return
    const [waterRes, bpRes, hrRes, bmiRes] = await Promise.allSettled([
      hydrationService.getWaterToday(email),
      vitalsService.getBloodPressureHistory(email),
      vitalsService.getHeartRateToday(email),
      vitalsService.getBmiLatest(email),
      refreshProfile(),
    ])
    if (waterRes.status === 'fulfilled' && waterRes.value.status) {
      setTodayWater(waterRes.value.todayTotal)
      setDailyTarget(waterRes.value.dailyTarget || 2000)
    }
    if (bpRes.status === 'fulfilled' && bpRes.value.status && bpRes.value.records.length > 0) {
      setLatestBp(bpRes.value.records[0])
    }
    if (hrRes.status === 'fulfilled' && hrRes.value.status && hrRes.value.data) {
      setHeartRateBpm(hrRes.value.data.bpm)
    }
    if (bmiRes.status === 'fulfilled' && bmiRes.value.status && bmiRes.value.data) {
      setLatestBmi({
        bmi: Number(bmiRes.value.data.bmi),
        category: bmiRes.value.data.category,
      })
    }
  }, [email, refreshProfile])

  useEffect(() => {
    void loadData()
  }, [loadData])

  const dates = useMemo(() => {
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    const count = new Date(year, month + 1, 0).getDate()
    return Array.from({ length: count }, (_, i) => new Date(year, month, i + 1))
  }, [currentMonth])

  useEffect(() => {
    const el = dateRowRef.current?.querySelector('[data-selected="true"]') as HTMLElement | null
    el?.scrollIntoView({ inline: 'center', behavior: 'smooth', block: 'nearest' })
  }, [currentMonth, selectedDayKey])

  const userName = profile?.full_name?.trim() || user?.name?.trim() || 'User'
  const profileImg = resolveProfileImageUrl(profile?.profile_image) ?? '/drawables/profile.png'
  const glasses = Math.floor(todayWater / 200)
  const progress = dailyTarget > 0 ? Math.min(1, Math.max(0, todayWater / dailyTarget)) : 0
  const circleRadius = 40
  const circumference = 2 * Math.PI * circleRadius
  const dashOffset = circumference * (1 - progress)

  const monthLabel = currentMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })

  return (
    <div className="min-h-full bg-[#F8FAFC] pb-10">
      {/* ---------- FULL-WIDTH TOP SECTION (#A084F4) ---------- */}
      <div className="w-full bg-[#A084F4] rounded-b-[28px] lg:rounded-b-[32px] px-5 sm:px-8 lg:px-10 py-5 lg:py-7">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h1 className="text-[22px] sm:text-[26px] lg:text-[30px] font-bold text-white truncate">
              Hello {userName} 👋
            </h1>
            <p className="text-[13px] lg:text-[15px] text-white/90 mt-0.5">
              You&apos;re closer to your goals today!
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/profile')}
            aria-label="Open profile"
            className="flex items-center gap-3 rounded-full bg-white/15 hover:bg-white/25 pl-1 pr-1 lg:pr-4 py-1 border border-white/40 transition-colors shrink-0"
          >
            <img
              src={profileImg}
              alt="Profile"
              onError={(e) => {
                e.currentTarget.src = '/drawables/profile.png'
              }}
              className="w-[42px] h-[42px] lg:w-[46px] lg:h-[46px] rounded-full object-cover border-[1.5px] border-white"
            />
            <span className="hidden lg:inline text-[14px] font-bold text-white">
              Elder Profile
            </span>
          </button>
        </div>
      </div>

      {/* ---------- MAIN DESKTOP CONTENT CONTAINER ---------- */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 space-y-8">
        {/* Top Row: Hydration Hub (Desktop 7 cols) + Date Selector (5 cols) */}
        <div className="grid xl:grid-cols-12 gap-6 items-stretch">
          {/* ---------- HYDRATION HUB ---------- */}
          <div
            onClick={() => navigate('/hydration/water')}
            className="xl:col-span-7 relative rounded-[32px] bg-white shadow-[0_4px_20px_rgba(46,46,93,0.08)] overflow-hidden cursor-pointer flex flex-col justify-between"
          >
            <img
              src="/drawables/drinktargetwave.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 w-full h-[180px] object-fill opacity-55"
            />

            <div className="relative z-10 p-5 sm:p-7 flex flex-col gap-5 h-full justify-between">
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h2 className="text-[24px] sm:text-[28px] font-bold text-[#2E2E5D] leading-tight">
                    Hydration Hub
                  </h2>
                  <p className="text-[15px] sm:text-[17px] text-gray-500 mt-1">
                    {todayWater} ml water ({glasses} Glasses)
                  </p>
                </div>

                <div className="relative w-[108px] h-[108px] sm:w-[116px] sm:h-[116px] shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r={circleRadius}
                      fill="none"
                      stroke="rgba(224,224,224,0.55)"
                      strokeWidth="10"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r={circleRadius}
                      fill="none"
                      stroke="#8E6CEF"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      className="transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center text-center">
                    <span className="text-[15px] sm:text-[16px] font-bold text-[#1A1C1E] tabular-nums leading-tight">
                      {dailyTarget} ml
                    </span>
                    <span className="text-[12px] text-gray-500 tabular-nums">{todayWater} ml</span>
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    navigate('/hydration/water')
                  }}
                  className="relative h-[108px] rounded-[22px] p-4 text-left overflow-hidden flex flex-col justify-between hover:brightness-105 transition"
                  style={{ background: 'linear-gradient(135deg, #B18CFE 0%, #8E6CEF 100%)' }}
                >
                  <svg className="pointer-events-none absolute inset-0 w-full h-full" viewBox="0 0 180 100" preserveAspectRatio="none">
                    <path d="M0,75 Q45,65 90,75 Q135,85 180,75 L180,100 L0,100 Z" fill="rgba(255,255,255,0.16)" />
                  </svg>
                  <div className="relative z-10 flex items-center gap-1.5">
                    <Droplet className="w-6 h-6 text-white/85 fill-white/85 shrink-0" />
                    <span className="text-[16px] font-bold text-white leading-tight">
                      Stay hydrated!!
                    </span>
                  </div>
                  <span className="relative z-10 text-[13px] text-white/80 font-medium">Tap Here</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    navigate('/hydration/juice')
                  }}
                  className="relative h-[108px] rounded-[22px] p-4 text-left overflow-hidden flex flex-col justify-between hover:brightness-105 transition"
                  style={{ background: 'linear-gradient(135deg, #B18CFE 0%, #8E6CEF 100%)' }}
                >
                  <svg className="pointer-events-none absolute inset-0 w-full h-full" viewBox="0 0 180 100" preserveAspectRatio="none">
                    <path d="M0,75 Q45,65 90,75 Q135,85 180,75 L180,100 L0,100 Z" fill="rgba(255,255,255,0.16)" />
                  </svg>
                  <span className="relative z-10 text-[16px] font-bold text-white leading-tight">
                    Grab Your Juice
                  </span>
                  <div className="relative z-10 flex items-end justify-between">
                    <div>
                      <p className="text-[13px] text-white/95 leading-tight">200-400ml</p>
                      <p className="text-[13px] text-white/75 leading-tight">Tap Here</p>
                    </div>
                    <img
                      src="/drawables/juice.png"
                      alt=""
                      className="w-[52px] h-[52px] object-contain -mb-1 -mr-1"
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* ---------- DATE SELECTOR SECTION ---------- */}
          <div className="xl:col-span-5 rounded-[32px] bg-white shadow-[0_4px_20px_rgba(46,46,93,0.06)] p-5 sm:p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() =>
                  setCurrentMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1))
                }
                className="w-9 h-9 rounded-full hover:bg-[#F3E9FF] flex items-center justify-center text-[#6B4EA1]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-[18px] font-semibold text-[#2D2D2D]">{monthLabel}</span>
              <button
                type="button"
                aria-label="Next month"
                onClick={() =>
                  setCurrentMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1))
                }
                className="w-9 h-9 rounded-full hover:bg-[#F3E9FF] flex items-center justify-center text-[#6B4EA1]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              ref={dateRowRef}
              className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar py-2"
            >
              {dates.map((date) => {
                const isSelected = date.toDateString() === selectedDayKey
                const dayShort = date.toLocaleDateString(undefined, { weekday: 'short' })
                return (
                  <button
                    key={date.toISOString()}
                    type="button"
                    data-selected={isSelected ? 'true' : 'false'}
                    onClick={() => setSelectedDayKey(date.toDateString())}
                    className="relative w-[64px] h-[106px] shrink-0 flex items-center justify-center"
                  >
                    <div className="w-[54px] h-[88px] rounded-[30px] bg-[#F3E9FF] flex flex-col items-center justify-between py-3">
                      <span className={`text-[13px] ${isSelected ? 'opacity-0' : 'text-[#4A4A4A]'}`}>
                        {dayShort}
                      </span>
                      <span className={`text-[18px] font-bold ${isSelected ? 'opacity-0' : 'text-[#4A4A4A]'}`}>
                        {date.getDate()}
                      </span>
                    </div>

                    {isSelected && (
                      <div className="absolute w-[62px] h-[94px] rounded-[32px] bg-white shadow-[0_4px_14px_rgba(0,0,0,0.14)] flex flex-col items-center justify-between pb-3 pt-0.5">
                        <div className="w-[54px] h-[54px] rounded-full bg-[#6B4EA1] flex flex-col items-center justify-center">
                          <span className="text-[19px] font-bold text-white leading-none">
                            {date.getDate()}
                          </span>
                          <span className="w-[3px] h-[3px] rounded-full bg-white mt-0.5" />
                        </div>
                        <span className="text-[13px] font-bold text-[#4A4A4A]">{dayShort}</span>
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* ---------- WELLNESS HUB (Responsive Desktop Grid) ---------- */}
        <section className="space-y-4">
          <h2 className="text-[22px] sm:text-[24px] font-bold text-[#1A1C1E]">Wellness Hub</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-5">
            {/* Blood Pressure Card */}
            <button
              type="button"
              onClick={() => navigate('/vitals/blood-pressure')}
              className="h-[180px] rounded-[26px] bg-white shadow-[0_2px_12px_rgba(46,46,93,0.06)] hover:shadow-[0_8px_24px_rgba(106,76,255,0.12)] hover:-translate-y-0.5 transition-all p-4 text-left flex flex-col"
            >
              <span className="text-[11px] font-bold text-gray-500 tracking-wide">BLOOD PRESSURE</span>
              <div className="h-[58px] w-full flex items-center justify-center my-2">
                <img src="/drawables/heartcg.png" alt="" className="max-h-full max-w-full object-contain" />
              </div>
              <div className="mt-auto">
                <p className="text-[26px] font-bold text-[#1A1C1E] leading-tight tabular-nums">
                  {latestBp ? `${latestBp.systolic}/${latestBp.diastolic}` : '120/80'}
                </p>
                <p className="text-[11px] text-gray-500">
                  {latestBp ? timeAgoLabel(latestBp.timestamp) : 'no data'}
                </p>
              </div>
            </button>

            {/* Heart Rate Card */}
            <button
              type="button"
              onClick={() => navigate('/vitals/heart-rate')}
              className="h-[180px] rounded-[26px] bg-white shadow-[0_2px_12px_rgba(46,46,93,0.06)] hover:shadow-[0_8px_24px_rgba(239,83,80,0.14)] hover:-translate-y-0.5 transition-all p-4 text-left flex flex-col"
            >
              <div className="flex items-center gap-2">
                <span className="w-[32px] h-[32px] rounded-[8px] bg-[#FFEBEE] flex items-center justify-center">
                  <Heart className="w-4 h-4 text-[#EF5350] fill-[#EF5350]" />
                </span>
                <span className="text-[13px] font-bold text-gray-500">Heart Rate</span>
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-[30px] font-bold text-[#1A1C1E] leading-none tabular-nums">
                  {heartRateBpm ?? 98}
                </span>
                <span className="text-[13px] text-gray-500">bpm</span>
              </div>
              <div className="mt-auto flex items-end justify-between w-full px-1">
                {[18, 30, 22, 42, 26, 34, 22].map((h, i) => (
                  <span
                    key={i}
                    className={`w-[9px] rounded-[4px] ${i === 3 ? 'bg-[#EF5350]' : 'bg-[#FFCDD2]'}`}
                    style={{ height: `${h}px` }}
                  />
                ))}
              </div>
            </button>

            {/* BMI Calculator Card */}
            <button
              type="button"
              onClick={() => navigate('/vitals/bmi')}
              className="h-[180px] rounded-[26px] bg-white shadow-[0_2px_12px_rgba(46,46,93,0.06)] hover:shadow-[0_8px_24px_rgba(30,136,229,0.14)] hover:-translate-y-0.5 transition-all p-4 text-left flex flex-col"
            >
              <div className="flex items-center gap-2">
                <span className="w-[32px] h-[32px] rounded-[8px] bg-[#FFEBEE] flex items-center justify-center">
                  <Scale className="w-4 h-4 text-[#EF5350]" />
                </span>
                <span className="text-[13px] font-bold text-gray-500 truncate">BMI Calculator</span>
              </div>
              <div className="mt-2.5 flex items-baseline gap-1.5">
                <span className="text-[28px] font-bold text-[#1E88E5] leading-none tabular-nums">
                  {latestBmi?.bmi ?? profile?.bmi ?? '24.8'}
                </span>
                <span className="text-[12px] text-gray-500">
                  {latestBmi?.category ?? 'Normal'}
                </span>
              </div>
              <div className="mt-auto relative w-full h-[56px] flex items-end justify-center">
                <svg viewBox="0 0 120 60" className="w-full h-full max-w-[130px] overflow-visible">
                  <defs>
                    <linearGradient id="bmiSpeedo" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#AED581" />
                      <stop offset="50%" stopColor="#4FC3F7" />
                      <stop offset="100%" stopColor="#FF8A65" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 10 55 A 50 50 0 0 1 110 55"
                    fill="none"
                    stroke="url(#bmiSpeedo)"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <line x1="60" y1="55" x2="54" y2="20" stroke="#37474F" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                <span className="absolute bottom-0 w-[20px] h-[20px] rounded-full bg-[#37474F] flex items-center justify-center">
                  <Heart className="w-2.5 h-2.5 text-[#EF5350] fill-[#EF5350]" />
                </span>
              </div>
            </button>

            {/* Joint & Arthritis Tracker Card */}
            <button
              type="button"
              onClick={() => navigate('/pain-log')}
              className="h-[180px] rounded-[26px] bg-white shadow-[0_2px_12px_rgba(46,46,93,0.06)] hover:shadow-[0_8px_24px_rgba(129,199,132,0.18)] hover:-translate-y-0.5 transition-all p-4 text-left flex flex-col"
            >
              <div className="flex items-center gap-2">
                <span className="w-[34px] h-[34px] rounded-full bg-[#FFF9C4] flex items-center justify-center shrink-0">
                  <Pill className="w-4 h-4 text-[#81C784]" />
                </span>
                <span className="text-[12px] font-bold text-[#455A64] leading-tight">
                  Joint &amp; Arthritis Tracker
                </span>
              </div>
              <div className="mt-3 flex-1 rounded-[14px] bg-[#F1F8E9]/70 p-2.5 flex flex-col justify-between">
                <p className="text-right text-[11px] text-gray-500 leading-none">
                  Avg <strong className="text-[#455A64] text-[12px]">5.3</strong>
                </p>
                <svg viewBox="0 0 100 32" className="w-full h-[34px]">
                  <polyline
                    points="0,20 16,13 33,18 50,22 66,16 83,11 100,8"
                    fill="none"
                    stroke="#AED581"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="w-4 h-4 rounded-full bg-[#C8E6C9] flex items-center justify-center">😊</span>
                  <span className="text-gray-400 font-bold tracking-widest">1 3 6</span>
                  <span className="w-4 h-4 rounded-full bg-[#FFF9C4] flex items-center justify-center">☹️</span>
                </div>
              </div>
            </button>

            {/* Yoga Card */}
            <button
              type="button"
              onClick={() => navigate('/yoga')}
              className="relative h-[180px] rounded-[26px] bg-white shadow-[0_4px_14px_rgba(46,46,93,0.08)] hover:shadow-[0_8px_24px_rgba(126,87,194,0.16)] hover:-translate-y-0.5 transition-all p-4 overflow-hidden flex flex-col items-center col-span-2 md:col-span-1"
            >
              <img
                src="/drawables/drinktargetwave.png"
                alt=""
                className="pointer-events-none absolute bottom-0 left-0 w-full h-[64px] object-fill opacity-30"
              />
              <div
                className="relative z-10 w-[54px] h-[54px] rounded-full flex items-center justify-center"
                style={{ background: 'radial-gradient(circle, #E8E4FF, rgba(214,207,255,0.6), transparent)' }}
              >
                <img src="/drawables/yoga.png" alt="Yoga" className="w-[34px] h-[34px] object-contain" />
              </div>
              <span className="relative z-10 text-[22px] font-bold text-[#1A237E] leading-tight mt-0.5">
                Yoga
              </span>
              <div className="relative z-10 mt-auto flex items-end gap-1.5 w-full h-[40px] px-2">
                {[25, 45, 65, 85, 100].map((pct, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-[4px]"
                    style={{
                      height: `${pct}%`,
                      background: 'linear-gradient(180deg, #BB86FC, #7E57C2)',
                    }}
                  />
                ))}
              </div>
              <span className="relative z-10 mt-1 text-[10px] font-semibold text-[#7E57C2]">
                Mindful Minutes
              </span>
            </button>
          </div>
        </section>

        {/* ---------- MEDICAL & CAUTIONS (Responsive 2×2 Desktop Grid) ---------- */}
        <section className="space-y-4">
          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#111827]">Medical &amp; Cautions</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
            <button
              type="button"
              onClick={() => navigate('/medical-guides/awareness')}
              className="rounded-[24px] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:shadow-md hover:-translate-y-0.5 transition-all p-5 flex items-center gap-4 text-left"
            >
              <span className="w-[54px] h-[54px] rounded-[16px] bg-[#2563EB] flex items-center justify-center shrink-0">
                <BarChart3 className="w-6 h-6 text-white" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-[16px] font-bold text-[#111827]">Medical Reports</p>
                <p className="text-[12px] font-medium text-[#6B7280] leading-[16px] mt-0.5">
                  Understand your medical reports terms
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#CBD5E1] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => navigate('/medical-guides/conditions')}
              className="rounded-[24px] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:shadow-md hover:-translate-y-0.5 transition-all p-5 flex items-center gap-4 text-left"
            >
              <span className="w-[54px] h-[54px] rounded-[16px] bg-[#16A34A] flex items-center justify-center shrink-0">
                <TrendingUp className="w-6 h-6 text-white" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-[16px] font-bold text-[#111827]">Health Conditions</p>
                <p className="text-[12px] font-medium text-[#6B7280] leading-[16px] mt-0.5">
                  Learn about health issues
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#CBD5E1] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => navigate('/medical-guides/medicine-safety')}
              className="rounded-[24px] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:shadow-md hover:-translate-y-0.5 transition-all p-5 flex items-center gap-4 text-left"
            >
              <span className="w-[54px] h-[54px] rounded-[16px] bg-[#F59E0B] flex items-center justify-center shrink-0">
                <Pill className="w-6 h-6 text-white" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-[16px] font-bold text-[#111827]">Safe Meds</p>
                <p className="text-[12px] font-medium text-[#6B7280] leading-[16px] mt-0.5">
                  Tips on safe medication use
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#CBD5E1] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => navigate('/navigation-hub')}
              className="rounded-[24px] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:shadow-md hover:-translate-y-0.5 transition-all p-5 flex items-center gap-4 text-left"
            >
              <span className="w-[54px] h-[54px] rounded-[16px] bg-[#6366F1] flex items-center justify-center shrink-0">
                <Hospital className="w-6 h-6 text-white" />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-[16px] font-bold text-[#111827]">MedHub Discovery</p>
                <p className="text-[12px] font-medium text-[#6B7280] leading-[16px] mt-0.5">
                  Find hospitals &amp; check medicine prices
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#CBD5E1] shrink-0" />
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
