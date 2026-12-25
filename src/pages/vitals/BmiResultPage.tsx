import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Info } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { vitalsService } from '../../services'

interface BmiState {
  bmi?: number
  category?: string
  age?: number
}

function getSeniorBMIMessage(bmi: number): string {
  if (bmi < 18.5) {
    return 'Your BMI is low. For seniors, maintaining a bit more weight can help protect against fractures and provide energy during illness. Consult with your doctor about nutrition.'
  }
  if (bmi >= 18.5 && bmi <= 21.9) {
    return 'Your BMI is within the standard normal range. However, for adults over 65, a BMI between 22 and 27 is often considered optimal for long-term health and vitality.'
  }
  if (bmi >= 22.0 && bmi <= 27.0) {
    return `Your BMI is ${bmi.toFixed(1)}. This is a very healthy range for seniors, supporting mobility, muscle mass, and long-term vitality. Keep up the good work!`
  }
  if (bmi >= 27.1 && bmi <= 29.9) {
    return "Your BMI is slightly elevated. While some extra weight can be protective for seniors, ensure you're staying active to support joint health and cardiovascular fitness."
  }
  return 'Your BMI is in the obese range. This can put extra strain on your joints and heart. Focus on gentle movement and nutrient-dense meals to support your mobility.'
}

export function BmiResultPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user } = useAuth()
  const [data, setData] = useState<BmiState | null>((location.state as BmiState | null) ?? null)

  useEffect(() => {
    if (data?.bmi || !user?.email) return
    void vitalsService.getBmiLatest(user.email).then((res) => {
      if (res.status && res.data) {
        setData({
          bmi: Number(res.data.bmi),
          category: res.data.category,
          age: res.data.age,
        })
      }
    })
  }, [data?.bmi, user?.email])

  const bmi = data?.bmi ?? 0
  const category = data?.category ?? 'Normal'
  const pct = Math.min(1, Math.max(0, (bmi - 10) / 30))
  const arcLen = Math.PI * 96
  const dashOffset = arcLen * (1 - pct)

  const categories = [
    { label: 'Underweight', range: 'Below 18.5', active: category === 'Underweight' },
    { label: 'Normal Range', range: '18.5 to 24.9', active: category === 'Normal' },
    { label: 'Overweight', range: '25 to 29.9', active: category === 'Overweight' },
    { label: 'Obese', range: '30 or higher', active: category === 'Obese' },
  ]

  return (
    <div className="min-h-screen bg-[#F3F5FF] px-6 sm:px-10 py-6 pb-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#2E2E5D]"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[22px] font-bold text-[#2E2E5D]">BMI Results</h1>
          <div className="w-12" />
        </header>

        <div className="rounded-[32px] bg-white p-6 sm:p-8 flex flex-col items-center">
          <div className="w-full flex items-center justify-between">
            <span className="text-[12px] font-bold tracking-[1px] text-[#2E2E5D]">
              YOUR HEALTH PROFILE
            </span>
            <Info className="w-5 h-5 text-[#2E2E5D]" />
          </div>

          <div className="relative mt-8 w-[240px] h-[130px] flex items-end justify-center">
            <svg viewBox="0 0 240 130" className="w-full h-full">
              <defs>
                <linearGradient id="bmiGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#C7BFFF" />
                  <stop offset="100%" stopColor="#6A4CFF" />
                </linearGradient>
              </defs>
              <path
                d="M 24 118 A 96 96 0 0 1 216 118"
                fill="none"
                stroke="#F1F3FF"
                strokeWidth="24"
                strokeLinecap="round"
              />
              <path
                d="M 24 118 A 96 96 0 0 1 216 118"
                fill="none"
                stroke="url(#bmiGrad)"
                strokeWidth="24"
                strokeLinecap="round"
                strokeDasharray={arcLen}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <div className="absolute bottom-0 flex flex-col items-center">
              <span className="text-[56px] sm:text-[64px] font-bold text-[#2E2E5D] leading-none tabular-nums">
                {bmi.toFixed(1)}
              </span>
              <span className="text-[14px] font-bold text-[#6A4CFF] tracking-[1px] uppercase">
                {category}
              </span>
            </div>
          </div>

          <div className="mt-10 w-full rounded-[24px] bg-[#F8F9FF] p-5 space-y-2">
            <h2 className="text-[18px] font-bold text-[#2E2E5D]">
              {bmi >= 22 && bmi <= 27 ? 'Great News!' : 'Health Tip'}
            </h2>
            <p className="text-[14px] text-[#4B4B4B] leading-[22px]">{getSeniorBMIMessage(bmi)}</p>
          </div>
        </div>

        <section className="space-y-4">
          <h2 className="text-[12px] font-bold tracking-[1px] text-[#2E2E5D]">BMI CATEGORIES</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {categories.map((c) => (
              <div
                key={c.label}
                className={`rounded-[20px] p-4 flex items-center gap-4 ${
                  c.active ? 'bg-white border-2 border-[#6A4CFF]' : 'bg-[#F8F9FF]'
                }`}
              >
                <span
                  className="w-2 h-10 rounded-[4px] shrink-0"
                  style={{ backgroundColor: c.active ? '#6A4CFF' : '#C7BFFF' }}
                />
                <div className="flex-1">
                  <p className="text-[16px] font-bold text-[#2E2E5D]">{c.label}</p>
                  <p className="text-[12px] text-gray-500">{c.range}</p>
                </div>
                {c.active && <CheckCircle2 className="w-5 h-5 text-[#6A4CFF] shrink-0" />}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
